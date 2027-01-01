import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, LANGUAGES, test } from './fixtures';
import { sheetFaults, touchFaults } from './layout';

const WIRED = Object.entries(EXPECTED).flatMap(([engine, { devices }]) => (devices ? [{ engine, devices }] : []));

const device = (view: EnginePage) => view.run((app) => app.device);
const textOf = (view: EnginePage, id: string) =>
  view.run((app, each) => app.i18n.engine(app.assembly.engine.id).wiring?.[each], id);

for (const { engine, devices } of WIRED) {
  test(`${engine}: every device can be picked in the layout, the diagram and the list`, async ({ open }) => {
    const view = await open({ engine, width: 1500, height: 900 });
    const { page } = view;
    const info = page.locator('#wiringInfo');
    await page.keyboard.press('w');
    await expect(page.locator('#wiring')).toBeVisible();
    await expect(page.locator('.layout button')).toHaveCount(devices);
    const ids = await page
      .locator('#wiringInfo [data-device]')
      .evaluateAll((all) => all.map((each) => (each as HTMLElement).dataset.device ?? ''));
    expect(ids).toHaveLength(devices);
    for (const [i, id] of ids.entries()) {
      if (i % 2) await page.locator('#tabDiagram').click();
      else await page.locator('#tabLayout').click();
      await page.locator(`.paper button[data-device=${id}]`).click();
      const text = await textOf(view, id);
      await expect(info.locator('header')).toContainText(text?.name ?? '-');
      for (const each of [text?.what, text?.signal, text?.fault]) await expect(info).toContainText(each ?? '-');
      expect(await device(view)).toBe(id);
      await expect(page.locator(`.paper button.on`)).toHaveCount(1);
      await info.locator('.back').click();
      await expect(info.locator('li')).toHaveCount(devices);
    }
    // The same through the list, then on to the engine
    const last = ids[ids.length - 1];
    await info.locator(`[data-device=${last}]`).click();
    await expect(info.locator('.back')).toBeFocused();
    await page.locator('#wiringShow').click();
    await expect(page.locator('#wiring')).toBeHidden();
    await view.idle();
    expect(await view.selected()).toBe('harness');
    expect(await view.glowing()).toEqual(['harness']);
    await expect(page.locator('#body .devices header')).toContainText((await textOf(view, last))?.name ?? '-');
  });
}

for (const language of Object.keys(LANGUAGES)) {
  test(`${language}: the wiring window fits every size`, async ({ open }) => {
    const view = await open({ query: `lang=${language}` });
    const { page } = view;
    const faults: string[] = [];
    for (const { engine } of WIRED) {
      await view.run((app, id) => app.setEngine(id), engine);
      for (const [width, height] of [
        [1920, 1080],
        [1100, 760],
        [820, 1180],
        [390, 844],
        [844, 390],
      ]) {
        await page.setViewportSize({ width, height });
        await page.keyboard.press('w');
        for (const tab of ['Layout', 'Diagram']) {
          await page.locator(`#tab${tab}`).click();
          await expect(page.locator(`.${tab.toLowerCase()} button`).first()).toBeAttached();
          for (const id of [null, 'crank']) {
            await view.run((app, each) => app.selectDevice(each), id);
            const found = await page.evaluate(sheetFaults);
            faults.push(...found.map((fault) => `${engine}, ${width}×${height}, ${tab}: ${fault}`));
          }
        }
        await page.keyboard.press('Escape');
      }
    }
    expect(faults).toEqual([]);
  });
}

test('the wiring window takes fingers', { tag: '@mobile' }, async ({ open }) => {
  const view = await open({ width: 390, height: 844, touch: true });
  const { page } = view;
  await page.locator('#btnWiring').tap();
  await expect(page.locator('.layout')).toBeVisible();
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [667, 375],
    [820, 1180],
  ]) {
    await page.setViewportSize({ width, height });
    for (const tab of ['Layout', 'Diagram']) {
      await page.locator(`#tab${tab}`).tap();
      await expect.poll(() => page.evaluate(touchFaults), `${width}×${height}, ${tab}`).toEqual([]);
    }
  }
  await page.locator('#tabLayout').tap();
  await page.locator('.layout button[data-device=crank]').tap();
  expect(await device(view)).toBe('crank');
});

