// Checks a published site. Run: node tests/live.mjs <address> <the index.html that was published>
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const [address, file] = process.argv.slice(2);
if (!address || !file) throw new Error('Usage: node tests/live.mjs <address> <index.html>');
const expected = readFileSync(file, 'utf8');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A publish can take a moment to reach every server
let current = false;
for (let i = 0; i < 20 && !current; i++) {
  if (i) await wait(10_000);
  const response = await fetch(`${address}?check=${Date.now()}`).catch(() => null);
  current = response?.ok === true && (await response.text()) === expected;
}
if (!current) throw new Error(`${address} does not serve the published page`);
console.log(`ok  ${address} serves the published page`);

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
try {
  for (const engine of ['diesel', 'vtwin']) {
    const page = await browser.newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(String(e)));
    page.on('console', (m) => {
      if (m.type() === 'error') problems.push(m.text());
    });
    await page.goto(`${address}?dpr=1#${engine}`);
    await page.waitForSelector('#cover.done', { state: 'attached', timeout: 90_000 });
    const shown = await page.evaluate(() => ({
      id: window.__engine.asm.engine.id,
      calls: window.__engine.renderer.info.render.calls,
    }));
    if (shown.id !== engine || !shown.calls || problems.length)
      throw new Error(`${engine} did not load: ${JSON.stringify({ shown, problems })}`);
    console.log(`ok  ${engine} loads, ${shown.calls} draw calls`);
    await page.close();
  }
} finally {
  await browser.close();
}
