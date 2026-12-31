import { executablePath, SOFTWARE_GL } from '../browser';
import { expect, test } from './fixtures';

// Scrollbars that take room, as on most computers. Playwright hides them otherwise
test.use({ launchOptions: { executablePath, args: SOFTWARE_GL, ignoreDefaultArgs: ['--hide-scrollbars'] } });

test('the wiring window is drawn once for each size, however far the page is zoomed', async ({ open }) => {
  const { page } = await open({ engine: 'vtwin', width: 1500, height: 900 });
  await page.keyboard.press('w');
  await expect(page.locator('.layout button').first()).toBeVisible();
  const restless = await page.evaluate(async () => {
    const frames = async (count: number) => {
      for (let i = 0; i < count; i++) await new Promise((resolve) => requestAnimationFrame(resolve));
    };
    const sheet = document.querySelector('#wiringSheet');
    const dialog = document.querySelector<HTMLElement>('#wiring');
    if (!sheet || !dialog) return ['there is no wiring window'];
    let drawings = 0;
    new MutationObserver(() => drawings++).observe(sheet, { childList: true });
    const found: string[] = [];
    for (const tab of ['Layout', 'Diagram']) {
      document.querySelector<HTMLElement>(`#tab${tab}`)?.click();
      for (const zoom of [0.5, 0.67, 0.9, 1, 1.1, 1.25, 1.5]) {
        document.documentElement.style.zoom = String(zoom);
        for (let i = 0; i < 12; i++) {
          const [width, height] = [900 + i * 3.7, 440 + i * 7.3];
          Object.assign(dialog.style, { width: `${width}px`, height: `${height}px` });
          await frames(4); // scrollbars may come once, and then it must be at rest
          drawings = 0;
          await frames(4);
          if (drawings) found.push(`${tab}, ${width}×${height} at ${zoom}: ${drawings} times in 4 frames`);
        }
      }
    }
    return found;
  });
  expect(restless).toEqual([]);
});
