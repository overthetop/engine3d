import type { EngineEntry } from '../engines/types';
import type { Part } from '../modeling/part';
import type { Inset } from '../scene/camera-rig';
import { Dock } from './dock';
import { byId } from './dom';
import { EngineMenu } from './engine-menu';
import { IndexPanel } from './index-panel';
import { Inspector } from './inspector';
import { LanguageMenu } from './language-menu';
import { Leader } from './leader';
import { measureInset } from './measure';
import { Readout } from './readout';
import { Shortcuts } from './shortcuts';
import { fillStaticText } from './static-text';
import { Tooltip } from './tooltip';
import type { UiContext } from './types';

/** All panels together. The app tells it what changed; each panel reads the rest from the state. */
export class Ui {
  readonly inspector: Inspector;
  readonly readout: Readout;
  readonly dock: Dock;
  private readonly menu: EngineMenu;
  private readonly index: IndexPanel;
  private readonly languages: LanguageMenu;
  private readonly shortcuts: Shortcuts;
  private readonly tooltip = new Tooltip();
  private readonly leader = new Leader();
  private readonly bar = byId('bar');

  constructor(
    private readonly context: UiContext,
    engines: readonly EngineEntry[],
  ) {
    this.menu = new EngineMenu(context, engines);
    this.index = new IndexPanel(context);
    this.dock = new Dock(context);
    this.readout = new Readout(context);
    this.inspector = new Inspector(context);
    this.languages = new LanguageMenu(context.commands);
    this.shortcuts = new Shortcuts(
      context,
      () => this.menu.open,
      () => this.inspector.setOpen(false),
    );
    new ResizeObserver(() => {
      this.syncDock();
      context.commands.layout();
    }).observe(this.dock.root);
  }

  /** Every text on the page, in the current language. */
  updateLanguage(): void {
    const { i18n } = this.context;
    fillStaticText(i18n);
    this.languages.setLanguage(i18n.language);
    this.shortcuts.setLanguage(i18n);
    this.updateEngine(true);
    this.syncDock();
  }

  updateEngine(keepScroll = false): void {
    const { id } = this.context.state.assembly.engine;
    document.body.dataset.engine = id;
    this.menu.update(id);
    this.index.setEngine();
    this.readout.setEngine();
    this.inspector.render(keepScroll);
  }

  updateFilter(): void {
    this.index.updateFilter();
    this.inspector.render();
  }

  updateSelection(): void {
    this.index.updateSelection();
    this.inspector.render();
  }

  setExplode(value: number, target: number): void {
    this.dock.setExplode(value, target);
    this.inspector.updateOffset();
  }

  setHover(part: Part | null): void {
    this.index.setHover(part);
  }

  /** The name next to the pointer. */
  setTip(part: Part | null, x = 0, y = 0): void {
    if (part) this.tooltip.show(this.nameOf(part), x, y);
    else this.tooltip.hide();
  }

  /** The line from the selected part to its name. */
  setLeader(part: Part | null, point: { x: number; y: number } | null, inset: Inset): void {
    if (!part || !point) return this.leader.hide();
    const name = this.nameOf(part);
    this.leader.show(this.context.i18n.rtl ? `\u2067${name}\u2069` : name, point, inset);
  }

  measure(): Inset {
    return measureInset({
      bar: this.bar,
      index: this.index.root,
      indexExpanded: this.index.expanded,
      dock: this.dock.root,
      inspector: this.inspector.root,
      inspectorOpen: this.inspector.open,
      running: this.context.state.running,
      rtl: this.context.i18n.rtl,
    });
  }

  private nameOf(part: Part): string {
    const { i18n, state } = this.context;
    return i18n.engine(state.assembly.engine.id).parts[part.id].name;
  }

  private syncDock(): void {
    document.documentElement.style.setProperty('--dock-h', `${this.dock.root.offsetHeight}px`);
  }
}
