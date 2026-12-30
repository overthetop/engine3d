import { CONFIG } from '../config';
import type { EngineEntry } from '../engines/types';
import type { I18n } from '../i18n/i18n';
import { isLanguage, type LanguageId, saveLanguage } from '../i18n/languages';
import type { Assembly } from '../modeling/assembly';
import type { Filter } from '../modeling/definition';
import type { Part } from '../modeling/part';
import { HARNESS } from '../modeling/wiring';
import { deviceAt, spotOf } from '../scene/devices';
import { Governor } from '../scene/governor';
import { updateHighlights } from '../scene/highlight';
import type { DrawingSize, HarnessDrawing } from '../scene/harness-drawing';
import { Viewer } from '../scene/viewer';
import { errorText, hideCover, type Problem, showDiagnostic } from '../ui/diagnostic';
import { byId } from '../ui/dom';
import type { AppState, Commands } from '../ui/types';
import { Ui } from '../ui/ui';
import { EngineLibrary } from './library';
import { setAddress } from './address';
import { bindPointer } from './pointer';
import { Stats } from './stats';

const FADE_MS = 280;

export interface AppOptions {
  engines: readonly EngineEntry[];
  i18n: I18n;
  query: URLSearchParams;
  /** The engine to open with. */
  engine: string;
}

/** Called after every frame that needs another one: time since the last frame, and time spent in this code. */
export type FrameListener = (frameMs: number, scriptMs: number) => void;

/** Holds the state, carries out commands, and draws a frame only when something changed. */
export class App implements AppState, Commands {
  readonly viewer: Viewer;
  readonly ui: Ui;
  readonly stats: Stats;
  readonly library: EngineLibrary;
  readonly i18n: I18n;
  selected: Part | null = null;
  device: string | null = null;
  hovered: Part | null = null;
  running = false;
  /** Angle of the motion, in degrees. */
  phase = 0;
  /** True while another engine is being loaded or faded in. */
  swapping = false;
  onFrame: FrameListener | null = null;
  private wantedEngine: string;
  private wantedLanguage: LanguageId;
  private readonly query: URLSearchParams;
  private readonly governor: Governor;
  private request = 0;
  private dirty = false;
  private lastFrame = 0;
  private lost = false;
  private pointer: { x: number; y: number } | null = null;

  /** Load the first engine, then set everything up around it. */
  static async create(options: AppOptions): Promise<App> {
    const library = new EngineLibrary(options.engines, options.i18n);
    await library.load(options.engine);
    return new App(options, library);
  }

  private constructor({ engines, i18n, query, engine }: AppOptions, library: EngineLibrary) {
    this.i18n = i18n;
    this.query = query;
    this.library = library;
    this.wantedEngine = engine;
    this.wantedLanguage = i18n.language;
    this.governor = new Governor(query.has('dpr'));
    const pixelRatio = Number(query.get('dpr')) || Math.min(devicePixelRatio || 1, CONFIG.quality.maxDpr);
    this.viewer = new Viewer(library.assembly(engine), pixelRatio);
    this.viewer.contact.on = query.get('ao') !== '0';
    this.mountCanvas();
    this.stats = new Stats(i18n, this.viewer);
    this.ui = new Ui({ i18n, state: this, commands: this }, engines);
    this.ui.updateLanguage();
    this.ui.setExplode(0, 0);
    this.layout();
    this.viewer.rig.home(0, true);
    this.bind();
  }

  /** Draw the first frame, then uncover the page. */
  async start(): Promise<void> {
    const { renderer, scene, camera } = this.viewer;
    renderer.compile(scene, camera);
    this.invalidate();
    await nextFrame();
    await nextFrame();
    performance.mark('ready');
    hideCover();
    if (this.query.has('stats')) this.stats.enable();
    if (this.query.has('bench')) {
      const { showBenchmark } = await import('./bench');
      await showBenchmark(this);
    }
  }

  /* ----- State ----- */
  get assembly(): Assembly {
    return this.viewer.assembly;
  }

  get filter(): Filter {
    return this.viewer.cutaway.filter;
  }

  get listed(): readonly Part[] {
    return this.assembly.parts.filter((part) => this.viewer.cutaway.matches(part));
  }

  get explode(): number {
    return this.viewer.explosion.value;
  }

  get playing(): boolean {
    return this.viewer.explosion.playing;
  }

  get xray(): boolean {
    return this.viewer.cutaway.xray;
  }

  get guides(): boolean {
    return this.viewer.explosion.guides.on;
  }

  /* ----- Commands ----- */
  /** Fade out, swap models, and start the new engine assembled at its home view. The last choice wins. */
  async setEngine(id: string): Promise<void> {
    this.wantedEngine = id;
    if (this.swapping || id === this.assembly.engine.id) return;
    this.swapping = true;
    const stage = byId('stage');
    this.select(null);
    stage.classList.add('swap');
    try {
      await wait(matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : FADE_MS);
      while (this.wantedEngine !== this.assembly.engine.id) await this.swap(this.wantedEngine);
    } catch (error) {
      setAddress({ engine: this.wantedEngine }); // so that a reload opens it
      this.fail('lib', error);
    } finally {
      stage.classList.remove('swap');
      this.swapping = false;
    }
  }

