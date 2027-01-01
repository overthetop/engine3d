import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, test } from './fixtures';

interface Spot {
  x: number;
  y: number;
}
type View = readonly [azimuth: number, elevation: number];

/** Between them, these views show a part of everything. */
const VIEWS: readonly View[] = [
  [52, 17],
  [-60, 20],
  [130, 12],
];

/** Look at the whole exploded engine from one side, with nothing selected. */
async function lookFrom(engine: EnginePage, view: View): Promise<void> {
  await engine.run((app, angles) => {
    app.select(null);
    app.ui.inspector.setOpen(false);
    app.viewer.rig.go(app.viewer.rig.frame(1), angles, true);
    app.viewer.rig.userMoved = true;
    app.invalidate();
  }, view);
  await engine.idle();
}

/** For each part in sight, the point of a pixel grid with the most of the same part around it. */
function clickableSpots(engine: EnginePage): Promise<Record<string, Spot>> {
  return engine.run((app) => {
    const STEP = 13;
    const [LEFT, TOP] = [200, 45];
    app.viewer.camera.updateMatrixWorld();
    const pick = (x: number, y: number) =>
      document.elementFromPoint(x, y) === app.viewer.canvas ? (app.viewer.pick(x, y)?.id ?? null) : null;
    const columns = Math.floor((innerWidth - 2 * LEFT) / STEP);
    const rows = Math.floor((innerHeight - TOP - 20) / STEP);
    const grid = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: columns }, (__, j) => pick(LEFT + j * STEP, TOP + i * STEP)),
    );
    const best: Record<string, { x: number; y: number; around: number }> = {};
    grid.forEach((row, i) =>
      row.forEach((id, j) => {
        if (!id) return;
        const neighbors = [row[j - 1], row[j + 1], grid[i - 1]?.[j], grid[i + 1]?.[j]];
        const around = neighbors.filter((other) => other === id).length;
        if (around > (best[id]?.around ?? -1)) best[id] = { x: LEFT + j * STEP, y: TOP + i * STEP, around };
      }),
    );
    return best;
  });
}

for (const [engine, { parts }] of Object.entries(EXPECTED)) {
  /** The camera travels to each part, so more parts take longer. */
  const patience = Math.max(240_000, parts * 6_000);

  test(`${engine}: every part can be hovered and clicked in 3D`, async ({ open }) => {
    test.setTimeout(patience);
    const view = await open({ engine });
    const { page } = view;
    await view.explode(100);
    const left = new Set(await view.partIds());
    for (const angles of VIEWS) {
      if (!left.size) break;
      await lookFrom(view, angles);
      const spots = await clickableSpots(view);
      for (const id of [...left].filter((each) => each in spots)) {
        left.delete(id);
        const { x, y } = spots[id];
        const name = await view.nameOf(id);
        await lookFrom(view, angles);
        await page.mouse.move(x - 1, y);
        await page.mouse.move(x, y);
        await expect(page.locator('#tip.on'), id).toHaveText(name);
        await page.mouse.click(x, y);
        await view.idle();
        expect(await view.selected()).toBe(id);
        expect(await view.glowing()).toEqual([id]);
        await expect(page.locator('#partName')).toHaveText(name);
        await expect(page.locator('#drawer')).not.toHaveClass(/closed/);
        // The harness also lists its sensors
        await expect(page.locator('#body h3:not(.repair h3)')).toHaveCount(id === 'harness' ? 5 : 4);
      }
    }
    expect([...left], 'parts without a spot to click').toEqual([]);
  });

  test(`${engine}: Next and Previous go through all parts in order`, async ({ open }) => {
    test.setTimeout(patience);
    const view = await open({ engine });
    const ids = await view.partIds();
    await view.page.locator('#openDrawer').click();
    for (const id of [...ids, ids[0]]) {
      await view.page.locator('#next').click();
      await view.idle();
      expect(await view.selected()).toBe(id);
      expect(await view.glowing()).toEqual([id]);
      await expect(view.page.locator('#partName')).toHaveText(await view.nameOf(id));
    }
    await view.page.locator('#prev').click();
    expect(await view.selected()).toBe(ids.at(-1));
  });
}

test('a part says what has to come off first, and leads there', async ({ open }) => {
  const view = await open({ engine: 'tsi' });
  const { page } = view;
  await view.run((app) => app.select('pumpbelt'));
  const repair = page.locator('#body .repair');
  const [first] = await view.run((app) => app.assembly.part('pumpbelt')?.definition.removeFirst ?? []);
  const name = await view.nameOf(first);
  await expect(repair.locator('.takeOff button')).toHaveText([name]);
  await expect(repair).toContainText('erWin');
  await repair.getByRole('button', { name }).click();
  expect(await view.selected()).toBe(first);
  await expect(page.locator('#partName')).toHaveText(name);
  // Nothing covers the oil filter
  await view.run((app) => app.select('oilfilter'));
  await expect(repair).toContainText('nothing has to come off first');
  await expect(repair.locator('.takeOff')).toHaveCount(0);
});

test('the repair advice warns of high voltage', async ({ open }) => {
  const view = await open({ engine: 'reardrive' });
  await view.run((app) => app.select('phasecover'));
  await expect(view.page.locator('#body .repair')).toContainText('Danger to life');
  await expect(view.page.locator('#body .repair')).toContainText('service.tesla.com');
});
