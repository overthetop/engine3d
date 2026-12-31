import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18n } from '../../src/i18n/i18n';
import { isLanguage, LANGUAGES, markLanguage, pickLanguage, saveLanguage } from '../../src/i18n/languages';
import { de } from '../../src/i18n/ui/de';
import { ja } from '../../src/i18n/ui/ja';
import { motor } from '../fixtures/motor/entry';

const browserSpeaks = (...tags: string[]) => vi.spyOn(navigator, 'languages', 'get').mockReturnValue(tags);
const pick = (query = '') => pickLanguage(new URLSearchParams(query));
const blocked = () => {
  throw new Error('blocked');
};

afterEach(() => markLanguage('en'));

describe('the first language', () => {
  it('follows the browser, whatever the region', () => {
    browserSpeaks('fr-FR', 'de-AT', 'en-US');
    expect(pick()).toBe('de');
  });

  it('is English if the browser speaks none of ours', () => {
    browserSpeaks('fr-FR');
    expect(pick()).toBe('en');
  });

  it('prefers the saved choice, and ?lang= over that', () => {
    browserSpeaks('de');
    saveLanguage('ja');
    expect(pick()).toBe('ja');
    expect(pick('lang=ar')).toBe('ar');
    expect(pick('lang=xx')).toBe('ja');
  });

  it('works when storage is blocked', () => {
    browserSpeaks('bg');
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    saveLanguage('ja');
    expect(pick()).toBe('bg');
  });
});

it('knows its languages', () => {
  expect(Object.keys(LANGUAGES)).toEqual(['en', 'bg', 'ja', 'zh', 'ar', 'de']);
  expect(isLanguage('toString')).toBe(false);
});

describe('I18n', () => {
  it('looks up text, lists and labels, and fills in values', () => {
    const i18n = new I18n([motor], 'en');
    expect(i18n.t('app')).toBe('Engine Inspector');
    expect(i18n.t('count', { n: 23 })).toBe('23 parts');
    expect(i18n.list('benchCols')).toHaveLength(5);
    expect(i18n.label('motor').name).toBe('Test motor');
  });

  it('marks the page with the language and its direction', () => {
    const i18n = new I18n([motor], 'zh');
    expect(document.documentElement.lang).toBe('zh-Hans');
    expect(i18n.rtl).toBe(false);
    i18n.use('ar');
    expect([document.documentElement.lang, document.documentElement.dir, i18n.rtl]).toEqual(['ar', 'rtl', true]);
    expect(i18n.language).toBe('ar');
  });

  it("loads an engine's text once per language", async () => {
    const load = vi.fn(motor.text.en);
    const i18n = new I18n([{ ...motor, text: { ...motor.text, en: load } }], 'en');
    expect(i18n.has('motor')).toBe(false);
    expect(() => i18n.engine('motor')).toThrow('not loaded');
    await i18n.load('motor');
    await i18n.load('motor');
    expect(load).toHaveBeenCalledOnce();
    expect(i18n.engine('motor').name).toBe('Test Motor');
    expect(i18n.has('motor', 'de')).toBe(false);
  });

  it('loads the interface of a language together with the engine', async () => {
    const i18n = new I18n([motor], 'de');
    expect(() => i18n.t('reload')).toThrow('not loaded in "de"');
    await i18n.load('motor');
    expect(i18n.t('reload')).toBe(de.reload);
    expect(i18n.has('motor', 'ja')).toBe(false);
    await i18n.load('motor', 'ja');
    expect(i18n.has('motor', 'ja')).toBe(true);
    i18n.use('ja');
    expect(i18n.list('lostHints')).toEqual(ja.lostHints);
  });

  it('rejects an engine it does not know', () => {
    expect(() => new I18n([motor], 'en').label('boat')).toThrow('Unknown engine');
  });
});