  nextEngine(): Promise<void> {
    return this.setEngine(this.library.after(this.assembly.engine.id));
  }

  /** Swap every visible text. The model, camera, selection, filter and explode state stay as they are. */
  async setLanguage(id: string): Promise<void> {
    if (!isLanguage(id)) return;
    this.wantedLanguage = id;
    if (id === this.i18n.language) return;
    saveLanguage(id);
    if (this.query.has('lang')) setAddress({ lang: id }); // or a reload would undo the choice
    try {
      // The engine may change while its text loads
      while (!this.i18n.has(this.assembly.engine.id, id)) await this.i18n.load(this.assembly.engine.id, id);
    } catch (error) {
      return this.fail('lib', error);
    }
    if (this.wantedLanguage !== id) return; // a newer choice
    this.i18n.use(id);
    this.updateCanvasLabel();
    this.ui.updateLanguage();
    this.ui.readout.update(this.phase);
    this.layout();
  }

  select(id: string | null): void {
    const part = (id && this.assembly.part(id)) || null;
    if (part && !this.viewer.cutaway.matches(part)) this.setFilter('all');
    this.device = null;
    this.viewer.cutaway.hidingDevice = [];
    this.selected = this.viewer.cutaway.selected = part;
    this.viewer.outline.show(part, this.assembly.engine.accent);
    this.ui.updateSelection();
    this.setHover(null);
    if (part) {
      this.ui.inspector.setOpen(true);
      this.viewer.rig.focus(part, this.explode);
    } else this.viewer.rig.follow = null;
    this.invalidate();
  }

  selectDevice(id: string | null): void {
    if (this.selected?.id !== HARNESS || !id) this.select(HARNESS);
    const spot = spotOf(this.assembly, id);
    if (!this.selected || !spot) return;
    this.device = id;
    this.viewer.cutaway.hidingDevice = spot.hiddenBy;
    this.ui.updateSelection();
    this.viewer.rig.approach(this.selected, this.explode, spot);
    this.invalidate();
  }

  step(direction: 1 | -1): void {
    const { listed } = this;
    const from = this.selected ? listed.indexOf(this.selected) : direction > 0 ? -1 : 0;
    this.select(listed[(from + direction + listed.length) % listed.length].id);
  }

  hover(id: string | null): void {
    this.setHover((id && this.assembly.part(id)) || null);
  }

  setFilter(filter: Filter): void {
    this.viewer.cutaway.filter = filter;
    this.viewer.explosion.guides.limit((part) => this.viewer.cutaway.matches(part));
    this.viewer.explosion.guides.update(this.explode);
    if (this.selected && !this.viewer.cutaway.matches(this.selected)) this.select(null);
    this.ui.updateFilter();
    this.invalidate();
  }

  setExplode(value: number): void {
    const { explosion } = this.viewer;
    explosion.set(value);
    this.ui.setExplode(explosion.value, explosion.target);
    this.invalidate();
  }

  setPlaying(on: boolean): void {
    if (on === this.playing) return;
    this.viewer.explosion.play(on);
    this.updateSwitches();
  }

  setXray(on: boolean): void {
    this.viewer.cutaway.xray = on;
    this.updateSwitches();
  }

  setRunning(on: boolean): void {
    this.running = on;
    this.ui.readout.setVisible(on);
    this.ui.readout.update(this.phase);
    this.updateSwitches();
    this.layout();
  }

  setGuides(on: boolean): void {
    const { guides } = this.viewer.explosion;
    guides.on = on;
    guides.update(this.explode);
    this.updateSwitches();
  }

  drawHarness(size: DrawingSize): HarnessDrawing | null {
    this.assembly.pose(this.phase, 0);
    const drawing = this.viewer.drawHarness(size);
    this.assembly.pose(this.phase, this.explode);
    this.draw(); // now, or the canvas would stay empty until the next frame
    return drawing;
  }

  resetView(): void {
    this.viewer.rig.home(this.explode);
    this.invalidate();
  }

  layout(): void {
    const { rig } = this.viewer;
    this.viewer.resize(innerWidth, innerHeight, this.ui.measure());
    if (!rig.userMoved) rig.home(this.explode);
    else rig.refocus(this.explode);
    this.invalidate();
  }

  /* ----- Frames: only while something changes ----- */
  /** True if no frame is due. */
  get idle(): boolean {
    return !this.request && !this.dirty;
  }

  /** Ask for a frame. Without draw, it is only drawn if it turns out that something moved. */
  invalidate(draw = true): void {
    if (draw) this.dirty = true;
    this.request ||= requestAnimationFrame((now) => this.tick(now));
  }

