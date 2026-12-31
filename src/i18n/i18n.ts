import type { EngineEntry, EngineText, EngineLabel } from '../engines/types';
import { LANGUAGES, type LanguageId, markLanguage } from './languages';
import type { ListKey, Translate, UiText } from './types';
import { en } from './ui/en';

/** English comes with the page, for the message that the text of another language did not arrive. */
const INTERFACE: Record<Exclude<LanguageId, 'en'>, () => Promise<UiText>> = {
  bg: () => import('./ui/bg').then((file) => file.bg),
  ja: () => import('./ui/ja').then((file) => file.ja),
  zh: () => import('./ui/zh').then((file) => file.zh),
  ar: () => import('./ui/ar').then((file) => file.ar),
  de: () => import('./ui/de').then((file) => file.de),
};

/**
 * Text lookup. The text of the interface and of each engine loads the first time a language needs it.
 * Geometry never depends on it, so a language change rebuilds nothing in 3D.
 */
export class I18n {
  private readonly interfaces = new Map<LanguageId, UiText>([['en', en]]);
  private readonly texts = new Map<string, EngineText>();
  private readonly entries: ReadonlyMap<string, EngineEntry>;
  private current: LanguageId;

  constructor(entries: readonly EngineEntry[], language: LanguageId) {
    this.entries = new Map(entries.map((entry) => [entry.id, entry]));
    this.current = language;
    markLanguage(language);
  }

  get language(): LanguageId {
    return this.current;
  }

  get rtl(): boolean {
    return LANGUAGES[this.current].dir === 'rtl';
  }

  /** One interface text. {name} in it is replaced from values. */
  readonly t: Translate = (key, values) => {
    const text: string = this.interface()[key];
    return values ? text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name])) : text;
  };

  /** A list of interface texts. */
  readonly list = (key: ListKey): readonly string[] => {
    return this.interface()[key];
  };

  label(engineId: string): EngineLabel {
    return this.entry(engineId).labels[this.current];
  }

  /** Text of an engine, which must be loaded. */
  engine(engineId: string): EngineText {
    const text = this.texts.get(cacheKey(engineId, this.current));
    if (!text) throw new Error(`Text of "${engineId}" is not loaded in "${this.current}"`);
    return text;
  }

  /** Whether everything is there to show an engine in a language. */
  has(engineId: string, language: LanguageId = this.current): boolean {
    return this.interfaces.has(language) && this.texts.has(cacheKey(engineId, language));
  }

  /** Download what is missing to show an engine in a language. */
  async load(engineId: string, language: LanguageId = this.current): Promise<void> {
    await Promise.all([this.loadInterface(language), this.loadEngine(engineId, language)]);
  }

  async loadInterface(language: LanguageId = this.current): Promise<void> {
    if (language === 'en' || this.interfaces.has(language)) return;
    this.interfaces.set(language, await INTERFACE[language]());
  }

  /** Switch language. Its text, and that of the engine on screen, must be loaded first. */
  use(language: LanguageId): void {
    this.current = language;
    markLanguage(language);
  }

  private async loadEngine(engineId: string, language: LanguageId): Promise<void> {
    const key = cacheKey(engineId, language);
    if (this.texts.has(key)) return;
    this.texts.set(key, (await this.entry(engineId).text[language]()).default);
  }

  private interface(): UiText {
    const text = this.interfaces.get(this.current);
    if (!text) throw new Error(`The interface is not loaded in "${this.current}"`);
    return text;
  }

  private entry(engineId: string): EngineEntry {
    const entry = this.entries.get(engineId);
    if (!entry) throw new Error(`Unknown engine "${engineId}"`);
    return entry;
  }
}

const cacheKey = (engineId: string, language: LanguageId) => `${engineId}/${language}`;
