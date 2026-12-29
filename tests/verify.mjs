// End-to-end checks. Run: npm test
// Run some of them: npm test -- select            one group, every engine
//                   npm test -- select:vtwin      one group, one engine
import { open, page0 } from './harness.mjs';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

// What differs between the engines, stated independently of the app
const ENGINES = {
  diesel: { parts: 23, title: 'Inline-4 Turbo Diesel', heroes: ['pistons', 'crank', 'injectors', 'intake'], strokes: 'Cylinder 1Power,Cylinder 2Exhaust,Cylinder 3Compression,Cylinder 4Intake' },
  vtwin: { parts: 19, title: 'Air-Cooled V-Twin', heroes: ['cylinders', 'crank', 'ignition', 'gearbox'], strokes: 'FrontPower,RearIntake' },
};
const PER_ENGINE = ['select', 'controls', 'drift', 'responsive', 'load', 'failure', 'mechanics', 'language'], ALL = ['switch', ...PER_ENGINE.flatMap((g) => Object.keys(ENGINES).map((e) => `${g}:${e}`))];
const args = process.argv.slice(2), only = args.length ? ALL.filter((n) => args.some((a) => n === a || n.split(':')[0] === a)) : ALL; if (!only.length) { console.log(`Unknown group. Choose from: ${ALL.join(', ')}`); process.exit(1); }

// More than one group: run each in its own process, three at a time
if (only.length > 1) {
  const queue = [...only]; let bad = 0;
  const worker = async () => { while (queue.length) { const g = queue.shift(); await new Promise((res) => { const c = spawn(process.execPath, [fileURLToPath(import.meta.url), g]); let out = ''; c.stdout.on('data', (d) => out += d); c.stderr.on('data', (d) => out += d); c.on('close', (code) => { bad += code ? 1 : 0; console.log(out.trimEnd()); res(); }); }); } };
  await Promise.all([worker(), worker(), worker()]); console.log(bad ? `\n${bad} group(s) failed` : `\nAll ${only.length} groups passed`); process.exit(bad ? 1 : 0);
}
const [group, id = 'diesel'] = only[0].split(':'), G = ENGINES[id], N = G.parts;

const { browser, url, close } = await open();
let failed = 0, passed = 0;
const check = (name, ok, info = '') => { ok ? passed++ : failed++; console.log(`${ok ? '  ok  ' : ' FAIL '} ${name}${info !== '' ? `  (${info})` : ''}`); };

/** Keep a picture of the page whenever something failed. */
const snap = async (page) => { mkdirSync('test-results', { recursive: true }); await page.evaluate(() => { const r = window.__engine?.renderer; if (r?._draw) { r.render = r._draw; r.render(__engine.scene, __engine.camera); } }).catch(() => {}); await page.screenshot({ path: `test-results/${group}-${id}-${++shots}.png`, timeout: 15000 }).catch(() => {}); };
let shots = 0;

/** Opens the app and records every console error/warning and uncaught error. */
async function launch({ to = `${url}?dpr=1#${id}`, w = 1280, h = 760, prep } = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h } }), log = []; page.setDefaultTimeout(60000);
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall due to ReadPixels/.test(m.text())) log.push(m.text()); }); // that notice is about the test screenshots
  page.on('pageerror', (e) => log.push(String(e))); const before = failed, shut = page.close.bind(page); page.close = async () => { if (failed > before) await snap(page); await shut(); };
  await prep?.(page); await page.goto(to);
  await page.waitForFunction(() => document.querySelector('#cover.done, .diag'), null, { polling: 100 }); return { page, log };
}
/** Skip slow software rasterising while waiting; app logic still runs each frame. */
const mute = (page) => page.evaluate(() => { const r = __engine.renderer; r._draw ??= r.render; r.render = () => {}; __engine.dprLocked = true; });
const idle = (page) => page.waitForFunction(() => !__engine.raf && !__engine.dirty, null, { polling: 50 });
const draw = (page) => page.evaluate(() => { const r = __engine.renderer; r.render = r._draw; r.render(__engine.scene, __engine.camera); r.render = () => {}; });
const seats = (page) => page.evaluate(() => __engine.asm.parts.filter((p) => { const g = p.group, u = g.userData; return !(g.position.equals(u.assembledPos) && g.quaternion.equals(u.assembledQuat) && (p.banks ?? []).every((b) => b.position.x === 0)); }).map((p) => p.id));

