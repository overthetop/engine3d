// End-to-end checks. Run: npm test   (add a word to run matching groups only)
import { open, page0 } from './harness.mjs';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

// With no arguments, run every group in its own process, three at a time.
const only = process.argv.slice(2);
if (!only.length) {
  const queue = ['select', 'controls', 'drift', 'responsive', 'load', 'failure', 'mechanics']; let bad = 0;
  const worker = async () => { while (queue.length) { const g = queue.shift(); await new Promise((res) => { const c = spawn(process.execPath, [fileURLToPath(import.meta.url), g]); let out = ''; c.stdout.on('data', (d) => out += d); c.stderr.on('data', (d) => out += d); c.on('close', (code) => { bad += code ? 1 : 0; console.log(out.trimEnd()); res(); }); }); } };
  await Promise.all([worker(), worker(), worker()]); console.log(bad ? `\n${bad} group(s) failed` : '\nAll groups passed'); process.exit(bad ? 1 : 0);
}

const { browser, url, close } = await open();
let failed = 0, passed = 0;
const check = (name, ok, info = '') => { ok ? passed++ : failed++; console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${info !== '' ? `  (${info})` : ''}`); };

/** Opens the app and records every console error/warning and uncaught error. */
async function launch({ to = `${url}?dpr=1`, w = 1280, h = 760, prep } = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h } }), log = []; page.setDefaultTimeout(60000);
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall due to ReadPixels/.test(m.text())) log.push(m.text()); }); // that notice is about the test screenshots
  page.on('pageerror', (e) => log.push(String(e))); await prep?.(page); await page.goto(to);
  await page.waitForFunction(() => document.querySelector('#cover.done, .diag'), null, { polling: 100 }); return { page, log };
}
/** Skip slow software rasterising while waiting; app logic still runs each frame. */
const mute = (page) => page.evaluate(() => { const r = __engine.renderer; r._draw ??= r.render; r.render = () => {}; __engine.dprLocked = true; });
const idle = (page) => page.waitForFunction(() => !__engine.raf && !__engine.dirty, null, { polling: 50 });
const draw = (page) => page.evaluate(() => { const r = __engine.renderer; r.render = r._draw; r.render(__engine.scene, __engine.camera); r.render = () => {}; });
const seats = (page) => page.evaluate(() => __engine.asm.parts.filter((p) => { const g = p.group, u = g.userData; return !(g.position.equals(u.assembledPos) && g.quaternion.equals(u.assembledQuat)); }).map((p) => p.id));

const groups = {
  async load() {
    const { page, log } = await launch(); await page.waitForTimeout(300);
    check('http: starts with no console or shader errors', !log.length, log.join(' | '));
    const s = await page.evaluate(() => ({ n: __engine.asm.parts.length, programs: __engine.renderer.info.programs.every((p) => !p.diagnostics),
      meta: __engine.asm.parts.every((p) => { const u = p.group.userData; return p.group.name && u.assembledPos && u.assembledQuat && u.explodeVector && u.explodeDistance !== undefined && u.subsystem; }) }));
    check('16 named parts with full explode metadata', s.n === 16 && s.meta); check('all shader programs valid', s.programs); const cost = (moving) => page.evaluate((moving) => { const e = __engine; e.shadowDirty = moving; e.dirty = true; e.last = 0; e.tick(performance.now()); const { calls, triangles } = e.renderer.info.render; return { calls, triangles }; }, moving);
    const still = await cost(false), moving = await cost(true); check('draw budget with parts at rest: 100 calls, 250k triangles', still.calls <= 100 && still.triangles <= 250000, `${still.calls} calls, ${still.triangles} triangles`); check('draw budget with shadows updating: 160 calls, 450k triangles', moving.calls <= 160 && moving.triangles <= 450000, `${moving.calls} calls, ${moving.triangles} triangles`);
    const f = await launch({ to: pathToFileURL(page0).href }); check('file://: starts with no errors', !f.log.length && await f.page.evaluate(() => !!window.__engine), f.log.join(' | '));
    await page.close(); await f.page.close();
  },
  async drift() {
    const { page, log } = await launch(); await mute(page); const s = page.locator('#explode');
    for (const v of [100, 0, 100, 0]) { await s.fill(String(v)); await idle(page); if (v) { const off = await seats(page); check('100%: every part except the block anchor has moved', off.length === 15, `${off.length} moved`); } else check('0%: exact assembled position and rotation', !(await seats(page)).length, (await seats(page)).join()); }
    await page.locator('#btnCycle').click(); for (const v of [100, 35, 80, 0]) { await s.fill(String(v)); await page.waitForTimeout(v ? 250 : 3000); }
    check('0% while the cycle runs, after mid-travel reversals', !(await seats(page)).length); await page.locator('#btnCycle').click();
    await page.keyboard.press('Space'); await page.waitForFunction(() => __engine.explosion.value > 0.6); const g = await seats(page); await page.keyboard.press('Space'); const v = await page.evaluate(() => __engine.explosion.target);
    check('auto explode plays, and Space pauses it in place', g.length === 15 && v > 0.5, `paused at ${Math.round(v * 100)}%`); await page.locator('[data-preset="0"]').click(); await idle(page); check('0% after auto explode', !(await seats(page)).length);
    check('no errors', !log.length, log.join(' | ')); await page.close();
  },
  async select() {
    const { page, log } = await launch(); await mute(page); await page.locator('[data-preset="100"]').click(); await idle(page);
    const ids = await page.evaluate(() => __engine.asm.parts.map((p) => p.id));
    const view = async (v) => { await page.evaluate(([az, el]) => { const e = __engine; e.select(null); e.ui.setOpen(false); const f = e.rig.frame(1); e.rig.go(f.c, f.d, az, el, true); e.rig.userMoved = true; e.invalidate(); }, v); await idle(page); };
    const left = new Set(ids);
    for (const v of [[52, 17], [-60, 20], [130, 12]]) {
      if (!left.size) break; await view(v);
      // One pass over a pixel grid, keeping a spot well inside each visible part
      const spots = await page.evaluate(() => { const e = __engine, S = 13, grid = [], out = {}; e.camera.updateMatrixWorld();
        for (let y = 45; y < innerHeight - 20; y += S) { const row = []; for (let x = 200; x < innerWidth - 200; x += S) { let id = null; if (document.elementFromPoint(x, y) === e.canvas) { e.ptr.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); id = e.pick()?.id ?? null; } row.push(id); } grid.push(row); }
        grid.forEach((r, i) => r.forEach((id, j) => { if (!id) return; const n = [r[j - 1], r[j + 1], grid[i - 1]?.[j], grid[i + 1]?.[j]].filter((k) => k === id).length; if (!out[id] || n > out[id].n) out[id] = { n, x: 200 + j * S, y: 45 + i * S }; })); return out; });
      for (const id of [...left].filter((k) => spots[k])) {
        const at = spots[id]; left.delete(id); await view(v); await page.mouse.move(at.x - 1, at.y); await page.mouse.move(at.x, at.y); await page.waitForFunction((id) => __engine.hovered?.id === id, id, { timeout: 3000 }).catch(() => {}); const tip = await page.evaluate(() => document.querySelector('#tip.on')?.textContent);
        await page.mouse.click(at.x, at.y); await idle(page);
        const r = await page.evaluate(() => { const e = __engine; return { sel: e.selected?.id, name: e.selected?.name, title: document.querySelector('#partName').textContent, open: !document.querySelector('#drawer').classList.contains('closed'), lit: e.asm.parts.filter((p) => p.fx.uHi.value > 0.45).map((p) => p.id).join(), heads: document.querySelectorAll('#body h3').length }; });
        const ok = r.sel === id && r.title === r.name && r.open && r.lit === id && r.heads === 4 && tip === r.name; check(`3D hover and click: ${id}`, ok, ok ? '' : JSON.stringify({ ...r, tip }));
      }
    }
    const missing = [...left];
    check('every part has a clickable spot', !missing.length, missing.join());
    await page.evaluate(() => __engine.select(null)); const seen = [];
    for (let i = 0; i < 17; i++) { await page.locator('#next').click(); await idle(page); const r = await page.evaluate(() => ({ id: __engine.selected.id, ok: document.querySelector('#partName').textContent === __engine.selected.name && __engine.asm.parts.filter((p) => p.fx.uHi.value > 0.45).map((p) => p.id).join() === __engine.selected.id })); seen.push(r); }
    check('Next visits all 16 parts in order, wraps, drawer and highlight match', seen.every((r, i) => r.ok && r.id === ids[i % 16])); await page.locator('#prev').click(); check('Previous steps back', await page.evaluate(() => __engine.selected.id) === ids[15]);
    check('no errors', !log.length, log.join(' | ')); await page.close();
  },
  async controls() {
    const { page, log } = await launch(); await mute(page); const st = (f) => page.evaluate(f);
    for (const [i, k] of ['all', 'rotating', 'topend', 'fuel', 'block'].entries()) { await page.keyboard.press(String(i + 1)); await idle(page); check(`key ${i + 1} filters ${k}`, await page.evaluate((k) => __engine.cutaway.filter === k && document.querySelector(`.pill[data-sub=${k}]`).getAttribute('aria-pressed') === 'true' && __engine.asm.parts.every((p) => (p.ghost === 1) === (k !== 'all' && p.subsystem !== k)), k)); }
    await page.locator('.pill[data-sub=fuel]').click(); check('pill click filters', await st(() => __engine.cutaway.filter === 'fuel')); await page.locator('.pill[data-sub=all]').click();
    for (const [k, id] of [['6', 'pistons'], ['7', 'crank'], ['8', 'injectors'], ['9', 'intake']]) { await page.keyboard.press(k); check(`key ${k} selects ${id}`, await st(() => __engine.selected?.id) === id); }
    await page.keyboard.press('Escape'); check('Escape clears selection', await st(() => __engine.selected === null));
    await page.keyboard.press('x'); await idle(page); check('X turns block and head to glass at 0%', await st(() => __engine.asm.byId.block.ghost === 1 && __engine.asm.byId.head.ghost === 1 && __engine.explosion.value === 0));
    await page.keyboard.press('x'); await idle(page); check('X again restores solid metal', await st(() => __engine.asm.parts.every((p) => p.ghost === 0 && Object.values(p.mats).every((m) => !m.transparent && m.depthWrite))));
    await page.keyboard.press('g'); await page.locator('[data-preset="50"]').click(); await idle(page); check('G shows guides; Half preset is 50%', await st(() => __engine.explosion.lines.visible && __engine.explosion.value === 0.5));
    await page.keyboard.press('c'); await page.waitForTimeout(400); check('C runs the cycle and stroke read-out', await st(() => __engine.phi > 0 && [...document.querySelectorAll('#strokes [data-stroke]')].map((e) => e.textContent).join() === 'Cylinder 1Power,Cylinder 2Exhaust,Cylinder 3Compression,Cylinder 4Intake')); await page.keyboard.press('c');
    // The user's drag must beat the focus animation
    await page.keyboard.press('7'); await page.waitForTimeout(150); const mid = await st(() => !!__engine.rig.goal); await page.mouse.move(420, 420); await page.mouse.down(); await page.mouse.move(480, 440, { steps: 4 }); const during = await st(() => __engine.rig.goal); await page.mouse.up(); await idle(page);
    check('dragging cancels camera focus and keeps the selection', mid && during === null && await st(() => __engine.selected?.id === 'crank')); 
    await page.mouse.click(30, 600); await idle(page); check('clicking empty space clears selection', await st(() => __engine.selected === null));
    await page.keyboard.press('r'); await idle(page); check('R returns to the home framing', await st(() => { const f = __engine.rig.frame(__engine.explosion.value); return __engine.controls.target.distanceTo(f.c) < 0.01 && Math.abs(__engine.camera.position.distanceTo(f.c) - f.d) < 0.02; }));
    await st(() => { __engine.last = performance.now() + 9000; __engine.setCycle(true); }); await page.waitForTimeout(200); await st(() => __engine.setCycle(false)); await idle(page); check('a clock jump cannot break the camera', await st(() => __engine.camera.position.toArray().every(Number.isFinite)));
    const n = await st(() => __engine.perf.frames); await page.waitForTimeout(1000); check('no frames rendered while idle', n > 100 && await st(() => __engine.perf.frames) === n, `${n} frames before, none after`); check('no errors', !log.length, log.join(' | ')); await page.close();
  },
  async mechanics() {
    const { page } = await launch(); await mute(page);
    const r = await page.evaluate(() => { // sampled every degree of the 720 degree cycle
      const e = __engine, E = { rodL: 1.5, headY: 2.47, c: 0.455 }, A = e.asm, C = A.dyn.cams, out = { crownMin: 9, valveMin: 9, lobeErr: 0, rodErr: 0 }, M = e.camera.matrix.clone();
      const at = (m, i) => { m.getMatrixAt(i, M); return [...M.elements]; };
      // Cam surface radius straight down, read from the actual lobe vertices
      const lobes = A.byId.cams.meshes.filter((m) => m.material === A.byId.cams.mats.lobe).map((m) => m.geometry.attributes.position.array);
      for (let phi = 0; phi < 720; phi++) {
        A.pose(phi, 0); const P = A.dyn.piston[0], V = A.dyn.valves;
        for (let c = 0; c < 4; c++) {
          const pin = at(P, c)[13], crown = pin + E.c; out.crownMin = Math.min(out.crownMin, E.headY - crown);
          for (const v of [V.intake, V.exhaust]) out.valveMin = Math.min(out.valveMin, at(v, c * 2)[13] - crown);
          const R = at(A.dyn.rods[0], c), sx = R[12] + R[4] * E.rodL, sy = R[13] + R[5] * E.rodL; out.rodErr = Math.max(out.rodErr, Math.abs(sx), Math.abs(sy - pin));
        }
        if (phi % 15 === 0) [0, 1].forEach((k) => { const p = lobes[k], a = C[k].spin.rotation.z, z0 = 1.5 - 0.17; let lo = [-9, 0], hi = [9, 0]; // interpolate the profile between the two nearest vertices
          for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i + 2] - z0) < 0.046) { const y = -(p[i] * Math.sin(a) + p[i + 1] * Math.cos(a)), x = p[i] * Math.cos(a) - p[i + 1] * Math.sin(a), t = Math.atan2(x, y), r = Math.hypot(x, y); if (t <= 0 && t > lo[0] - 1e-5) lo = [t, r]; if (t >= 0 && t < hi[0] + 1e-5) hi = [t, r]; }
          const down = hi[0] - lo[0] < 1e-6 ? lo[1] : lo[1] + (hi[1] - lo[1]) * -lo[0] / (hi[0] - lo[0]);
          const lift = (V.y0 - at(k ? V.exhaust : V.intake, 0)[13]) / 2; out.lobeErr = Math.max(out.lobeErr, Math.abs(down - 0.095 - lift)); });
      }
      A.pose(0, 0); return out;
    });
    check('piston crown always clears the head', r.crownMin > 0, `${(r.crownMin * 100).toFixed(1)} mm minimum`); check('valves always clear the piston', r.valveMin > 0, `${(r.valveMin * 100).toFixed(1)} mm minimum`);
    check('rods stay joined to pins and throws', r.rodErr < 1e-5); check('cam lobe geometry matches valve lift', r.lobeErr < 0.001, `${(r.lobeErr * 100).toFixed(2)} mm maximum error`); await page.close();
  },
  async failure() {
    const a = await launch({ prep: (p) => p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...r) { return /webgl/.test(t) ? null : g.call(this, t, ...r); }; }) }); check('no WebGL: clear diagnostic', (await a.page.locator('.diag h2').textContent()) === 'This page needs WebGL 2'); await a.page.close();
    const b = await launch({ prep: (p) => p.route('**/cdn.jsdelivr.net/**', (r) => r.abort()) }); check('CDN blocked: clear diagnostic', (await b.page.locator('.diag h2').textContent()) === 'The 3D library did not load'); await b.page.close();
    const { page } = await launch(); await page.evaluate(() => __engine.renderer.forceContextLoss()); await page.waitForSelector('.diag'); check('context lost: diagnostic shown', (await page.locator('.diag h2').textContent()) === 'The graphics context was lost');
    await page.evaluate(() => __engine.renderer.forceContextRestore()); await page.waitForFunction(() => document.querySelector('#cover').classList.contains('done')); const n = await page.evaluate(() => __engine.perf.frames); await page.keyboard.press('x'); await page.waitForFunction((n) => __engine.perf.frames > n + 1, n); check('context restored: rendering resumes', true); await page.close();
  },
  async responsive() {
    for (const [w, h] of [[1920, 1080], [1024, 768], [820, 1180], [390, 844], [844, 390]]) {
      const { page, log } = await launch({ w, h }); await mute(page); const probe = () => page.evaluate(() => { const vis = (s) => { const e = document.querySelector(s); return e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' ? e.getBoundingClientRect() : null; };
        const bad = [], R = {}; for (const s of ['#title', '#dock', '#drawer', '#openDrawer', '#strokes']) { const r = R[s] = vis(s); if (r && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1)) bad.push(`${s} off screen`); }
        const k = Object.entries(R).filter(([, r]) => r); k.forEach(([a, p], i) => k.slice(i + 1).forEach(([b, q]) => { if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) bad.push(`${a} overlaps ${b}`); })); if (document.documentElement.scrollWidth > innerWidth) bad.push('page scrolls sideways'); return bad; });
      await page.locator('#btnCycle').click(); await page.waitForTimeout(600); const c = await probe(); await page.locator('#openDrawer').click(); await page.locator('#next').click(); await page.waitForTimeout(700); const o = await probe(); check(`${w}×${h}: panels fit without overlap`, !c.length && !o.length && !log.length, [...c, ...o, ...log].join('; ')); await page.close();
    }
  },
};

const jobs = Object.entries(groups).filter(([n]) => only.includes(n));
for (const [name, fn] of jobs) { console.log(`\n${name}`); try { await fn(); } catch (e) { check(`${name} completed`, false, e.message.split('\n')[0]); } }
await close(); console.log(`\n${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
