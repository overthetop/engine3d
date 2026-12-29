import type { I18n } from '../i18n/i18n';
import type { Viewer } from '../scene/viewer';
import { byId } from '../ui/dom';

const SMOOTHING = 0.08;
const EVERY = 12;

const smoothed = (before: number, now: number) => (before ? before + (now - before) * SMOOTHING : now);

/** Counts frames. With ?stats it also shows what they cost. */
export class Stats {
  /** Frames drawn since the start. */
  frames = 0;
  private frameMs = 0;
  private scriptMs = 0;
  private shown = false;
  private readonly box = byId('stats');

  constructor(
    private readonly i18n: I18n,
    private readonly viewer: Viewer,
  ) {}

  /** Record a drawn frame: time since the last one (0 if there was none), and time spent in this code. */
  record(frameMs: number, scriptMs: number): void {
    this.frames++;
    if (frameMs) this.frameMs = smoothed(this.frameMs, frameMs);
    this.scriptMs = smoothed(this.scriptMs, scriptMs);
    if (this.shown && this.frames % EVERY === 0) this.show();
  }

  enable(): void {
    this.shown = true;
    this.box.hidden = false;
  }

  private show(): void {
    const { i18n, viewer, frameMs, scriptMs } = this;
    const { calls, triangles } = viewer.renderer.info.render;
    this.box.textContent = i18n.t('stats', {
      fps: frameMs ? (1000 / frameMs).toFixed(0) : '–',
      ms: frameMs.toFixed(1),
      cpu: scriptMs.toFixed(2),
      calls,
      tri: (triangles / 1000).toFixed(0),
      dpr: viewer.pixelRatio.toFixed(2),
      ao: i18n.t(viewer.contact.on ? 'on' : 'off'),
    });
  }
}