/** Panels that leave the screen or cover each other. */
const panels = (page) => page.evaluate(() => { const vis = (s) => { const e = document.querySelector(s); return e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' ? e.getBoundingClientRect() : null; };
        const bad = [], R = {}; for (const s of ['#title', '#engines', '#dock', '#drawer', '#openDrawer', '#strokes']) { const r = R[s] = vis(s); if (r && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1)) bad.push(`${s} off screen`); }
        const k = Object.entries(R).filter(([, r]) => r); k.forEach(([a, p], i) => k.slice(i + 1).forEach(([b, q]) => { if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) bad.push(`${a} overlaps ${b}`); })); if (document.documentElement.scrollWidth > innerWidth) bad.push('page scrolls sideways'); return bad; });
/** Text wider than its box, or the language menu touching a neighbor. */
const clipped = (page) => page.evaluate(() => {
  const bad = [], seen = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', name = (e) => `${e.id || e.className || e.tagName}: ${e.textContent.trim().slice(0, 24)}`;
  for (const e of document.querySelectorAll('h1, h2, h3, #tagline, #specs, #specs dt, #specs dd, .pill, #parts, #parts button, #engines button, #engines b, #engines small, #openDrawer, .brand, #dock .in, .group.main, .group.tools, #dock label, .presets, .presets button, .tool, #strokes b, #strokes span, #body, #drawer .top, .tags, .tags span, .readout, .readout dd, footer, #count')) if (seen(e) && e.scrollWidth > e.clientWidth + 1 && e.clientWidth) bad.push(`${name(e)} is cut off`);
  for (const [box, items] of [['#dock .in', '#dock button, #dock label, #dock input, #dock output'], ['#engines', '#engines span'], ['footer', 'footer *'], ['#strokes', '#strokes b, #strokes span'], ['#title', '#title h1, #title dd, #title .iconbtn']]) {
    const r = document.querySelector(box).getBoundingClientRect(); for (const e of document.querySelectorAll(items)) { if (!seen(e)) continue; const range = document.createRange(); range.selectNodeContents(e); for (const q of [e.getBoundingClientRect(), range.getBoundingClientRect()]) if (q.width && (q.left < r.left - 1 || q.right > r.right + 1)) bad.push(`${name(e)} sticks out of ${box}`); } }
  const cells = [...document.querySelectorAll('#strokes div')].filter(seen).map((d) => [d.getBoundingClientRect(), ...[...d.children].map((c) => { const g = document.createRange(); g.selectNodeContents(c); return g.getBoundingClientRect(); })]); if (cells.some(([d, ...t]) => t.some((q) => q.left < d.left - 1 || q.right > d.right + 1))) bad.push('stroke names run into each other');
  const m = document.querySelector('.lang').getBoundingClientRect(); if (m.left < 0 || m.right > innerWidth || !m.width) bad.push('language menu off screen');
  for (const e of document.querySelectorAll('#engineName, #collapseTitle, #engines, #openDrawer, #help, .pill, .brand, #drawer')) { if (!seen(e)) continue; const q = e.getBoundingClientRect(); if (q.left < m.right - 1 && m.left < q.right - 1 && q.top < m.bottom - 1 && m.top < q.bottom - 1) bad.push(`language menu covers ${name(e)}`); }
  return [...new Set(bad)];
});

const LANGUAGES = { en: ['en', 'ltr'], bg: ['bg', 'ltr'], ja: ['ja', 'ltr'], zh: ['zh-Hans', 'ltr'], ar: ['ar', 'rtl'], de: ['de', 'ltr'] };

