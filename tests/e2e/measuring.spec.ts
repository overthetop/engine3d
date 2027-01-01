import { EXPECTED } from '../engines/expected';
import { expect, test } from './fixtures';

test('?stats shows what a frame costs', async ({ open }) => {
  const { page } = await open({ query: 'stats&lang=en' });
  await page.locator('#btnCycle').click();
  await expect(page.locator('#stats')).toContainText(/\d+ fps/i);
});

test('?bench measures four runs and then shows a table', async ({ open }) => {
  test.slow();
  const { page } = await open({ query: 'bench&lang=en' });
  const box = page.locator('#stats');
  await expect(box).toContainText(EXPECTED.diesel.title);
  const rows = (await box.textContent())?.split('\n') ?? [];
  expect(rows).toHaveLength(8); // GPU, settings, a blank line, column names and four runs
});
