/** The languages on offer, and which one to start in. */
export interface Language {
  tag: string;
  name: string;
  dir: 'ltr' | 'rtl';
  /** Shown while the engine is being built. */
  loading: string;
}

export const LANGUAGES = {
  en: { tag: 'en', name: 'English', dir: 'ltr', loading: 'Assembling engine…' },
  bg: { tag: 'bg', name: 'Български', dir: 'ltr', loading: 'Двигателят се сглобява…' },
  ja: { tag: 'ja', name: '日本語', dir: 'ltr', loading: 'エンジンを組み立てています…' },
  zh: { tag: 'zh-Hans', name: '简体中文', dir: 'ltr', loading: '正在装配发动机…' },
  ar: { tag: 'ar', name: 'العربية', dir: 'rtl', loading: 'جارٍ تجميع المحرك…' },
  de: { tag: 'de', name: 'Deutsch', dir: 'ltr', loading: 'Motor wird montiert …' },
} as const satisfies Record<string, Language>;

export type LanguageId = keyof typeof LANGUAGES;

const STORAGE_KEY = 'engine-lang';

export const isLanguage = (id: string): id is LanguageId => Object.hasOwn(LANGUAGES, id);

/** ?lang= wins, then the saved choice, then the browser's list, then English. */
export function pickLanguage(query: URLSearchParams): LanguageId {
  for (const tag of [query.get('lang'), savedLanguage(), ...navigator.languages]) {
    const id = String(tag).toLowerCase().split('-')[0];
    if (isLanguage(id)) return id;
  }
  return 'en';
}

export function saveLanguage(id: LanguageId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* storage may be blocked */
  }
}

function savedLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage may be blocked
  }
}

/** Set the page's language and reading direction. */
export function markLanguage(id: LanguageId): void {
  document.documentElement.lang = LANGUAGES[id].tag;
  document.documentElement.dir = LANGUAGES[id].dir;
}
