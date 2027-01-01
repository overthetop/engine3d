import type { Reading } from '../motion/types';
import { byId, make } from './dom';
import type { UiContext } from './types';

/** The strip above the dock that tells what the running engine is doing. */
export class Readout {
  private readonly root = byId('strokes');
  private cells: readonly { box: HTMLElement; value: HTMLElement; shown: string }[] = [];

  constructor(private readonly context: Pick<UiContext, 'i18n' | 'state'>) {}

  setEngine(): void {
    const { i18n, state } = this.context;
    const { engine } = state.assembly;
    this.cells = engine.motion.channels(i18n.t, i18n.engine(engine.id)).map((name) => {
      const value = make('span');
      return { box: make('div', [make('b', name), value]), value, shown: '' };
    });
    this.root.replaceChildren(...this.cells.map(({ box }) => box));
    this.root.style.setProperty('--n', String(this.cells.length - 1));
  }

  setVisible(visible: boolean): void {
    this.root.hidden = !visible;
    document.body.classList.toggle('cycle', visible);
  }

  update(phase: number): void {
    const { i18n, state } = this.context;
    const { id, motion } = state.assembly.engine;
    const text = i18n.engine(id);
    this.cells.forEach((cell, i) => show(cell, motion.read(phase, i, i18n.t, text)));
  }
}

function show(cell: { box: HTMLElement; value: HTMLElement; shown: string }, { text, tone }: Reading): void {
  if (cell.shown === text) return;
  cell.shown = cell.value.textContent = text;
  if (tone) cell.box.dataset.tone = tone;
}
