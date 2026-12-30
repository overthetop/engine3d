import { EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';
import { panelFaults } from './layout';

const SIZES = [
  [1920, 1080],
  [1024, 768],
  [820, 1180],
  [390, 844],
  [844, 390],
] as const;

for (const engine of Object.keys(EXPECTED)) {
  for (const [width, height] of SIZES) {
    test(`${engine} at ${width}×${height}: the panels fit`, async ({ open }) => {
      const view = await open({ engine, width, height });
      // The camera can go back far enough to show the whole engine
      const spare = await view.run(({ viewer: { rig, controls } }) =>
        Math.min(...[0, 0.5, 1].map((explode) => controls.maxDistance - rig.frame(explode).distance)),
      );
      expect(spare).toBeGreaterThan(0);
      await view.page.locator('#btnCycle').click();
      await view.page.waitForTimeout(600); // the real transitions
      expect(await view.page.evaluate(panelFaults)).toEqual([]);
      await view.page.locator('#openDrawer').click();
      await view.page.locator('#next').click();
      await view.page.waitForTimeout(700);
      expect(await view.page.evaluate(panelFaults)).toEqual([]);
    });
  }
}
