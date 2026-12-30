import { EXPECTED } from '../engines/expected';
import type { EnginePage } from './engine-page';
import { expect, LANGUAGES, test } from './fixtures';
import { panelFaults, textFaults } from './layout';

type Language = keyof typeof LANGUAGES;
const IDS = Object.keys(LANGUAGES) as Language[];
const SIZES = [
  [1920, 1080],
  [1280, 760],
  [1024, 768],
  [820, 1180],
  [390, 844],
  [360, 740],
  [844, 390],
] as const;

const setLanguage = (view: EnginePage, id: string) => view.run((app, language) => app.setLanguage(language), id);

for (const engine of Object.keys(EXPECTED)) {
  test(`${engine}: a change of language keeps everything else`, async ({ open }) => {
    const view = await open({ engine, width: 1500, height: 900 });
    const { page } = view;
    const offered = await page
      .locator('#lang option')
      .evaluateAll((all: HTMLOptionElement[]) => all.map((o) => o.value));
    expect(offered).toEqual(IDS);
    await page.keyboard.press('7');
    await page.keyboard.press('2');
    await view.explode(50);
    const state = () =>
      view.run((app) => ({
        selected: app.selected?.id,
        filter: app.filter,
        explode: app.explode,
        pill: document.querySelector<HTMLElement>('.pill[aria-pressed=true]')?.dataset.sub,
        row: document.querySelector<HTMLElement>('#parts [aria-current]')?.dataset.part,
        built: app.library.built,
        geometries: app.viewer.renderer.info.memory.geometries,
      }));
    const before = await state();
    for (const id of IDS.toReversed()) {
      await page.locator('#lang').selectOption(id);
      await page.waitForFunction((wanted) => window.__engine?.i18n.language === wanted, id);
      await view.idle();
      expect(await state()).toEqual(before);
      const name = await view.nameOf(EXPECTED[engine].heroes[1]);
      const [tag, direction] = LANGUAGES[id];
      await expect(page.locator('html')).toHaveAttribute('lang', tag);
      await expect(page.locator('html')).toHaveAttribute('dir', direction);
      await expect(page.locator('#partName')).toHaveText(name);
      await expect(page.locator('#parts [aria-current]')).toHaveText(name);
      expect((await page.locator('#leader text').textContent())?.replace(/[\u2066-\u2069]/g, '')).toBe(name);
      expect(await page.title()).toContain((await page.locator('#engineName').textContent()) ?? '-');
      const blank = await page.evaluate(
        () =>
          [...document.querySelectorAll<HTMLElement>('[data-text], [data-label], [data-tip]')].filter(
            (element) =>
              (element.dataset.text && !element.textContent) ||
              (element.dataset.label && !element.getAttribute('aria-label')) ||
              (element.dataset.tip && !element.title),
          ).length,
      );
      expect(blank).toBe(0);
      const inspector = await page.locator('#drawer').boundingBox();
      const index = await page.locator('#title').boundingBox();
      expect((inspector?.x ?? 0) < (index?.x ?? 0)).toBe(direction === 'rtl');
    }
  });

  for (const id of IDS) {
    test(`${engine}, ${id}: nothing overlaps, sticks out or is cut off at any size`, async ({ open }) => {
      const view = await open({ engine, query: `ao=0&lang=${id}` });
      const { page } = view;
      const faults: string[] = [];
      const note = async (state: string) => {
        let found: string[] = [];
        // The panels may still be on their way to a new place
        for (let tries = 0; tries < 20; tries++) {
          await page.waitForTimeout(60);
          await view.finishTransitions();
          found = [...(await page.evaluate(panelFaults)), ...(await page.evaluate(textFaults))];
          if (!found.length) return;
        }
        faults.push(...found.map((fault) => `${state}: ${fault}`));
      };
      await page.locator('#btnCycle').click();
      for (const [width, height] of SIZES) {
        const size = `${width}×${height}`;
        await page.setViewportSize({ width, height });
        await view.run((app) => {
          app.select(null);
          app.ui.inspector.setOpen(false);
        });
        await note(`${size}, closed`);
        await page.locator('#engine').click();
        await note(`${size}, engine menu`);
        await page.keyboard.press('Escape');
        await view.run((app) => app.ui.inspector.setOpen(true));
        await note(`${size}, open`);
        const tooWide = await view.run((app) => {
          const areas = ['#partName', '#tags', '#body', '#drawer .top', '#body .readout', '#drawer footer'];
          return app.assembly.parts
            .filter(({ id: part }) => {
              app.select(part);
              const cut = areas.some((area) => {
                const element = document.querySelector(area);
                return element && element.scrollWidth > element.clientWidth + 1;
              });
              return cut || (document.querySelector('#body')?.clientHeight ?? 0) < 60;
            })
            .map((part) => part.id);
        });
        faults.push(...tooWide.map((part) => `${size}: the text of ${part} does not fit`));
      }
      expect(faults).toEqual([]);
    });
  }
}

