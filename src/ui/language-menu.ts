import { LANGUAGES, type LanguageId } from '../i18n/languages';
import { byId } from './dom';
import type { Commands } from './types';

export class LanguageMenu {
  readonly element = byId<HTMLSelectElement>('lang');

  constructor(commands: Pick<Commands, 'setLanguage'>) {
    const { element } = this;
    for (const [id, { name, tag }] of Object.entries(LANGUAGES)) {
      const option = new Option(name, id);
      option.lang = tag;
      element.append(option);
    }
    let byMouse = false;
    element.addEventListener('pointerdown', () => {
      byMouse = true;
    });
    element.addEventListener('keydown', () => {
      byMouse = false;
    });
    element.addEventListener('change', () => {
      void commands.setLanguage(element.value);
      if (byMouse) element.blur(); // give the shortcuts their keys back
    });
  }

  setLanguage(id: LanguageId): void {
    this.element.value = id;
  }
}
