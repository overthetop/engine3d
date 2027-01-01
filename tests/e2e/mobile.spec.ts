import type { CDPSession } from '@playwright/test';
import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, LANGUAGES, test } from './fixtures';
import { panelFaults, textFaults, touchFaults } from './layout';

/* The page on phones and tablets, used with fingers. The check "Mobile friendly" of a pull request runs these. */

/** Screens as the browser leaves them, from the smallest phone in use to a tablet on its side. */
const SCREENS = [
  [320, 568],
  [375, 553],
  [360, 740],
  [430, 932],
  [568, 320],
  [667, 375],
  [932, 430],
  [820, 1180],
  [1180, 820],
] as const;
/** Lines of text in sight without scrolling, at the least. */
const READABLE = 90;

const tag = '@mobile';

/** What a finger does, sent to the browser as the screen of a phone would. */
class Finger {
  constructor(private readonly session: CDPSession) {}

  static async on({ page }: EnginePage): Promise<Finger> {
    return new Finger(await page.context().newCDPSession(page));
  }

  /** Move one or more fingers along straight lines, from and to points of the window. */
  async slide(paths: { from: [number, number]; to: [number, number] }[]): Promise<void> {
    const STEPS = 8;
    const at = (share: number) =>
      paths.map(({ from, to }, id) => ({
        id,
        x: from[0] + (to[0] - from[0]) * share,
        y: from[1] + (to[1] - from[1]) * share,
      }));
    await this.session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
    for (let i = 1; i <= STEPS; i++) {
      await this.session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(i / STEPS) });
    }
    await this.session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
}

for (const language of Object.keys(LANGUAGES)) {
  test(`${language}: every engine fits every phone and tablet, for fingers too`, { tag }, async ({ open }) => {
    // Every engine on nine screens. The slowest machines of CI need about 20 seconds for each.
    test.setTimeout(Object.keys(EXPECTED).length * 30_000);
    const view = await open({ query: `ao=0&lang=${language}`, width: 390, height: 844, touch: true });
    const { page } = view;
    const faults: string[] = [];
    const note = async (state: string) => {
      let found: string[] = [];
      // The panels may still be on their way to a new place
      for (let tries = 0; tries < 20; tries++) {
        await page.waitForTimeout(60);
        await view.finishTransitions();
        found = [];
        for (const look of [panelFaults, textFaults, touchFaults]) found.push(...(await page.evaluate(look)));
        if (!found.length) return;
      }
      faults.push(...found.map((fault) => `${state}: ${fault}`));
    };
    await page.locator('#btnCycle').tap();
    for (const engine of Object.keys(EXPECTED)) {
      await view.run((app, id) => app.setEngine(id), engine);
      for (const [width, height] of SCREENS) {
        const screen = `${engine}, ${width}×${height}`;
        await page.setViewportSize({ width, height });
        await view.run((app) => {
          app.select(null);
          app.ui.inspector.setOpen(false);
        });
        await note(`${screen}, closed`);
        await page.locator('#engine').tap();
        await note(`${screen}, engine menu`);
        await page.keyboard.press('Escape');
        await view.run((app) => app.select(app.assembly.engine.heroes[1]));
        await note(`${screen}, open`);
        const room = await page.locator('#body').evaluate((body) => body.clientHeight);
        if (room < READABLE) faults.push(`${screen}: only ${room} pixels to read in`);
      }
    }
    expect(faults).toEqual([]);
  });
}

test('fingers: a tap selects, a drag turns and two fingers zoom', { tag }, async ({ open }) => {
  const view = await open({ width: 390, height: 844, touch: true });
  const { page } = view;
  const finger = await Finger.on(view);
  const camera = () =>
    view.run(({ viewer: { controls } }) => ({ angle: controls.getAzimuthalAngle(), distance: controls.getDistance() }));

  const before = await camera();
  await finger.slide([{ from: [120, 400], to: [260, 400] }]);
  await view.idle();
  const turned = await camera();
  expect(Math.abs(turned.angle - before.angle)).toBeGreaterThan(0.2);
  expect(await view.selected(), 'a drag is not a tap').toBeNull();

  await finger.slide([
    { from: [180, 400], to: [100, 400] },
    { from: [220, 400], to: [300, 400] },
  ]);
  await view.idle();
  expect((await camera()).distance).toBeLessThan(turned.distance * 0.8);
  expect(await page.evaluate(() => visualViewport?.scale), 'the page itself does not zoom').toBe(1);

  const under = await view.run((app) => app.viewer.pick(195, 400)?.id ?? null);
  expect(under).not.toBeNull();
  await page.touchscreen.tap(195, 400);
  await view.idle();
  expect(await view.selected()).toBe(under);
  await expect(page.locator('#drawer')).not.toHaveClass(/closed/);
});

test('nothing hides behind the camera of a phone on its side', { tag }, async ({ open }) => {
  const NOTCH = 59;
  const view = await open({ width: 852, height: 393, touch: true });
  const { page } = view;
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setSafeAreaInsetsOverride', { insets: { left: NOTCH, right: NOTCH, bottom: 21 } });
  const hidden = () =>
    page.evaluate((notch) => {
      const controls = [...document.querySelectorAll('button, select, input, #title h1, #body')];
      return controls
        .filter((element) => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden')
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.left < notch - 1 || box.right > innerWidth - notch + 1 || box.bottom > innerHeight - 20;
        })
        .map((element) => element.id || element.textContent);
    }, NOTCH);
  for (const language of ['en', 'ar']) {
    await view.run((app, id) => app.setLanguage(id), language);
    await expect.poll(hidden, `${language}, closed`).toEqual([]);
    await page.locator('#openDrawer').tap();
    await expect.poll(hidden, `${language}, open`).toEqual([]);
    await page.locator('#closeDrawer').tap();
  }
});
