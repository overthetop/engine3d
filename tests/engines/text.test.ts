/* Every text in every language: nothing missing, nothing left in English, and the same figures. */
import { describe, expect, it } from 'vitest';
import { ENGINES } from '../../src/engines/registry';
import type { EngineText, EngineLabel } from '../../src/engines/types';
import type { LanguageId } from '../../src/i18n/languages';
import type { UiText } from '../../src/i18n/types';
import { ar } from '../../src/i18n/ui/ar';
import { bg } from '../../src/i18n/ui/bg';
import { de } from '../../src/i18n/ui/de';
import { en } from '../../src/i18n/ui/en';
import { ja } from '../../src/i18n/ui/ja';
import { zh } from '../../src/i18n/ui/zh';
import { EXPECTED } from './expected';

const TRANSLATIONS: Record<Exclude<LanguageId, 'en'>, UiText> = { bg, ja, zh, ar, de };
const SCRIPTS: Partial<Record<LanguageId, RegExp>> = {
  bg: /[а-яА-Я]/,
  ja: /[ぁ-んァ-ヶ一-龠]/,
  zh: /[一-龠]/,
  ar: /[ء-ي]/,
};
/** Texts that may be the same in several languages: marks, keys, units and model names. */
const SHARED = /^(colon|gap|keyEsc|benchCols\.[1-4]|name|note)$/;
/** Words in a specification. */
const WORDS = { what: [15, 35], purpose: [20, 45], note: [20, 40] } as const;

function leaves(value: unknown, path = ''): [string, string][] {
  if (typeof value !== 'object' || value === null) return [[path, String(value)]];
  return Object.entries(value).flatMap(([key, each]) => leaves(each, path ? `${path}.${key}` : key));
}

/** The digits of numbers from 10 up. Small ones are often written as words, and separators differ. */
const figures = (text: string) =>
  (text.replace(/(?<=\d)[.,\s\u00a0](?=\d)/g, '').match(/\d+/g) ?? []).filter((n) => Number(n) >= 10);
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).toSorted();

function isTranslated(language: LanguageId, english: string, text: string): boolean {
  if (!/[a-z]{4}/i.test(english)) return true;
  const script = SCRIPTS[language];
  if (script) return script.test(text) || !/[a-z]{3}/.test(text);
  return text !== english || !english.includes(' ');
}

/** What is wrong with a translation, in words. */
function problems(language: LanguageId, english: unknown, translated: unknown): string[] {
  const target = new Map(leaves(translated));
  const source = leaves(english);
  const extra = [...target.keys()].filter((path) => !source.some(([known]) => known === path));
  return [
    ...extra.map((path) => `${path} does not exist in English`),
    ...source.flatMap(([path, text]) => {
      const other = target.get(path);
      if (other === undefined || (!other.trim() && path !== 'gap')) return [`${path} is missing`];
      const wrong: string[] = [];
      if (String(placeholders(text)) !== String(placeholders(other))) wrong.push(`${path}: placeholders differ`);
      const have = figures(other);
      for (const figure of figures(text)) if (!have.includes(figure)) wrong.push(`${path}: ${figure} is gone`);
      if (!SHARED.test(path) && !isTranslated(language, text, other)) wrong.push(`${path} is not translated: ${other}`);
      return wrong;
    }),
  ];
}

describe.each(Object.entries(TRANSLATIONS) as [LanguageId, UiText][])('%s', (language, ui) => {
  it('interface', () => expect(problems(language, en, ui)).toEqual([]));

  it.each(ENGINES)('$id', async ({ labels, text }) => {
    const load = async (id: LanguageId): Promise<{ label: EngineLabel; text: EngineText }> => ({
      label: labels[id],
      text: (await text[id]()).default,
    });
    const [english, translated] = [await load('en'), await load(language)];
    expect(problems(language, english.label, translated.label)).toEqual([]);
    expect(problems(language, english.text, translated.text)).toEqual([]);
    expect(Object.keys(translated.text.parts)).toEqual(Object.keys(english.text.parts));
  });
});

describe.each(ENGINES)('English text of $id', ({ id, load, text }) => {
  it('covers every part, in the length that fits the panel', async () => {
    const [{ default: engine }, { default: english }] = [await load(), await text.en()];
    expect(english.name).toBe(EXPECTED[id].title);
    expect(Object.keys(english.parts)).toEqual(engine.catalog.map((part) => part.id));
    const wrong = Object.entries(english.parts).flatMap(([part, texts]) => [
      ...Object.entries(WORDS).flatMap(([field, [low, high]]) => {
        const count = texts[field as keyof typeof WORDS].split(/\s+/).length;
        return count < low * 0.6 || count > high * 1.4 ? [`${part}.${field}: ${count} words`] : [];
      }),
      ...(texts.wear.length < 2 ? [`${part}.wear: fewer than two signs`] : []),
    ]);
    expect(wrong).toEqual([]);
  });
});
