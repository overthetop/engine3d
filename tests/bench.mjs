// Benchmark. Run: npm run bench                   both engines, software renderer: compare script time and draw calls
//                 npm run bench -- vtwin          one engine
//                 HEADED=1 npm run bench          real browser window and GPU: compare FPS too
import { open } from './harness.mjs';
const { browser, url, close } = await open(); const names = process.argv.slice(2);
for (const id of names.length ? names : ['diesel', 'vtwin']) {
console.log(`\n=== ${id} ===`); const page = await browser.newPage({ viewport: { width: 1440, height: 860 } });
await page.goto(`${url}?dpr=1#${id}`); await page.waitForSelector('#cover.done', { state: 'attached' });
const load = await page.evaluate(() => { const r = performance.getEntriesByType('resource').filter((e) => e.name.includes('jsdelivr')); let t = performance.now(); new __engine.asm.constructor(__engine.asm.engine).build(); t = performance.now() - t;
  const e = __engine, list = []; for (let y = 60; y < innerHeight; y += 47) for (let x = 60; x < innerWidth; x += 47) { e.ptr.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); e.pick(); list.push(e.perf.pick); } list.sort((a, b) => a - b);
  return { 'page ready (ms)': Math.round(e.readyMs), 'geometry build (ms)': Math.round(t), 'CDN transfer (KB)': Math.round(r.reduce((a, b) => a + b.transferSize, 0) / 1024), 'hover pick median (ms)': +list[list.length >> 1].toFixed(2), 'hover pick p95 (ms)': +list[Math.floor(list.length * 0.95)].toFixed(2), 'geometries': e.renderer.info.memory.geometries, 'shader programs': e.renderer.info.programs.length }; });
console.table(load);
// Application work alone (animation, posing, culling input), with drawing stubbed out
const app = await page.evaluate(async () => { const e = __engine, r = e.renderer.render, inv = e.invalidate; e.renderer.render = () => {}; e.invalidate = () => {}; e.setCycle(true); e.setExplode(1); const c = []; let t = performance.now(); for (let i = 0; i < 600; i++) { e.last = t; t += 16.7; if (i % 200 === 100) e.setExplode(i % 400 < 200 ? 0 : 1); const a = performance.now(); e.tick(t); c.push(performance.now() - a); } e.renderer.render = r; e.invalidate = inv; e.last = 0; e.setCycle(false); e.setExplode(0); c.sort((a, b) => a - b); return { 'app update median (ms)': +c[300].toFixed(2), 'app update p95 (ms)': +c[570].toFixed(2) }; });
console.table(app);
const res = await page.evaluate(() => __engine.bench(4)); console.log(`${res.gpu}\n${res.size} at ${res.dpr}x`); console.table(res.runs); await page.close();
}
await close();
