import type { Page } from '@playwright/test';
import { de } from '../../src/i18n/ui/de';
import { expect, test } from './fixtures';

const heading = (page: Page) => page.locator('.diag h2');

test('no WebGL: says so', async ({ open }) => {
  const { page } = await open({
    mayFail: true,
    prepare: (each) =>
      each.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null;
      }),
  });
  await expect(heading(page)).toHaveText('This page needs WebGL 2');
});

test('a file does not arrive: says so, and Reload tries again', async ({ open }) => {
  const { page } = await open({ mayFail: true, prepare: (each) => each.route('**/assets/app-*.js', (r) => r.abort()) });
  await expect(heading(page)).toHaveText('Part of the page did not load');
  await page.unroute('**/assets/app-*.js');
  await page.locator('.diag button').click();
  await expect(page.locator('#cover.done')).toBeAttached();
});

test('a file does not arrive: says so in the language of the page', async ({ open }) => {
  const abortApp = (each: Page) => each.route('**/assets/app-*.js', (route) => route.abort());
  const { page } = await open({ mayFail: true, query: 'lang=de', prepare: abortApp });
  await expect(heading(page)).toHaveText(de.libTitle);
});

test('not even the language arrives: says so in English', async ({ open }) => {
  const { page } = await open({
    mayFail: true,
    query: 'lang=ar',
    prepare: (each) => each.route('**/assets/ar-*.js', (route) => route.abort()),
  });
  await expect(heading(page)).toHaveText('Part of the page did not load');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});

test('the set-up fails: says so', async ({ open }) => {
  const { page } = await open({
    mayFail: true,
    prepare: (each) =>
      each.addInitScript(() => {
        CanvasRenderingContext2D.prototype.createRadialGradient = () => {
          throw new Error('broken on purpose');
        };
      }),
  });
  await expect(heading(page)).toHaveText('The 3D view could not start');
  await expect(page.locator('.diag code')).toHaveText('broken on purpose');
});

test('another engine or language does not arrive: says so, and a reload opens it', async ({ open }) => {
  const view = await open({ mayFail: true, query: 'lang=en' });
  const { page } = view;
  await page.route('**/assets/*.js', (route) => route.abort());
  await view.choose('vtwin');
  await expect(heading(page)).toHaveText('Part of the page did not load');
  await expect(page).toHaveURL(/#vtwin$/);
  await page.unroute('**/assets/*.js');
  await page.locator('.diag button').click();
  await expect(page.locator('#engineName')).toHaveText('Air-Cooled V-Twin');

  await page.waitForSelector('#cover.done', { state: 'attached' });
  await page.route('**/assets/*.js', (route) => route.abort());
  await page.locator('#lang').selectOption('de');
  await expect(heading(page)).toHaveText('Part of the page did not load');
  await expect(page).toHaveURL(/lang=de/);
});

test('the graphics context is lost: says so, and goes on when it returns', async ({ open }) => {
  const view = await open({ mayFail: true });
  const { page } = view;
  await view.run((app) => app.viewer.renderer.forceContextLoss());
  await expect(heading(page)).toHaveText('The graphics context was lost');
  await view.run((app) => app.viewer.renderer.forceContextRestore());
  await expect(page.locator('#cover')).toHaveClass(/done/);
  const frames = await view.run((app) => app.stats.frames);
  await page.keyboard.press('x');
  await page.waitForFunction((before) => (window.__engine?.stats.frames ?? 0) > before + 1, frames);
});
