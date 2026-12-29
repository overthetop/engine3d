import { EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';

for (const [engine, { parts }] of Object.entries(EXPECTED)) {
  test(`${engine}: every part returns to exactly where it was`, async ({ open }) => {
    const view = await open({ engine });
    const { page } = view;
    for (let i = 0; i < 2; i++) {
      await view.explode(100);
      expect(await view.unseated()).toHaveLength(parts - 1); // all but the fixed one
      await view.explode(0);
      expect(await view.unseated()).toEqual([]);
    }

    await test.step('while the engine runs, after turning back half way', async () => {
      await page.locator('#btnCycle').click();
      for (const percent of ['100', '35', '80', '0']) {
        await page.locator('#explode').fill(percent);
        if (percent !== '0') await page.waitForTimeout(250);
      }
      await page.waitForFunction(() => window.__engine?.explode === 0);
      expect(await view.unseated()).toEqual([]);
      await page.locator('#btnCycle').click();
    });

    await test.step('after the automatic sweep, which Space pauses in place', async () => {
      await page.keyboard.press('Space');
      await page.waitForFunction(() => (window.__engine?.explode ?? 0) > 0.6);
      expect(await view.unseated()).toHaveLength(parts - 1);
      await page.keyboard.press('Space');
      await view.idle();
      expect(await view.run((app) => app.explode)).toBeGreaterThan(0.5);
      await page.locator('[data-preset="0"]').click();
      await view.idle();
      expect(await view.unseated()).toEqual([]);
    });
  });
}
