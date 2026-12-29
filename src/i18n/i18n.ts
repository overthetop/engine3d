import type { EngineEntry, EngineText, EngineLabel } from '../engines/types';
import { LANGUAGES, type LanguageId, markLanguage } from './languages';
import type { ListKey, Translate, UiText } from './types';
import { ar } from './ui/ar';
import { bg } from './ui/bg';
import { de } from './ui/de';
import { en } from './ui/en';
import { ja } from './ui/ja';
import { zh } from './ui/zh';

const UI: Record<LanguageId, UiText> = { en, bg, ja, zh, ar, de };

/**
 * Text lookup. Interface text is always there; an engine's text loads the first time it is needed.
 * Geometry never depends on it, so a language change rebuilds nothing in 3D.
 */
export class I18n {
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
    const text: string = UI[this.current][key];
    return values ? text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name])) : text;
  };

  /** A list of interface texts. */
  readonly list = (key: ListKey): readonly string[] => {
    return UI[this.current][key];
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

  has(engineId: string, language: LanguageId = this.current): boolean {
    return this.texts.has(cacheKey(engineId, language));
  }

  async load(engineId: string, language: LanguageId = this.current): Promise<void> {
    if (this.has(engineId, language)) return;
    const { default: text } = await this.entry(engineId).text[language]();
    this.texts.set(cacheKey(engineId, language), text);
  }

  /** Switch language. The text of the engine on screen must be loaded first. */
  use(language: LanguageId): void {
    this.current = language;
    markLanguage(language);
  }

  private entry(engineId: string): EngineEntry {
    const entry = this.entries.get(engineId);
    if (!entry) throw new Error(`Unknown engine "${engineId}"`);
    return entry;
  }
}

const cacheKey = (engineId: string, language: LanguageId) => `${engineId}/${language}`;
