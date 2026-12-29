/*
 * What the published page costs on this computer.
 *   npm run bench                    every engine, drawn in software: compare script time and draw calls
 *   npm run bench -- vtwin           one engine
 *   HEADED=1 npm run bench           a real window and graphics card: compare frames per second too
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium, type Page } from '@playwright/test';
import { build, preview } from 'vite';
import { EXPECTED } from '../engines/expected.ts';

const INSTALLED = '/opt/pw-browsers/chromium';
const headless = !process.env.HEADED;

await build({ logLevel: 'warn' });
showSizes();
const server = await preview({ preview: { port: 4175, strictPort: true } });
const browser = await chromium.launch({
  headless,
  executablePath: existsSync(INSTALLED) ? INSTALLED : undefined,
  args: headless ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [],
});
const chosen = process.argv.slice(2);
for (const engine of chosen.length ? chosen : Object.keys(EXPECTED)) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 860 } });
  await page.goto(`http://localhost:4175/?dpr=1&lang=en#${engine}`);
  await page.waitForSelector('#cover.done', { state: 'attached' });
  console.log(`\n=== ${engine} ===`);
  console.table({ ...(await measureLoad(page)), ...(await measureUpdates(page)) });
  await page.goto(`http://localhost:4175/?dpr=1&lang=en&bench#${engine}`);
  await page.waitForFunction(() => document.querySelector('#stats')?.textContent.includes('\n\n'), null, {
    timeout: 120_000,
  });
  console.log(await page.locator('#stats').textContent());
  await page.close();
}
await browser.close();
await server.close();

/** Size of the files, compressed as a web server sends them. */
function showSizes(): void {
  const files = ['dist/index.html', ...readdirSync('dist/assets').map((name) => join('dist/assets', name))];
  const rows = files
    .filter((file) => !file.endsWith('.map'))
    .map((file) => ({ file, 'gzip (KB)': Math.round(gzipSync(readFileSync(file)).length / 102.4) / 10 }));
  console.table(rows);
}

function measureLoad(page: Page) {
  return page.evaluate(() => {
    const app = window.__engine;
    if (!app) throw new Error('The page did not start');
    const { info } = app.viewer.renderer;
    app.viewer.draw({ phase: 0, explode: 0, running: false });
    const { calls, triangles } = info.render;
    const picks: number[] = [];
    for (let y = 60; y < innerHeight; y += 47) {
      for (let x = 60; x < innerWidth; x += 47) {
        const started = performance.now();
        app.viewer.pick(x, y);
        picks.push(performance.now() - started);
      }
    }
    picks.sort((a, b) => a - b);
    const files = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    return {
      'page ready (ms)': Math.round(performance.getEntriesByName('ready')[0]?.startTime ?? Number.NaN),
      'download (KB)': Math.round(files.reduce((sum, file) => sum + file.transferSize, 0) / 1024),
      'hover median (ms)': Number(picks[Math.floor(picks.length / 2)].toFixed(2)),
      'hover p95 (ms)': Number(picks[Math.floor(picks.length * 0.95)].toFixed(2)),
      'draw calls at rest': calls,
      'triangles at rest': triangles,
      geometries: info.memory.geometries,
      'shader programs': info.programs?.length ?? 0,
    };
  });
}

/** The work of this code alone in 600 frames of a running, moving engine, without drawing. */
function measureUpdates(page: Page) {
  return page.evaluate(() => {
    const app = window.__engine;
    if (!app) throw new Error('The page did not start');
    app.viewer.renderer.render = () => {};
    app.setRunning(true);
    app.setExplode(1);
    app.invalidate = () => {};
    const times: number[] = [];
    let now = performance.now();
    for (let i = 0; i < 600; i++) {
      if (i % 200 === 100) app.setExplode(i % 400 < 200 ? 0 : 1);
      now += 16.7;
      const started = performance.now();
      app.tick(now);
      times.push(performance.now() - started);
    }
    times.sort((a, b) => a - b);
    return { 'update median (ms)': times[300], 'update p95 (ms)': times[570] };
  });
}
