// Checks a published site. Run: node tests/live.ts <address> <the index.html that was published>
import { existsSync, readFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from '@playwright/test';
import { EXPECTED } from './engines/expected.ts';

const INSTALLED = '/opt/pw-browsers/chromium';
const TRIES = 20;
const [address, file] = process.argv.slice(2);
if (!address || !file) throw new Error('Usage: node tests/live.ts <address> <index.html>');

// It names the scripts by their content, so the same page means the same code
const expected = readFileSync(file, 'utf8');
const isCurrent = async () => {
  const response = await fetch(`${address}?check=${Date.now()}`).catch(() => null);
  return response?.ok === true && (await response.text()) === expected;
};

// A publish can take a moment to reach every server
let current = await isCurrent();
for (let i = 1; i < TRIES && !current; i++) {
  await wait(10_000);
  current = await isCurrent();
}
if (!current) throw new Error(`${address} does not serve the published page`);
console.log(`ok  ${address} serves the published page`);

const browser = await chromium.launch({
  executablePath: existsSync(INSTALLED) ? INSTALLED : undefined,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
try {
  for (const [engine, { parts }] of Object.entries(EXPECTED)) {
    const page = await browser.newPage();
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(String(error)));
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text());
    });
    await page.goto(`${address}?dpr=1#${engine}`);
    await page.waitForSelector('#cover.done', { state: 'attached', timeout: 90_000 });
    const shown = await page.evaluate(() => ({
      id: window.__engine?.assembly.engine.id,
      parts: window.__engine?.assembly.parts.length,
      calls: window.__engine?.viewer.renderer.info.render.calls,
    }));
    if (shown.id !== engine || shown.parts !== parts || !shown.calls || problems.length) {
      throw new Error(`${engine} did not load: ${JSON.stringify({ shown, problems })}`);
    }
    console.log(`ok  ${engine} loads, ${shown.calls} draw calls`);
    await page.close();
  }
} finally {
  await browser.close();
}
