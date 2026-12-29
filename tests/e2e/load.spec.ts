import { BUDGET, EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';

/** The page exactly as it is published. */
const PUBLISHED = 'http://localhost:4174/';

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
