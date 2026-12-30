import type { TextKey } from '../i18n/types';
import { FILTERS } from '../modeling/definition';
import { byId, make } from './dom';
import type { UiContext } from './types';

/** Keys, and the window that lists them. */
export class Shortcuts {
  private readonly dialog = byId<HTMLDialogElement>('helpBox');
  private readonly keys = byId('keys');
  private readonly slider = byId('explode');
  private readonly language = byId('lang');

  constructor(
    private readonly context: UiContext,
    private readonly isMenuOpen: () => boolean,
    private readonly closeInspector: () => void,
    private readonly openWiring: () => void,
  ) {
    byId('help').onclick = () => this.dialog.showModal();
    byId('closeHelp').onclick = () => this.dialog.close();
    this.dialog.onclick = ({ target }) => {
      if (target === this.dialog) this.dialog.close(); // a click beside the window
    };
    // A mouse click should not leave focus on a button, or Space would press it again
    document.addEventListener('click', ({ target, detail }) => {
      if (detail > 0 && target instanceof Element) target.closest('button')?.blur();
    });
    addEventListener('keydown', (event) => this.onKey(event));
  }

  /** Fill the window with the keys that work for the engine on show. */
  render(): void {
    const { i18n, state } = this.context;
    const { t, rtl } = i18n;
    const rows: [string, TextKey][] = [
      [t('keySpace'), 'kPlay'],
      ['X', 'xrayFull'],
      ['C', 'runFull'],
      ['G', 'guidesFull'],
      ...(state.assembly.engine.wiring ? [['W', 'wiringFull'] as [string, TextKey]] : []),
      ['R', 'reset'],
      ['E', 'kEngine'],
      ['1 – 5', 'kFilter'],
      ['6 – 9', 'kJump'],
      [rtl ? '→ ←' : '← →', 'kStep'],
      [t('keyEsc'), 'kClear'],
    ];
    this.keys.replaceChildren(...rows.flatMap(([key, text]) => [make('dt', key), make('dd', t(text))]));
  }

  private onKey(event: KeyboardEvent): void {
    const { target, repeat } = event;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.querySelector('dialog[open]') || target === this.language) return;
    const key = event.key.toLowerCase();
    if (key === ' ') {
      if (target instanceof Element && target.closest('button')) return; // presses the button
      event.preventDefault();
      if (!repeat) this.context.commands.setPlaying(!this.context.state.playing);
    } else if (key === 'arrowleft' || key === 'arrowright') {
      if (target === this.slider) return; // moves the slider
      event.preventDefault();
      this.context.commands.step((key === 'arrowright') === this.context.i18n.rtl ? -1 : 1);
    } else if (!repeat) this.onCommandKey(key);
  }

  private onCommandKey(key: string): void {
    const { state, commands } = this.context;
    const digit = /^[1-9]$/.test(key) ? Number(key) : 0;
    const actions: Record<string, () => void> = {
      x: () => commands.setXray(!state.xray),
      c: () => commands.setRunning(!state.running),
      g: () => commands.setGuides(!state.guides),
      w: this.openWiring,
      r: () => commands.resetView(),
      e: () => void commands.nextEngine(),
      '?': () => this.dialog.showModal(),
      escape: () => {
        if (this.isMenuOpen()) return; // the browser closes the menu
        if (state.selected) commands.select(null);
        else this.closeInspector();
      },
    };
    if (digit > FILTERS.length) commands.select(state.assembly.engine.heroes[digit - FILTERS.length - 1]);
    else if (digit) commands.setFilter(FILTERS[digit - 1]);
    else if (Object.hasOwn(actions, key)) actions[key]();
  }
}
