/* Small helpers for building and finding elements. */

/** An element that index.html must contain. */
export function byId<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`index.html has no #${id}`);
  return element as T;
}

/** A new element with text or children. */
export function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  content: string | readonly (Node | string)[] = [],
  className = '',
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.append(...(typeof content === 'string' ? [content] : content));
  if (className) element.className = className;
  return element;
}

/** The buttons inside an element. */
export const buttonsIn = (element: Element): NodeListOf<HTMLButtonElement> => element.querySelectorAll('button');

export const setPressed = (button: Element, on: boolean): void => button.setAttribute('aria-pressed', String(on));
