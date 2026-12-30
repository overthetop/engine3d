import { EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';

const FILTERS = ['all', 'rotating', 'topend', 'fuel', 'block'];

for (const [engine, { heroes, running }] of Object.entries(EXPECTED)) {
  test(`${engine}: keys and buttons`, async ({ open }) => {
    const view = await open({ engine });
    const { page } = view;
    const press = async (key: string) => {
      await page.keyboard.press(key);
      await view.idle();
    };

    await test.step('1 to 5 filter', async () => {
      for (const [i, filter] of FILTERS.entries()) {
        await press(String(i + 1));
        await expect(page.locator('.pill[aria-pressed=true]')).toHaveAttribute('data-sub', filter);
        const wrong = await view.run(
          (app, wanted) =>
            app.assembly.parts.filter((part) => (part.ghost === 1) !== (wanted !== 'all' && part.subsystem !== wanted))
              .length,
          filter,
        );
        expect(wrong).toBe(0);
      }
      await page.locator('.pill[data-sub=fuel]').click();
      expect(await view.run((app) => app.filter)).toBe('fuel');
      await page.locator('.pill[data-sub=all]').click();
    });

    await test.step('6 to 9 jump to key parts, Escape clears', async () => {
      for (const [i, hero] of heroes.entries()) {
        await page.keyboard.press(String(i + 6));
        expect(await view.selected()).toBe(hero);
      }
      await press('Escape');
      expect(await view.selected()).toBeNull();
      await expect(page.locator('#drawer')).not.toHaveClass(/closed/);
      await press('Escape');
      await expect(page.locator('#drawer')).toHaveClass(/closed/);
    });

    await test.step('X is X-ray', async () => {
      await press('x');
      const glass = await view.run((app) =>
        app.assembly.parts.filter((part) => part.definition.shell).map((part) => part.ghost),
      );
      expect(glass.length).toBeGreaterThan(2);
      expect(new Set(glass)).toEqual(new Set([1]));
      await press('x');
      const solid = await view.run((app) =>
        app.assembly.parts.every(
          (part) => part.ghost === 0 && part.materials.every((m) => !m.transparent && m.depthWrite),
        ),
      );
      expect(solid).toBe(true);
    });

    await test.step('G shows the guides', async () => {
      await press('g');
      await page.locator('[data-preset="50"]').click();
      await view.idle();
      expect(await view.run((app) => app.explode)).toBe(0.5);
      expect(await view.run((app) => app.viewer.explosion.guides.lines.visible)).toBe(true);
    });

    await test.step('C runs the engine', async () => {
      await page.keyboard.press('c');
      await expect(page.locator('#strokes')).toBeVisible();
      await page.waitForFunction(() => (window.__engine?.phase ?? 0) > 0);
      expect(await view.readoutAt60()).toEqual(running);
      await press('c');
      await expect(page.locator('#strokes')).toBeHidden();
    });
  });

  test(`${engine}: the user's hand wins over the camera`, async ({ open }) => {
    const view = await open({ engine });
    const { page } = view;
    const gliding = () => view.run((app) => app.viewer.rig.goal !== null);
    await page.keyboard.press('7');
    expect(await gliding()).toBe(true);
    await page.mouse.move(420, 420);
    await page.mouse.down();
    await page.mouse.move(480, 440, { steps: 4 });
    expect(await gliding()).toBe(false);
    await page.mouse.up();
    await view.idle();
    expect(await view.selected()).toBe(EXPECTED[engine].heroes[1]);

    await test.step('a click beside the engine clears the selection', async () => {
      const empty = await view.run((app) => {
        for (let y = 90; y < innerHeight - 120; y += 20) {
          for (let x = 330; x < innerWidth - 20; x += 20) {
            const onCanvas = document.elementFromPoint(x, y) === app.viewer.canvas;
            if (onCanvas && !app.viewer.pick(x, y)) return { x, y };
          }
        }
        throw new Error('The engine fills the whole window');
      });
      await page.mouse.click(empty.x, empty.y);
      await view.idle();
      expect(await view.selected()).toBeNull();
    });

    await test.step('R goes back to the home view', async () => {
      await page.keyboard.press('r');
      await view.idle();
      const off = await view.run((app) => {
        const { rig, controls, camera } = app.viewer;
        const { center, distance } = rig.frame(app.explode);
        return [controls.target.distanceTo(center), Math.abs(camera.position.distanceTo(center) - distance)];
      });
      expect(Math.max(...off)).toBeLessThan(0.02);
    });
  });

  test(`${engine}: draws nothing while idle, and survives a jump of the clock`, async ({ open }) => {
    const view = await open({ engine });
    await view.run((app) => {
      app.setRunning(true);
      app.tick(performance.now() + 9000);
      app.tick(performance.now());
      app.setRunning(false);
    });
    await view.idle();
    expect(await view.run((app) => app.viewer.camera.position.toArray().every(Number.isFinite))).toBe(true);
    const frames = await view.run((app) => app.stats.frames);
    expect(frames).toBeGreaterThan(1);
    await view.page.waitForTimeout(1000);
    expect(await view.run((app) => app.stats.frames)).toBe(frames);
  });
}

test('the arrow keys step through parts, but move the slider when it has the focus', async ({ open }) => {
  const view = await open({});
  await view.page.keyboard.press('ArrowRight');
  await view.page.keyboard.press('ArrowRight');
  await view.page.keyboard.press('ArrowLeft');
  expect(await view.selected()).toBe((await view.partIds())[0]);
  await view.page.locator('#explode').focus();
  await view.page.keyboard.press('ArrowRight');
  expect(await view.run((app) => app.viewer.explosion.target)).toBeCloseTo(0.005);
  expect(await view.selected()).toBe((await view.partIds())[0]);
});

test('the parts list collapses and opens', async ({ open }) => {
  const view = await open({ width: 1500, height: 900 });
  const button = view.page.locator('#collapseTitle');
  await expect(view.page.locator('#parts')).toBeVisible();
  await button.click();
  await expect(view.page.locator('#parts')).toBeHidden();
  await expect(button).toHaveAttribute('aria-label', 'Show parts list');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
});