const groups = {
  async load() {
    const { page, log } = await launch(); await page.waitForTimeout(300);
    check('http: starts with no console or shader errors', !log.length, log.join(' | '));
    const s = await page.evaluate(() => ({ n: __engine.asm.parts.length, programs: __engine.renderer.info.programs.every((p) => !p.diagnostics),
      meta: __engine.asm.parts.every((p) => { const u = p.group.userData; return p.group.name && u.assembledPos && u.assembledQuat && u.explodeVector && u.explodeDistance !== undefined && u.subsystem; }) }));
    check(`${N} named parts with full explode metadata`, s.n === N && s.meta); check('the link opens the right engine', await page.evaluate(() => document.querySelector('#engineName').textContent) === G.title); check('all shader programs valid', s.programs); const cost = (moving) => page.evaluate((moving) => { const e = __engine; e.shadowDirty = moving; e.dirty = true; e.last = 0; e.tick(performance.now()); const { calls, triangles } = e.renderer.info.render; return { calls, triangles }; }, moving);
    const still = await cost(false), moving = await cost(true); check('draw budget with parts at rest: 160 calls, 450k triangles', still.calls <= 160 && still.triangles <= 450000, `${still.calls} calls, ${still.triangles} triangles`); check('draw budget with shadows updating: 260 calls', moving.calls <= 260, `${moving.calls} calls, ${moving.triangles} triangles`);
    const f = await launch({ to: pathToFileURL(page0).href }); check('file://: starts with no errors', !f.log.length && await f.page.evaluate(() => !!window.__engine), f.log.join(' | '));
    await page.close(); await f.page.close();
  },
  async drift() {
    const { page, log } = await launch(); await mute(page); const s = page.locator('#explode');
    for (const v of [100, 0, 100, 0]) { await s.fill(String(v)); await idle(page); if (v) { const off = await seats(page); check('100%: every part except the fixed anchor has moved', off.length === N - 1, `${off.length} moved`); } else check('0%: exact assembled position and rotation', !(await seats(page)).length, (await seats(page)).join()); }
    await page.locator('#btnCycle').click(); for (const v of [100, 35, 80, 0]) { await s.fill(String(v)); if (v) await page.waitForTimeout(250); }
    await page.waitForFunction(() => __engine.explosion.value === __engine.explosion.target); // a slow machine needs more than a fixed wait
    check('0% while the cycle runs, after mid-travel reversals', !(await seats(page)).length); await page.locator('#btnCycle').click();
    await page.keyboard.press('Space'); await page.waitForFunction(() => __engine.explosion.value > 0.6); const g = await seats(page); await page.keyboard.press('Space'); const v = await page.evaluate(() => __engine.explosion.target);
    check('auto explode plays, and Space pauses it in place', g.length === N - 1 && v > 0.5, `paused at ${Math.round(v * 100)}%`); await page.locator('[data-preset="0"]').click(); await idle(page); check('0% after auto explode', !(await seats(page)).length);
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
    for (let i = 0; i < N + 1; i++) { await page.locator('#next').click(); await idle(page); const r = await page.evaluate(() => ({ id: __engine.selected.id, ok: document.querySelector('#partName').textContent === __engine.selected.name && __engine.asm.parts.filter((p) => p.fx.uHi.value > 0.45).map((p) => p.id).join() === __engine.selected.id })); seen.push(r); }
    check(`Next visits all ${N} parts in order, wraps, drawer and highlight match`, seen.every((r, i) => r.ok && r.id === ids[i % N])); await page.locator('#prev').click(); check('Previous steps back', await page.evaluate(() => __engine.selected.id) === ids[N - 1]);
    check('no errors', !log.length, log.join(' | ')); await page.close();
  },
  async controls() {
    const { page, log } = await launch(); await mute(page); const st = (f) => page.evaluate(f);
    for (const [i, k] of ['all', 'rotating', 'topend', 'fuel', 'block'].entries()) { await page.keyboard.press(String(i + 1)); await idle(page); check(`key ${i + 1} filters ${k}`, await page.evaluate((k) => __engine.cutaway.filter === k && document.querySelector(`.pill[data-sub=${k}]`).getAttribute('aria-pressed') === 'true' && __engine.asm.parts.every((p) => (p.ghost === 1) === (k !== 'all' && p.subsystem !== k)), k)); }
    await page.locator('.pill[data-sub=fuel]').click(); check('pill click filters', await st(() => __engine.cutaway.filter === 'fuel')); await page.locator('.pill[data-sub=all]').click();
    for (const [k, id] of G.heroes.map((h, i) => [String(i + 6), h])) { await page.keyboard.press(k); check(`key ${k} selects ${id}`, await st(() => __engine.selected?.id) === id); }
    await page.keyboard.press('Escape'); check('Escape clears selection', await st(() => __engine.selected === null));
    await page.keyboard.press('x'); await idle(page); check('X turns the housings to glass at 0%', await st(() => { const s = __engine.asm.parts.filter((p) => p.shell); return s.length > 2 && s.every((p) => p.ghost === 1) && __engine.explosion.value === 0; }));
    await page.keyboard.press('x'); await idle(page); check('X again restores solid metal', await st(() => __engine.asm.parts.every((p) => p.ghost === 0 && Object.values(p.mats).every((m) => !m.transparent && m.depthWrite))));
    await page.keyboard.press('g'); await page.locator('[data-preset="50"]').click(); await idle(page); check('G shows guides; Half preset is 50%', await st(() => __engine.explosion.lines.visible && __engine.explosion.value === 0.5));
    await page.keyboard.press('c'); await page.waitForTimeout(400); const read = await st(() => { const e = __engine, phi = e.phi; e.setCycle(false); e.setCycle(true); e.ui.strokes(60); return { phi, text: [...document.querySelectorAll('#strokes [data-stroke]')].map((e) => e.textContent).join() }; }); check('C runs the cycle and stroke read-out', read.phi > 0 && read.text === G.strokes, read.text); await page.keyboard.press('c');
    // The user's drag must beat the focus animation
    await page.keyboard.press('7'); await page.waitForTimeout(150); const mid = await st(() => !!__engine.rig.goal); await page.mouse.move(420, 420); await page.mouse.down(); await page.mouse.move(480, 440, { steps: 4 }); const during = await st(() => __engine.rig.goal); await page.mouse.up(); await idle(page);
    check('dragging cancels camera focus and keeps the selection', mid && during === null && await st(() => __engine.selected?.id === 'crank')); 
    const gap = await st(() => { const e = __engine; for (let y = 90; y < innerHeight - 120; y += 20) for (let x = 330; x < innerWidth - 20; x += 20) { if (document.elementFromPoint(x, y) !== e.canvas) continue; e.ptr.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); if (!e.pick()) return [x, y]; } }); await page.mouse.click(...gap); await idle(page); check('clicking empty space clears selection', await st(() => __engine.selected === null));
    await page.keyboard.press('r'); await idle(page); check('R returns to the home framing', await st(() => { const f = __engine.rig.frame(__engine.explosion.value); return __engine.controls.target.distanceTo(f.c) < 0.01 && Math.abs(__engine.camera.position.distanceTo(f.c) - f.d) < 0.02; }));
    await st(() => { __engine.last = performance.now() + 9000; __engine.setCycle(true); }); await page.waitForTimeout(200); await st(() => __engine.setCycle(false)); await idle(page); check('a clock jump cannot break the camera', await st(() => __engine.camera.position.toArray().every(Number.isFinite)));
    const n = await st(() => __engine.perf.frames); await page.waitForTimeout(1000); check('no frames rendered while idle', n > 100 && await st(() => __engine.perf.frames) === n, `${n} frames before, none after`); check('no errors', !log.length, log.join(' | ')); await page.close();
  },
  async mechanics() { return id === 'vtwin' ? groups.vtwinMechanics() : groups.dieselMechanics(); },
  async dieselMechanics() {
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
  async vtwinMechanics() {
    const { page } = await launch(); await mute(page);
    const r = await page.evaluate(() => { // sampled every degree of the 720 degree cycle, measured in each cylinder's own frame
      const e = __engine, A = e.asm, D = A.dyn, M = e.camera.matrix.clone(), V = e.camera.position.clone(), out = { crown: 9, valve: 9, skirt: 9, rod: 0, lobe: 0, push: 0, tdc: [] }, inv = [0, 1].map((c) => A.bore(c).invert()), len = {};
      const local = (m, i, c) => { m.getMatrixAt(i, M); return M.premultiply(inv[c]).elements; }, prev = [[], []];
      const lobe = A.byId.cams.meshes.find((m) => m.material === A.byId.cams.mats.lobe).geometry.attributes.position.array;
      for (let phi = 0; phi < 720; phi++) {
        A.pose(phi, 0); const a = -phi * Math.PI / 180;
        for (let c = 0; c < 2; c++) {
          const pin = local(D.piston[0], c, c)[13]; out.crown = Math.min(out.crown, 2.62 - pin - 0.4); out.skirt = Math.min(out.skirt, pin - 0.39 - 0.86); prev[c].push(pin);
          const rod = D.rods[c]; V.set(-Math.sin(a) * 0.44, Math.cos(a) * 0.44, 0); out.rod = Math.max(out.rod, V.distanceTo(rod.position)); V.set(0, 1.75, 0).applyQuaternion(rod.quaternion).add(rod.position).applyMatrix4(inv[c]); out.rod = Math.max(out.rod, Math.abs(V.x), Math.abs(V.y - pin));
          for (const ex of [0, 1]) {
            const i = c * 2 + ex, y = local(ex ? D.valves.exhaust : D.valves.intake, c, c)[13], lift = (2.74 - y) / 0.11 * 0.077; out.valve = Math.min(out.valve, y - pin - 0.4);
            D.push.rod.getMatrixAt(i, M); const L = Math.hypot(M.elements[4], M.elements[5], M.elements[6]), q = len[i] ??= [L, L]; q[0] = Math.min(q[0], L); q[1] = Math.max(q[1], L);
            if (phi % 10 === 0) { // lobe radius under the lifter, read from the real lobe vertices
              D.push.lifter.getMatrixAt(i, M); const el = M.elements, dx = el[12], dy = el[13] - 0.62, r = Math.hypot(dx, dy), t0 = Math.atan2(dy, dx) - D.cam.rotation.z; let lo = [-9, 0], hi = [9, 0];
              for (let k = 0; k < lobe.length; k += 3) if (Math.abs(lobe[k + 2] - el[14]) < 0.037) { let t = Math.atan2(lobe[k + 1], lobe[k]) - t0; t = Math.atan2(Math.sin(t), Math.cos(t)); const R = Math.hypot(lobe[k], lobe[k + 1]); if (t <= 0 && t > lo[0] - 1e-5) lo = [t, R]; if (t >= 0 && t < hi[0] + 1e-5) hi = [t, R]; }
              const R = hi[0] - lo[0] < 1e-6 ? lo[1] : lo[1] + (hi[1] - lo[1]) * -lo[0] / (hi[0] - lo[0]); out.lobe = Math.max(out.lobe, Math.abs(R - r), Math.abs(r - 0.13 - lift)); }
          }
        }
      }
      out.push = Math.max(...Object.values(len).map(([a, b]) => b - a)); out.tdc = prev.map((p) => p.map((y, i) => [y, i]).filter(([y, i]) => y >= p[(i + 719) % 720] && y > p[(i + 1) % 720] && y > 2).map(([, i]) => i)); A.pose(0, 0); return out;
    });
    const mm = (v) => `${(v * 100).toFixed(2)} mm`; check('piston crown always clears the head', r.crown > 0, mm(r.crown)); check('valves always clear the piston', r.valve > 0, mm(r.valve)); check('piston skirt always clears the flywheels', r.skirt > 0, mm(r.skirt));
    check('both rods stay joined to the shared crankpin and their pistons', r.rod < 1e-5); check('lifters follow the real cam lobes and match valve lift', r.lobe < 0.002, `${mm(r.lobe)} maximum error`); check('pushrods keep their length', r.push < 0.005, `${mm(r.push)} change`);
    check('top dead centers are 308° apart, for the 52° V', JSON.stringify(r.tdc) === '[[26,386],[334,694]]', JSON.stringify(r.tdc)); await page.close();
  },
  async switch() {
    const { page, log } = await launch({ to: `${url}?dpr=1` }); await mute(page); const now = () => page.evaluate(() => ({ id: __engine.asm.engine.id, title: document.querySelector('#engineName').textContent, hash: location.hash, theme: document.body.dataset.engine, on: document.querySelector('#engines [aria-pressed=true]').dataset.engine, list: document.querySelectorAll('#parts button').length, roots: __engine.scene.children.filter((o) => o === __engine.built.diesel?.root || o === __engine.built.vtwin?.root).length, clean: __engine.selected === null && __engine.explosion.value === 0 && __engine.explosion.target === 0 && !__engine.explosion.playing && __engine.cutaway.filter === 'all' && __engine.asm.parts.every((p) => p.ghost === 0) }));
    const at = async (e) => { await page.waitForFunction((e) => __engine.asm.engine.id === e && !__engine.swapping, e, { polling: 50 }); await idle(page); const s = await now(); return s.id === e && s.title === ENGINES[e].title && s.hash === `#${e}` && s.theme === e && s.on === e && s.list === ENGINES[e].parts && s.roots === 1 && s.clean ? '' : JSON.stringify(s); };
    check('opens on the diesel by default', (await now()).id === 'diesel'); let mem;
    for (let i = 0; i < 4; i++) { const to = i % 2 ? 'diesel' : 'vtwin'; await page.locator('[data-preset="100"]').click(); await page.keyboard.press('7'); if (i > 1) await page.keyboard.press('4'); await page.locator(`#engines [data-engine=${to}]`).click(); const bad = await at(to); check(`switch ${i + 1}: ${to} is assembled, unselected and unfiltered`, !bad, bad); if (i === 1) mem = await page.evaluate(() => __engine.asm.parts.length + Object.keys(__engine.built).length * 100); }
    check('engines are built once and reused', await page.evaluate(() => __engine.asm.parts.length + Object.keys(__engine.built).length * 100) === mem); await page.keyboard.press('e'); check('key E switches engine', !(await at('vtwin')));
    await page.evaluate(() => { for (const e of ['diesel', 'vtwin', 'diesel', 'vtwin', 'diesel']) __engine.setEngine(e); }); const quick = await at('diesel'); check('rapid clicks settle on the last choice', !quick, quick); await page.evaluate(() => { location.hash = 'vtwin'; }); const link = await at('vtwin'); check('changing the link switches engine', !link, link);
    await page.locator('#btnCycle').click(); await page.keyboard.press('e'); await page.waitForFunction(() => __engine.asm.engine.id === 'diesel' && !__engine.swapping); await page.waitForTimeout(200); check('the running cycle carries over', await page.evaluate(() => __engine.cycling && __engine.phi > 0 && document.querySelectorAll('#strokes [data-stroke]').length === 4)); await page.locator('#btnCycle').click(); await idle(page);
    // Parts list and shortcuts window
    await page.setViewportSize({ width: 1500, height: 900 }); await idle(page); const row = page.locator('#parts button[data-part=flywheel]'); await row.hover(); check('hovering a name marks the part in 3D', await page.evaluate(() => __engine.hovered?.id === 'flywheel')); await row.click(); await idle(page); check('clicking a name selects the part and marks the row', await page.evaluate(() => __engine.selected?.id === 'flywheel' && document.querySelector('#parts [aria-current]').dataset.part === 'flywheel' && document.querySelector('#partName').textContent === __engine.selected.name));
    await page.keyboard.press('3'); await idle(page); check('the list follows the filter', await page.evaluate(() => [...document.querySelectorAll('#parts button')].every((b) => __engine.asm.byId[b.dataset.part].subsystem === 'topend')));
    if (await page.locator('#closeDrawer').isVisible()) await page.locator('#closeDrawer').click(); await page.keyboard.press('?'); const open = await page.evaluate(() => document.querySelector('#helpBox').open); await page.keyboard.press('Escape'); check('? opens the shortcuts window and Escape closes it', open && await page.evaluate(() => !document.querySelector('#helpBox').open));
    check('no errors', !log.length, log.join(' | ')); await page.close(); const b = await launch({ to: `${url}?dpr=1#nonsense` }); check('an unknown link falls back to the diesel', await b.page.evaluate(() => __engine.asm.engine.id) === 'diesel' && !b.log.length); await b.page.close();
  },
  async failure() {
    const a = await launch({ prep: (p) => p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...r) { return /webgl/.test(t) ? null : g.call(this, t, ...r); }; }) }); check('no WebGL: clear diagnostic', (await a.page.locator('.diag h2').textContent()) === 'This page needs WebGL 2'); await a.page.close();
    const b = await launch({ prep: (p) => p.route('**/cdn.jsdelivr.net/**', (r) => r.abort()) }); check('CDN blocked: clear diagnostic', (await b.page.locator('.diag h2').textContent()) === 'The 3D library did not load'); await b.page.close();
    const { page } = await launch(); await page.evaluate(() => __engine.renderer.forceContextLoss()); await page.waitForSelector('.diag'); check('context lost: diagnostic shown', (await page.locator('.diag h2').textContent()) === 'The graphics context was lost');
    await page.evaluate(() => __engine.renderer.forceContextRestore()); await page.waitForFunction(() => document.querySelector('#cover').classList.contains('done')); const n = await page.evaluate(() => __engine.perf.frames); await page.keyboard.press('x'); await page.waitForFunction((n) => __engine.perf.frames > n + 1, n); check('context restored: rendering resumes', true); await page.close();
  },
  async language() {
    const { page, log } = await launch({ to: `${url}?dpr=1&ao=0#${id}`, w: 1500, h: 900 }); await mute(page);
    check('all six languages are offered, English first', JSON.stringify(await page.evaluate(() => [...document.querySelector('#lang').options].map((o) => o.value))) === JSON.stringify(Object.keys(LANGUAGES)));
    // The text itself
    const text = await page.evaluate((id) => {
      const bad = [], read = (l) => JSON.parse(document.querySelector(`script[data-lang=${l}]`).textContent), en = read('en').ui, script = { bg: /[а-яА-Я]/, ja: /[ぁ-んァ-ヶ一-龠]/, zh: /[一-龠]/, ar: /[ء-ي]/ };
      const leaves = (v, k = '') => v && typeof v === 'object' ? Object.entries(v).flatMap(([n, x]) => leaves(x, `${k}.${n}`)) : [[k, v]];
      // Decimal and thousands marks differ by language, and small numbers are often written as words, so compare the digits of 10 and up
      const figures = (t) => (String(t).replace(/(?<=\d)[.,\s\u00a0](?=\d)/g, '').match(/\d+/g) ?? []), shared = /^(\.colon|\.gap|\.keyEsc|\.benchCols\.[1-4]|\.name|\.tabNote)$/;
      const compare = (l, where, source, target) => { const A = leaves(source), B = new Map(leaves(target)); if (A.length !== B.size) bad.push(`${l} ${where}: ${B.size} texts instead of ${A.length}`);
        for (const [k, a] of A) { const b = B.get(k); if (typeof b !== 'string' || (!b.trim() && a.trim() && k !== '.gap')) { bad.push(`${l} ${where}${k} is missing`); continue; }
          if (JSON.stringify((a.match(/\{\w+\}/g) ?? []).sort()) !== JSON.stringify((b.match(/\{\w+\}/g) ?? []).sort())) bad.push(`${l} ${where}${k}: placeholders differ`);
          const have = figures(b); for (const f of figures(a)) if (f >= 10 && !have.includes(f)) bad.push(`${l} ${where}${k}: figure ${f} is gone`);
          if (/[a-z]{4}/i.test(a) && !shared.test(k) && (l === 'de' ? a === b && a.includes(' ') : !script[l].test(b) && /[a-z]{3}/.test(b))) bad.push(`${l} ${where}${k} is not translated: ${b}`); } };
      const pick = (g, subs) => ({ tab: g.tab, tabNote: g.tabNote, name: g.name, tagline: g.tagline, specs: g.specs, subsystems: subs, noteTitle: g.noteTitle, ...(g.cylinderNames ? { cylinderNames: g.cylinderNames } : {}), primer: g.primer });
      const E = __engine.asm.engine, cat = Object.fromEntries(E.catalog.map((p) => [p.id, [p.name, p.material, p.what, p.purpose, p.note, p.wear]]));
      for (const l of Object.keys(script).concat('de')) { const d = read(l), g = d.engines[id]; compare(l, 'ui', en, d.ui); compare(l, id, pick(E, Object.values(E.subsystems)), pick(g, g.subsystems)); compare(l, `${id} parts`, cat, g.parts); if (Object.keys(g.parts).join() !== Object.keys(cat).join()) bad.push(`${l}: parts are in a different order`); }
      return bad;
    }, id); check('every text exists in every language, with the same figures', !text.length, text.slice(0, 12).join('; '));
    // Switching live
    await page.keyboard.press('7'); await page.keyboard.press('2'); await page.locator('[data-preset="50"]').click(); await idle(page); const state = () => page.evaluate(() => JSON.stringify([__engine.selected?.id, __engine.cutaway.filter, __engine.explosion.value, document.querySelector('.pill[aria-pressed=true]').dataset.sub, document.querySelector('#parts [aria-current]')?.dataset.part, Object.keys(__engine.built).length, __engine.renderer.info.memory.geometries])), was = await state();
    for (const [l, [tag, dir]] of Object.entries(LANGUAGES).reverse()) {
      await page.locator('#lang').selectOption(l); await idle(page);
      const r = await page.evaluate(() => { const e = __engine, T = e.i18n.part(e.asm.engine.id, e.selected.id), q = (s) => document.querySelector(s).textContent, F = document.querySelector('#drawer').getBoundingClientRect(), C = document.querySelector('#title').getBoundingClientRect(); return { tag: document.documentElement.lang, dir: document.documentElement.dir, name: q('#partName') === T.name && q('#parts [aria-current]') === T.name && q('#leader text').replace(/[\u2066-\u2069]/g, '') === T.name && q('#body').includes(T.what) && document.title.startsWith(q('#engineName')), sides: F.left < C.left, blank: [...document.querySelectorAll('[data-text],[data-label],[data-tip]')].filter((n) => (n.dataset.text && !n.textContent) || (n.dataset.label && !n.getAttribute('aria-label')) || (n.dataset.tip && !n.title)).length }; });
      const now = await state(); check(`${l}: switches live and keeps the selection, filter and explode state`, r.tag === tag && r.dir === dir && r.name && !r.blank && r.sides === (dir === 'rtl') && now === was, now === was ? JSON.stringify(r) : `${was} → ${now}`);
    }
    // Every size, with the longest texts
    await page.evaluate(() => { __engine.select(null); __engine.setFilter('all'); __engine.setExplode(0); }); await page.locator('#btnCycle').click(); const faults = {};
    for (const [w, h] of [[1920, 1080], [1280, 760], [1024, 768], [820, 1180], [390, 844], [360, 740], [844, 390]]) {
      await page.setViewportSize({ width: w, height: h });
      for (const l of Object.keys(LANGUAGES)) {
        const note = (what, list) => { if (list.length) (faults[l] ??= []).push(`${w}×${h} ${what}: ${list.join(', ')}`); };
        await page.evaluate((l) => { __engine.select(null); __engine.ui.setOpen(false); __engine.setLanguage(l); document.getAnimations().forEach((a) => a.finish()); }, l); await page.waitForTimeout(60); note('closed', [...await panels(page), ...await clipped(page)]);
        await page.evaluate(() => { __engine.ui.setOpen(true); document.getAnimations().forEach((a) => a.finish()); }); await page.waitForTimeout(60); note('primer', [...await panels(page), ...await clipped(page)]);
        note('parts', await page.evaluate(() => __engine.asm.parts.filter((p) => { __engine.ui.render(p); return ['#partName', '#tags', '#body', '#drawer .top', '#body .readout', '#drawer footer'].some((s) => { const e = document.querySelector(s); return e.scrollWidth > e.clientWidth + 1; }) || document.querySelector('#body').clientHeight < 60; }).map((p) => p.id)));
      }
    }
    for (const l of Object.keys(LANGUAGES)) check(`${l}: nothing overlaps, sticks out or is cut off at any size`, !faults[l], (faults[l] ?? []).slice(0, 8).join('; '));
    // Right to left
    await page.setViewportSize({ width: 1500, height: 900 }); await page.locator('#btnCycle').click(); await page.evaluate(() => { __engine.setLanguage('ar'); __engine.select(null); __engine.ui.setOpen(true); }); await idle(page); await page.locator('#stage canvas').focus();
    const at = () => page.evaluate(() => __engine.asm.parts.indexOf(__engine.selected)); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); const two = await at(); await page.keyboard.press('ArrowRight'); check('Arabic: the left arrow key goes forward, like the mirrored buttons', two === 1 && await at() === 0); await idle(page);
    const free = await page.evaluate(() => { const { l, r } = __engine.rig.inset, D = document.querySelector('#drawer').getBoundingClientRect(), C = document.querySelector('#title').getBoundingClientRect(); return l >= D.right - 1 && innerWidth - r <= C.left + 1; }); check('Arabic: the engine is framed between the mirrored panels', free);
    const slid = await page.locator('#explode').boundingBox(); await page.mouse.click(slid.x + slid.width * 0.1, slid.y + slid.height / 2); check('Arabic: the slider fills from the right', await page.evaluate(() => __engine.explosion.target) > 0.8);
    await page.reload(); await page.waitForSelector('#cover.done'); check('the choice is remembered', await page.evaluate(() => document.documentElement.lang === 'ar' && document.querySelector('#lang').value === 'ar')); check('no errors', !log.length, log.join(' | ')); await page.close();
    // How the first language is chosen, and the error screens
    const start = async (locale, query = '') => { const c = await browser.newContext({ locale, viewport: { width: 1280, height: 760 } }), p = await c.newPage(); await p.route('**/cdn.jsdelivr.net/**', (r) => r.abort()); await p.goto(`${url}${query}#${id}`); await p.waitForSelector('.diag'); const r = await p.evaluate(() => [document.documentElement.lang, document.querySelector('.diag h2').textContent === JSON.parse(document.querySelector(`script[data-lang=${document.documentElement.lang.split('-')[0]}]`).textContent).ui.libTitle, document.querySelectorAll('.diag li').length].join()); await c.close(); return r; };
    const got = await Promise.all([start('de-AT'), start('zh-TW'), start('fr-FR'), start('fr-FR', '?lang=bg'), start('ja-JP', '?lang=xx')]); check('starts in the browser language, ?lang= wins, anything else is English; error screens follow', got.join(' ') === 'de,true,2 zh-Hans,true,2 en,true,2 bg,true,2 ja,true,2', got.join(' '));
  },
  async responsive() {
    for (const [w, h] of [[1920, 1080], [1024, 768], [820, 1180], [390, 844], [844, 390]]) {
      const { page, log } = await launch({ w, h }); await mute(page); const probe = () => panels(page);
      await page.locator('#btnCycle').click(); await page.waitForTimeout(600); const c = await probe(); await page.locator('#openDrawer').click(); await page.locator('#next').click(); await page.waitForTimeout(700); const o = await probe(); check(`${w}×${h}: panels fit without overlap`, !c.length && !o.length && !log.length, [...c, ...o, ...log].join('; ')); await page.close();
    }
  },
};

console.log(`\n${only[0]}`); try { await groups[group](); } catch (e) { check(`${only[0]} completed`, false, e.message.split('\n')[0]); for (const c of browser.contexts()) for (const p of c.pages()) await snap(p); }
await close(); console.log(`${passed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
