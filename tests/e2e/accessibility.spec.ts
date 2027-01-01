import { AxeBuilder } from '@axe-core/playwright';
import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, test } from './fixtures';

/** Rules of WCAG 2.1, levels A and AA, that the page breaks. */
async function violations({ page }: EnginePage): Promise<string[]> {
  const { violations: found } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  return found.flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id}: ${target.join(' ')}`));
}

for (const engine of Object.keys(EXPECTED)) {
  for (const [name, width, height] of [
    ['desktop', 1500, 900],
    ['phone', 390, 844],
  ] as const) {
    test(`${engine} on a ${name}: axe finds nothing`, async ({ open }) => {
      const view = await open({ engine, width, height });
      const check = async (state: string) => {
        await view.finishTransitions();
        expect(await violations(view), state).toEqual([]);
      };
      await check('at the start');
      await view.page.locator('#engine').click();
      await check('with the engine menu open');
      await view.page.keyboard.press('Escape');
      await view.page.locator('#btnCycle').click();
      await view.page.locator('#openDrawer').click();
      await check('with the inspector open and the engine running');
      await view.page.locator('#btnCycle').click();
      await view.run((app) => app.select(app.assembly.engine.heroes[1]));
      await view.idle();
      await check('with a part selected');
    });
  }
}

test('the window with the shortcuts: axe finds nothing', async ({ open }) => {
  const view = await open({ query: 'lang=ar' });
  await view.page.keyboard.press('?');
  expect(await violations(view)).toEqual([]);
});

for (const [name, width, height] of [
  ['desktop', 1500, 900],
  ['phone', 390, 844],
] as const) {
  test(`the wiring window on a ${name}: axe finds nothing`, async ({ open }) => {
    const view = await open({ width, height });
    await view.page.locator('#btnWiring').click();
    await expect(view.page.locator('.layout button')).toHaveCount(EXPECTED.diesel.devices ?? 0);
    expect(await violations(view), 'layout and list').toEqual([]);
    await view.page.locator('#tabDiagram').click();
    await view.page.locator('.diagram [data-device=railpressure] >> visible=true').last().click();
    expect(await violations(view), 'diagram and details').toEqual([]);
  });
}

test('everything can be reached with the Tab key', async ({ open }) => {
  const { page } = await open({ width: 1500, height: 900 });
  const reached = new Set<string>();
  // The list of parts comes first, then the rest of the page
  for (let i = 0; i < EXPECTED.diesel.parts + 40; i++) {
    await page.keyboard.press('Tab');
    reached.add(await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName || ''));
  }
  for (const id of ['CANVAS', 'lang', 'help', 'openDrawer', 'explode', 'btnPlay', 'btnXray', 'btnCycle', 'btnReset']) {
    expect([...reached]).toContain(id);
  }
});
