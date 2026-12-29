import type { EngineEntry } from '../engines/types';
import { buttonsIn, byId, make, setPressed } from './dom';
import type { UiContext } from './types';

/** The button in the top bar that names the open engine, and the list of all engines it opens. */
export class EngineMenu {
  private readonly opener = byId('engine');
  private readonly root = byId('engines');

  constructor(
    private readonly context: Pick<UiContext, 'commands' | 'i18n'>,
    private readonly engines: readonly EngineEntry[],
  ) {
    for (const { id } of engines) {
      const button = make('button');
      button.dataset.engine = id;
      button.onclick = () => {
        this.root.hidePopover();
        void context.commands.setEngine(id);
      };
      this.root.append(button);
    }
  }

  get open(): boolean {
    return this.root.matches(':popover-open');
  }

  /** Name every engine in the current language, and mark the open one. */
  update(current: string): void {
    const { i18n } = this.context;
    const buttons = buttonsIn(this.root);
    for (const [i, entry] of this.engines.entries()) {
      const { name, note } = i18n.label(entry.id);
      const isCurrent = entry.id === current;
      setPressed(buttons[i], isCurrent);
      for (const button of isCurrent ? [buttons[i], this.opener] : [buttons[i]]) {
        button.innerHTML = `<svg class="i" viewBox="0 0 32 32">${entry.icon}</svg>`;
        button.append(make('span', [make('b', name), ' ', make('small', note)]));
      }
    }
  }
}
