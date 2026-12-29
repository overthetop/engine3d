import type { I18n } from '../i18n/i18n';
import type { TextKey } from '../i18n/types';

/**
 * Text of the elements in index.html, from their attributes:
 * data-text (content), data-label (aria-label) and data-tip (title, followed by the shortcut in data-key).
 */
export function fillStaticText({ t }: I18n): void {
  const each = (name: string, fill: (element: HTMLElement, key: TextKey) => void) => {
    for (const element of document.querySelectorAll<HTMLElement>(`[data-${name}]`)) {
      fill(element, element.dataset[name] as TextKey);
    }
  };
  each('text', (element, key) => {
    element.textContent = t(key);
  });
  each('label', (element, key) => element.setAttribute('aria-label', t(key)));
  each('tip', (element, key) => {
    const shortcut = element.dataset.key;
    if (!shortcut) element.title = t(key);
    else element.title = `${t(key)} (${shortcut.length > 1 ? t(shortcut as TextKey) : shortcut})`;
  });
  document.querySelector('meta[name=description]')?.setAttribute('content', t('description'));
}
