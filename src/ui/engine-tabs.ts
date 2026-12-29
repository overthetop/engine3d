import type { EngineEntry } from '../engines/types';
import { buttonsIn, byId, make, setPressed } from './dom';
import type { UiContext } from './types';

/** The engine switcher in the top bar. */
export class EngineTabs {
  private readonly root = byId('engines');

  constructor(
    { commands }: Pick<UiContext, 'commands'>,
    private readonly i18n: UiContext['i18n'],
    engines: readonly EngineEntry[],
  ) {
    for (const { id, icon } of engines) {
      const button = make('button');
      button.dataset.engine = id;
      button.innerHTML = `<svg class="i" viewBox="0 0 32 32">${icon}</svg>`;
      button.append(make('span', [make('b'), ' ', make('small')]));
      button.onclick = () => void commands.setEngine(id);
      this.root.append(button);
    }
  }

  setLanguage(): void {
    for (const button of buttonsIn(this.root)) {
      const { name, note } = this.i18n.tab(button.dataset.engine ?? '');
      button.querySelector('b')?.replaceChildren(name);
      button.querySelector('small')?.replaceChildren(note);
      button.setAttribute('aria-label', `${name} ${note}`);
    }
  }

  setEngine(id: string): void {
    for (const button of buttonsIn(this.root)) setPressed(button, button.dataset.engine === id);
  }
}
