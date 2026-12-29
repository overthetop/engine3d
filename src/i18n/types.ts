import type { en } from './ui/en';

/** Interface text: every language has exactly the keys of the English one. */
export type UiText = { readonly [K in keyof typeof en]: (typeof en)[K] extends string ? string : readonly string[] };

type KeysOf<V> = { [K in keyof UiText]: UiText[K] extends V ? K : never }[keyof UiText];
/** Keys of single texts, and keys of lists. */
export type TextKey = KeysOf<string>;
export type ListKey = KeysOf<readonly string[]>;

export type Translate = (key: TextKey, values?: Readonly<Record<string, string | number>>) => string;