test('Arabic is mirrored: arrow keys, framing and slider', async ({ open }) => {
  const view = await open({ width: 1500, height: 900 });
  const { page } = view;
  await setLanguage(view, 'ar');
  await page.locator('#openDrawer').click();
  await view.idle();
  await page.locator('#stage canvas').focus();
  const ids = await view.partIds();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  expect(await view.selected()).toBe(ids[1]);
  await page.keyboard.press('ArrowRight');
  expect(await view.selected()).toBe(ids[0]);
  await view.idle();

  const inset = await view.run((app) => app.viewer.rig.inset);
  const inspector = await page.locator('#drawer').boundingBox();
  const index = await page.locator('#title').boundingBox();
  expect(inset.left).toBeGreaterThanOrEqual((inspector?.x ?? 0) + (inspector?.width ?? 0) - 1);
  expect(1500 - inset.right).toBeLessThanOrEqual((index?.x ?? 0) + 1);

  const slider = await page.locator('#explode').boundingBox();
  if (!slider) throw new Error('No slider');
  await page.mouse.click(slider.x + slider.width * 0.1, slider.y + slider.height / 2);
  expect(await view.run((app) => app.viewer.explosion.target)).toBeGreaterThan(0.8);
});

test('the choice is remembered, and the last of several quick ones wins', async ({ open }) => {
  const view = await open({});
  await view.run((app) => Promise.all(['de', 'ja', 'xx', 'ar'].map((id) => app.setLanguage(id))));
  await expect(view.page.locator('html')).toHaveAttribute('lang', 'ar');
  await view.page.reload();
  await expect(view.page.locator('#cover.done')).toBeAttached();
  await expect(view.page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(view.page.locator('#lang')).toHaveValue('ar');
});

test('choosing by mouse gives the shortcuts their keys back', async ({ open }) => {
  const { page } = await open({});
  const menu = page.locator('#lang');
  await menu.dispatchEvent('pointerdown');
  await menu.selectOption('de');
  await expect(menu).not.toBeFocused();
  await menu.focus();
  await page.keyboard.press('Tab');
  await menu.focus();
  await menu.selectOption('en');
  await expect(menu).toBeFocused();
});

const STARTS: [locale: string, query: string, expected: Language][] = [
  ['de-AT', '', 'de'],
  ['zh-TW', '', 'zh'],
  ['fr-FR', '', 'en'],
  ['fr-FR', 'lang=bg', 'bg'],
  ['ja-JP', 'lang=xx', 'ja'],
];
for (const [locale, query, expected] of STARTS) {
  test(`a ${locale} browser ${query} starts in ${expected}, error pages included`, async ({ open }) => {
    const { page } = await open({
      locale,
      query,
      mayFail: true,
      prepare: (each) => each.route('**/assets/app-*.js', (route) => route.abort()),
    });
    await expect(page.locator('html')).toHaveAttribute('lang', LANGUAGES[expected][0]);
    await expect(page.locator('.diag li')).toHaveCount(2);
    await expect(page.locator('.diag h2')).not.toBeEmpty();
  });
}
