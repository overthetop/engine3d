import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, test } from './fixtures';

/** The whole page is about one engine, which is assembled, unselected and unfiltered. */
async function expectFresh(view: EnginePage, engine: string): Promise<void> {
  const { page } = view;
  await view.shows(engine);
  await expect(page.locator('#engineName')).toHaveText(EXPECTED[engine].title);
  await expect(page).toHaveURL(new RegExp(`#${engine}$`));
  await expect(page.locator('body')).toHaveAttribute('data-engine', engine);
  await expect(page.locator('#engines [aria-pressed=true]')).toHaveAttribute('data-engine', engine);
  await expect(page.locator('#parts button')).toHaveCount(EXPECTED[engine].parts);
  const state = await view.run((app) => ({
    engines: app.viewer.scene.children.filter((child) => app.library.has(child.name)).map((child) => child.name),
    explode: [app.explode, app.viewer.explosion.target],
    playing: app.playing,
    filter: app.filter,
    selected: app.selected,
    glass: app.assembly.parts.filter((part) => part.ghost > 0).length,
  }));
  expect(state).toEqual({
    engines: [engine],
    explode: [0, 0],
    playing: false,
    filter: 'all',
    selected: null,
    glass: 0,
  });
}

test('switching engines starts clean and builds each one once', async ({ open }) => {
  const view = await open({});
  const { page } = view;
  expect(await view.run((app) => app.assembly.engine.id)).toBe('diesel'); // the first one is the default
  for (const to of ['vtwin', 'jet', 'vtwin', 'jet', 'diesel']) {
    await page.locator('[data-preset="100"]').click();
    await page.keyboard.press('7');
    await page.keyboard.press('4');
    await view.choose(to);
    await expectFresh(view, to);
  }
  expect(await view.run((app) => app.library.built)).toBe(3);
  await page.keyboard.press('e'); // the next one in the menu
  await expectFresh(view, 'bmw');
});

test('the last of several quick choices wins, and links work', async ({ open }) => {
  const view = await open({});
  await view.run((app) => {
    for (const id of ['vtwin', 'diesel', 'vtwin', 'diesel', 'vtwin']) void app.setEngine(id);
  });
  await expectFresh(view, 'vtwin');
  await view.page.evaluate(() => {
    location.hash = 'diesel';
  });
  await expectFresh(view, 'diesel');
  await view.page.evaluate(() => {
    location.hash = 'nonsense';
  });
  await view.idle();
  expect(await view.run((app) => app.assembly.engine.id)).toBe('diesel');
});

test('an unknown link opens the first engine', async ({ open }) => {
  const view = await open({ engine: 'nonsense' });
  expect(await view.run((app) => app.assembly.engine.id)).toBe('diesel');
});

test('a running engine goes on running after the switch', async ({ open }) => {
  const view = await open({ engine: 'audi' });
  await view.page.locator('#btnCycle').click();
  await view.page.keyboard.press('e');
  await view.page.waitForFunction(() => window.__engine?.assembly.engine.id === 'vtwin' && !window.__engine.swapping);
  await view.page.waitForFunction(() => window.__engine?.running && window.__engine.phase > 0);
  await expect(view.page.locator('#strokes [data-tone]')).toHaveCount(2);
});

test('an engine without cylinders works like any other', async ({ open }) => {
  const view = await open({ query: 'motor', width: 1500, height: 900 });
  const { page } = view;
  await view.choose('motor');
  await view.shows('motor');
  await expect(page.locator('#engineName')).toHaveText('Test Motor');
  await page.locator('#btnCycle').click();
  await expect(page.locator('#strokes div').first()).toContainText('°');
  await expect(page.locator('#strokes [data-tone]')).toHaveText(['North poleUp']);
  await page.locator('#btnCycle').click();
  await page.keyboard.press('7');
  await view.explode(100);
  expect(await view.selected()).toBe('rotor');
  expect(await view.unseated()).toHaveLength(3);
  await expect(page.locator('#body .readout')).toContainText('200 mm'); // 4 units of 50 mm
  await page.keyboard.press('e'); // after the last one comes the first
  await view.shows('diesel');
});

test('the menu names the open engine, and closes without changing anything', async ({ open }) => {
  const view = await open({ engine: 'vtwin', width: 1500, height: 900 });
  const { page } = view;
  const menu = page.locator('#engines');
  await expect(page.locator('#engine')).toContainText('Motorcycle V-twin');
  await page.keyboard.press('7');
  await page.locator('#engine').focus();
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  expect(await view.selected()).toBe('crank'); // Escape was for the menu
  await page.locator('#engine').click();
  await page.mouse.click(5, 500); // beside the menu
  await expect(menu).toBeHidden();
  await view.choose('vtwin'); // the open one
  await expect(menu).toBeHidden();
  expect(await view.run((app) => app.assembly.engine.id)).toBe('vtwin');
});

test('the parts list, 3D view and inspector agree', async ({ open }) => {
  const view = await open({ width: 1500, height: 900 });
  const { page } = view;
  const row = page.locator('#parts button[data-part=flywheel]');
  await row.hover();
  expect(await view.run((app) => app.hovered?.id)).toBe('flywheel');
  await page.locator('#engineName').hover();
  expect(await view.run((app) => app.hovered)).toBeNull();
  await row.click();
  await view.idle();
  expect(await view.selected()).toBe('flywheel');
  await expect(page.locator('#parts [aria-current]')).toHaveAttribute('data-part', 'flywheel');
  await expect(page.locator('#partName')).toHaveText(await view.nameOf('flywheel'));
  await page.keyboard.press('3');
  await view.idle();
  expect(await view.selected()).toBeNull(); // the flywheel is not among them
  const subsystems = await page
    .locator('#parts button')
    .evaluateAll((rows: HTMLElement[]) => rows.map((r) => r.dataset.sub));
  expect(new Set(subsystems)).toEqual(new Set(['topend']));
});

test('the window with the shortcuts opens and closes', async ({ open }) => {
  const { page } = await open({});
  const help = page.locator('#helpBox');
  await page.keyboard.press('?');
  await expect(help).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(help).toBeHidden();
  await page.locator('#help').click();
  await page.locator('#closeHelp').click();
  await expect(help).toBeHidden();
  await page.locator('#help').click();
  await page.mouse.click(5, 5); // beside the window
  await expect(help).toBeHidden();
});
