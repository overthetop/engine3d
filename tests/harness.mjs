// Shared set-up for verify.mjs and bench.mjs: static server + Chromium.
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

export const page0 = fileURLToPath(new URL('../index.html', import.meta.url));
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }

export async function open({ args = ['--use-angle=swiftshader'] } = {}) {
  const server = http.createServer((q, r) => {
    if (q.url.split('?')[0] !== '/') { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(readFileSync(page0));
  });
  await new Promise((r) => server.listen(0, r));
  const browser = await pw.chromium.launch({ headless: !process.env.HEADED, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(process.env.HEADED ? [] : args)] });
  return { browser, url: `http://localhost:${server.address().port}/`, close: async () => { await browser.close(); server.close(); } };
}
