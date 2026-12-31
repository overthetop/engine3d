import { BUDGET, EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';

/** The page exactly as it is published. */
const PUBLISHED = 'http://localhost:4174/';

test('only the language of the page is downloaded', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (request) => scripts.push(request.url()));
  await page.goto(`${PUBLISHED}?dpr=1&lang=de`);
  await page.waitForSelector('#cover.done', { state: 'attached' });
  const texts = scripts.filter((url) => /\/(en|bg|ja|zh|ar|de)-[^/]+\.js$/.test(url));
  expect(texts, 'the interface and the engine').toHaveLength(2);
  for (const url of texts) expect(url).toContain('/de-');
});

test('the published code is obfuscated and does not come with its source', async ({ request }) => {
  const read = async (path: string) => (await request.get(PUBLISHED + path)).text();
  const scripts = new Set((await read('')).match(/assets\/[\w-]+\.js/g));
  for (const script of scripts) {
    for (const [, name] of (await read(script)).matchAll(/([\w-]+\.js)\b/g)) scripts.add(`assets/${name}`);
  }
  expect(scripts.size, 'the app, and every engine in every language').toBeGreaterThan(40);
  for (const script of scripts) {
    const code = await read(script);
    expect(code, script).not.toContain('sourceMappingURL');
    // Names that the app and the engines use
    expect(code, script).not.toMatch(/setExplode|assembledPos|addBank/);
  }
});

for (const [engine, { title, parts }] of Object.entries(EXPECTED)) {
  test(`${engine}: the published page opens from its link without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type()) && !message.text().includes('ReadPixels')) {
        errors.push(message.text());
      }
    });
    const outside: string[] = [];
    page.on('request', (request) => {
      if (!request.url().startsWith(PUBLISHED) && !request.url().startsWith('data:')) outside.push(request.url());
    });
    await page.goto(`${PUBLISHED}?dpr=1#${engine}`);
    await page.waitForSelector('#cover.done', { state: 'attached' });
    await expect(page.locator('#engineName')).toHaveText(title);
    expect(await page.evaluate(() => window.__engine?.assembly.parts.length)).toBe(parts);
    expect(errors).toEqual([]);
    expect(outside, 'downloads from other sites').toEqual([]);
  });

  test(`${engine}: draws within the budget, with valid shaders`, async ({ open }) => {
    const view = await open({ engine, drawing: true });
    await view.idle();
    const cost = (moving: boolean) =>
      view.run((app, shadows) => {
        app.viewer.shadowsDue = shadows;
        app.viewer.draw({ phase: 0, explode: 0, running: false });
        const { calls, triangles } = app.viewer.renderer.info.render;
        return { calls, triangles };
      }, moving);
    const still = await cost(false);
    const moving = await cost(true);
    expect(still.calls).toBeGreaterThan(10);
    expect(still.calls).toBeLessThanOrEqual(BUDGET.calls);
    expect(still.triangles).toBeLessThanOrEqual(BUDGET.triangles);
    expect(moving.calls).toBeLessThanOrEqual(BUDGET.callsMoving);
    const broken = await view.run(
      (app) => app.viewer.renderer.info.programs?.filter((p) => 'diagnostics' in p && p.diagnostics).length,
    );
    expect(broken).toBe(0);
  });
}