test('a click on a sensor in 3D explains it, and a click beside it leads back', async ({ open }) => {
  const view = await open({ width: 1500, height: 900 });
  const { page } = view;
  await view.run((app) => app.select('harness'));
  await view.idle();
  const spot = await view.run((app) => {
    app.viewer.scene.updateMatrixWorld();
    const harness = app.assembly.part('harness');
    const rail = app.assembly.engine.wiring?.devices.find(({ id }) => id === 'railpressure');
    if (!harness || !rail) throw new Error('No rail pressure sensor');
    return app.viewer.project(harness, rail.spots[0].at);
  });
  await page.mouse.click(spot.x, spot.y);
  await view.idle();
  expect(await device(view)).toBe('railpressure');
  const text = await textOf(view, 'railpressure');
  await expect(page.locator('#leader text')).toHaveText(text?.name ?? '-');
  await expect(page.locator('#body')).toContainText(text?.signal ?? '-');
  await page.locator('#body .back').click();
  expect(await device(view)).toBeNull();
  expect(await view.selected()).toBe('harness');
  await page.locator('#body li button').first().click();
  expect(await device(view)).not.toBeNull();
  await page.locator('#next').click();
  expect(await device(view)).toBeNull();
});

test('a sensor inside a closed housing shows through glass, until it is left', async ({ open }) => {
  const view = await open({ engine: 'electric' });
  const glass = () => view.run((app) => app.assembly.parts.filter(({ ghost }) => ghost > 0.5).map(({ id }) => id));
  await view.run((app) => app.selectDevice('current'));
  const around = ['invertercase', 'screen', 'invertercover', 'lidseal', 'driverboard', 'controlboard'];
  await expect.poll(glass).toEqual(around);
  await view.run((app) => app.selectDevice('vehicle'));
  await expect.poll(glass).toEqual([]);
  await view.run((app) => app.selectDevice('current'));
  await expect.poll(glass).toEqual(around);
  await view.run((app) => app.select('housing'));
  await expect.poll(glass).toEqual([]);
});

test('a sensor picked with the keyboard moves the view and its name at once', async ({ open }) => {
  const view = await open({ width: 1500, height: 900 });
  const { page } = view;
  await view.run((app) => app.select('harness'));
  await view.idle();
  await page.locator('#body [data-device=railpressure]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#leader text')).toHaveText((await textOf(view, 'railpressure'))?.name ?? '-', {
    timeout: 10_000,
  });
});

test('the layout shows the engine in lines and the harness in color, whatever the state', async ({ open }) => {
  const view = await open({ width: 1100, height: 700, drawing: true });
  const { page } = view;
  await view.run((app) => {
    app.setXray(true);
    app.setExplode(1);
  });
  await view.idle();
  await page.locator('#btnWiring').click();
  const shades = await page.locator('.layout canvas').evaluate((canvas: HTMLCanvasElement) => {
    const { data } = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height) ?? { data: [] };
    let paper = 0;
    let dark = 0;
    let gray = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] === 244 && data[i + 1] === 241) paper++;
      else if (data[i] < 60) dark++;
      else gray++;
    }
    return [paper, dark, gray].map((count) => count / (data.length / 4));
  });
  expect(shades[0], 'paper').toBeGreaterThan(0.3);
  expect(shades[1], 'cables').toBeGreaterThan(0.005);
  expect(shades[2], 'engine').toBeGreaterThan(0.1);
  await page.keyboard.press('Escape');
  await view.idle();
  const state = await view.run((app) => ({
    size: [app.viewer.canvas.width, app.viewer.canvas.height],
    hidden: app.assembly.parts.filter(({ group }) => !group.visible).length,
    explode: app.explode,
  }));
  expect(state).toEqual({ size: [1100, 700], hidden: 0, explode: 1 });
});

test('keys work the tabs, and leave the engine alone while the window is open', async ({ open }) => {
  const { page } = await open({});
  await page.keyboard.press('w');
  await page.locator('#tabLayout').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#tabDiagram')).toBeFocused();
  await expect(page.locator('#tabDiagram')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.legend b').first()).toHaveText('SIG');
  await page.keyboard.press('x');
  await expect(page.locator('#btnXray')).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Escape');
  await expect(page.locator('#wiring')).toBeHidden();
});

test('an engine without a harness offers no wiring', async ({ open }) => {
  const { page } = await open({ engine: 'motor', query: 'motor' });
  await expect(page.locator('#btnWiring')).toBeHidden();
  await page.keyboard.press('w');
  await expect(page.locator('#wiring')).toBeHidden();
});
