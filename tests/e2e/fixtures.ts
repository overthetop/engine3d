/* Opens the page for a test, watches it for errors, and records which code ran. */
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { test as base, type Browser, expect, type Page } from '@playwright/test';
import { EnginePage } from './engine-page';

export { expect } from '@playwright/test';

export const LANGUAGES = {
  en: ['en', 'ltr'],
  bg: ['bg', 'ltr'],
  ja: ['ja', 'ltr'],
  zh: ['zh-Hans', 'ltr'],
  ar: ['ar', 'rtl'],
  de: ['de', 'ltr'],
} as const;

export interface OpenOptions {
  /** Engine in the link. */
  engine?: string;
  /** More for the query, such as "lang=de". */
  query?: string;
  width?: number;
  height?: number;
  locale?: string;
  /** A phone or tablet: fingers instead of a mouse. */
  touch?: boolean;
  /** Before the page loads. */
  prepare?: (page: Page) => Promise<unknown>;
  /** The test expects the page to fail, so errors in the console are fine. */
  mayFail?: boolean;
  /** Go on drawing. Otherwise only the code around it runs, which is much faster without a graphics card. */
  drawing?: boolean;
}

type Open = (options?: OpenOptions) => Promise<EnginePage>;

export const test = base.extend<{ open: Open }>({
  open: async ({ browser }, use) => {
    const opened: { engine: EnginePage; errors: string[] }[] = [];
    await use(async (options = {}) => {
      const page = await newPage(browser, options);
      const errors = options.mayFail ? [] : watch(page);
      await options.prepare?.(page);
      const query = new URLSearchParams(`dpr=1&${options.query ?? ''}`);
      await page.goto(`?${query}${options.engine ? `#${options.engine}` : ''}`);
      await page.waitForSelector('#cover.done, .diag', { state: 'attached' });
      const engine = new EnginePage(page);
      opened.push({ engine, errors });
      if (!options.drawing && !options.mayFail) await engine.stopDrawing();
      return engine;
    });
    for (const { engine, errors } of opened) {
      await saveCoverage(engine.page);
      await engine.page.context().close();
      expect(errors, 'errors and warnings in the console').toEqual([]);
    }
  },
});

async function newPage(browser: Browser, options: OpenOptions): Promise<Page> {
  const { width = 1280, height = 760, locale = 'en-US', touch = false } = options;
  const context = await browser.newContext({
    viewport: { width, height },
    locale,
    hasTouch: touch,
    isMobile: touch,
    baseURL: 'http://localhost:4173/',
  });
  const page = await context.newPage();
  await page.coverage.startJSCoverage({ resetOnNavigation: false });
  return page;
}

function watch(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    const isProblem = message.type() === 'error' || message.type() === 'warning';
    // That notice is about the screenshots of the tests
    if (isProblem && !message.text().includes('GPU stall due to ReadPixels')) errors.push(message.text());
  });
  return errors;
}

async function saveCoverage(page: Page): Promise<void> {
  const entries = await page.coverage.stopJSCoverage();
  const result = entries
    .filter(({ url }) => url.includes('/assets/'))
    .map(({ url, scriptId, functions }) => ({ url: new URL(url).pathname, scriptId, functions }));
  mkdirSync('coverage/e2e', { recursive: true });
  writeFileSync(`coverage/e2e/${randomUUID()}.json`, JSON.stringify({ result }));
}