  tick(now: number): void {
    this.request = 0;
    if (this.lost) return;
    const started = performance.now();
    const frameMs = this.lastFrame ? now - this.lastFrame : 0;
    this.lastFrame = now;
    const live = this.update(Math.min(0.05, Math.max(0, frameMs / 1000 || 1 / 60)));
    this.pickUnderPointer();
    if (this.dirty || live) {
      this.dirty = false;
      this.draw();
      this.stats.record(frameMs, performance.now() - started);
    }
    if (live) {
      const change = this.governor.report(frameMs, this.viewer.quality);
      if (change) this.viewer.setQuality(change);
      this.onFrame?.(frameMs, performance.now() - started);
      this.invalidate(change !== null);
    } else this.lastFrame = 0;
  }

  /** Advance everything by dt seconds. Returns true if another frame is needed. */
  private update(dt: number): boolean {
    const { viewer } = this;
    const { explosion } = viewer;
    const before = explosion.value;
    const exploding = explosion.update(dt);
    const moved = explosion.value !== before;
    if (moved) {
      viewer.rig.explodeChanged(before, explosion.value);
      viewer.placeStudio();
      this.ui.setExplode(explosion.value, explosion.target);
    }
    if (this.running) {
      const { degreesPerSecond, period } = this.assembly.engine.motion;
      this.phase = (this.phase + degreesPerSecond * dt) % period;
      this.ui.readout.update(this.phase);
    }
    if (moved || this.running) this.assembly.pose(this.phase, explosion.value);
    const fading = viewer.cutaway.update(dt, explosion.value);
    if (moved || this.running || fading) viewer.shadowsDue = true;
    const turning = viewer.rig.update(dt);
    const orbiting = viewer.controls.update();
    const glowing = updateHighlights(this.assembly.parts, this, dt);
    return exploding || this.running || fading || turning || orbiting || glowing;
  }

  private draw(): void {
    const { viewer, selected } = this;
    viewer.draw({ phase: this.phase, explode: this.explode, running: this.running });
    const { inset } = viewer.rig;
    const anchor = spotOf(this.assembly, this.device)?.middle;
    const point = selected && viewer.labelPoint(selected, this.i18n.rtl ? inset.left : 0, anchor);
    this.ui.setLeader(selected, point, inset);
  }

  /* ----- Pointer ----- */
  private pickUnderPointer(): void {
    if (!this.pointer) return;
    const { x, y } = this.pointer;
    this.pointer = null;
    this.setHover(this.viewer.pick(x, y));
    this.ui.setTip(this.hovered, x, y);
  }

  private setHover(part: Part | null): void {
    this.ui.setTip(null);
    if (part === this.hovered) return;
    this.hovered = part;
    this.viewer.canvas.classList.toggle('hot', part !== null);
    this.ui.setHover(part);
    this.invalidate();
  }

  /* ----- Set-up ----- */
  private mountCanvas(): void {
    const { canvas } = this.viewer;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    this.updateCanvasLabel();
    byId('stage').append(canvas);
  }

  private bind(): void {
    const { canvas, controls } = this.viewer;
    controls.addEventListener('change', () => this.invalidate());
    bindPointer(canvas, {
      over: (x, y) => {
        this.pointer = { x, y };
        this.invalidate(false);
      },
      leave: () => {
        this.pointer = null;
        this.setHover(null);
      },
      click: (x, y) => {
        const id = this.viewer.pick(x, y)?.id ?? null;
        const device = id === HARNESS ? deviceAt(this.viewer, x, y) : null;
        if (device) this.selectDevice(device);
        else this.select(id);
      },
    });
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); // allows it to come back
      this.lost = true;
      this.fail('lost', event.type);
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.lost = false;
      this.viewer.restore();
      hideCover();
      this.invalidate();
    });
    addEventListener('resize', () => this.layout());
    addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if (this.library.has(id)) void this.setEngine(id);
    });
    document.addEventListener('visibilitychange', () => {
      this.lastFrame = 0;
      if (!document.hidden) this.invalidate();
    });
  }

  private async swap(id: string): Promise<void> {
    await this.library.load(id);
    if (id !== this.wantedEngine || !this.library.isReady(id)) return; // changed while loading: go round again
    this.viewer.show(this.library.assembly(id));
    this.phase = 0;
    this.ui.updateEngine();
    this.ui.setExplode(0, 0);
    if (this.running) this.ui.readout.update(0);
    this.updateSwitches();
    setAddress({ engine: id });
    this.layout();
    this.viewer.rig.home(0, true);
    await wait(30);
  }

  private updateCanvasLabel(): void {
    this.viewer.canvas.setAttribute('aria-label', this.i18n.t('canvas'));
  }

  private updateSwitches(): void {
    this.ui.dock.updateSwitches();
    this.invalidate();
  }

  private fail(problem: Problem, error: unknown): void {
    showDiagnostic(this.i18n, problem, errorText(error));
  }
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
