/*
 * Adds up what the unit tests and the browser tests cover, and fails below the minimum.
 * Run both first: npm run test:unit && npm run test:e2e && npm run coverage
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve } from 'node:path';
import { mergeProcessCovs } from '@bcoe/v8-coverage';
import { convert, type Options } from 'ast-v8-to-istanbul';
import { parseAst } from 'vite';

/** Percent of statements, functions, branches and lines. Raise it, never lower it. */
const MINIMUM = 90;
const UNIT = 'coverage/unit/coverage-final.json';
const BROWSER = 'coverage/e2e';
const PAGE = 'dist-test';

interface Position {
  line: number;
  column: number | null;
}
interface Range {
  start: Position;
  end: Position;
}
/** Istanbul's format: what there is in a file, and how often each item ran. */
interface FileCoverage {
  path: string;
  statementMap: Record<string, Range>;
  fnMap: Record<string, { decl: Range }>;
  branchMap: Record<string, { type: string; loc: Range; locations: Range[] }>;
  s: Record<string, number>;
  f: Record<string, number>;
  b: Record<string, number[]>;
}
type Coverage = Record<string, FileCoverage>;
type Totals = Record<'statements' | 'functions' | 'branches' | 'lines', [covered: number, all: number]>;

const readJson = <T>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T;
const place = ({ start }: Range) => `${start.line}:${start.column}`;

/** What ran in the browser, in terms of the source files. */
async function browserCoverage(): Promise<FileCoverage[]> {
  const folders = readdirSync(BROWSER).map((file) => join(BROWSER, file));
  const { result } = mergeProcessCovs(folders.map((file) => readJson(file)));
  const scripts = await Promise.all(
    result.map(async (coverage) => {
      const file = join(PAGE, coverage.url);
      const code = readFileSync(file, 'utf8');
      const sourceMap = readJson<NonNullable<Options['sourceMap']>>(`${file}.map`);
      if (!sourceMap.sources.some((source) => source?.includes('/src/'))) return [];
      const ast = parseAst(code) as unknown as Options['ast'];
      const url = `file://${resolve(file)}`;
      const found = (await convert({ code, sourceMap, ast, coverage: { ...coverage, url } })) as Coverage;
      return Object.values(found);
    }),
  );
  return scripts.flat();
}

/** Mark everything in "file" that also ran in the browser. Items are matched by where they start. */
function addBrowser(file: FileCoverage, browser: FileCoverage): void {
  const statements = new Set(
    Object.keys(browser.s).flatMap((id) => (browser.s[id] ? [place(browser.statementMap[id])] : [])),
  );
  const functions = new Set(
    Object.keys(browser.f).flatMap((id) => (browser.f[id] ? [place(browser.fnMap[id].decl)] : [])),
  );
  const branches = new Map(
    Object.entries(browser.branchMap).map(([id, { type, loc }]) => [`${type} ${place(loc)}`, browser.b[id]]),
  );
  for (const [id, range] of Object.entries(file.statementMap)) if (statements.has(place(range))) file.s[id]++;
  for (const [id, { decl }] of Object.entries(file.fnMap)) if (functions.has(place(decl))) file.f[id]++;
  for (const [id, { type, loc }] of Object.entries(file.branchMap)) {
    const counts = branches.get(`${type} ${place(loc)}`);
    file.b[id] = file.b[id].map((count, i) => count + (counts?.[i] ?? 0));
  }
}

/** Every line that a statement starts on, and how often it ran. */
function lines(file: FileCoverage): Map<number, number> {
  const counts = new Map<number, number>();
  for (const [id, { start }] of Object.entries(file.statementMap)) {
    counts.set(start.line, Math.max(counts.get(start.line) ?? 0, file.s[id]));
  }
  return counts;
}

function totalsOf(files: readonly FileCoverage[]): Totals {
  const count = (pick: (file: FileCoverage) => number[]): [number, number] => {
    const counts = files.flatMap(pick);
    return [counts.filter((n) => n > 0).length, counts.length];
  };
  return {
    statements: count((file) => Object.values(file.s)),
    functions: count((file) => Object.values(file.f)),
    branches: count((file) => Object.values(file.b).flat()),
    lines: count((file) => [...lines(file).values()]),
  };
}

const share = ([covered, all]: [number, number]) => (all ? (100 * covered) / all : 100);

/** Files with lines that never ran, the worst first. */
function showGaps(files: readonly FileCoverage[]): void {
  const gaps = files.map((file) => {
    const open = [...lines(file)].flatMap(([line, count]) => (count ? [] : [line]));
    return { path: file.path, open, branches: share(totalsOf([file]).branches) };
  });
  for (const { path, open, branches } of gaps.toSorted((a, b) => b.open.length - a.open.length)) {
    if (!open.length && branches >= MINIMUM) continue;
    console.log(`${path}: ${branches.toFixed(0)}% of branches; lines ${open.join(', ') || '–'}`);
  }
}

for (const needed of [UNIT, BROWSER, PAGE]) {
  if (!existsSync(needed)) throw new Error(`${needed} is missing. Run "npm test", which makes it.`);
}
const unit = readJson<Coverage>(UNIT);
// The unit tests may have run on another machine, so files go by their path in this folder
const files = new Map(
  Object.values(unit).map((file) => {
    const path = file.path.slice(file.path.lastIndexOf('/src/') + 1);
    return [path, { ...file, path }];
  }),
);
for (const found of await browserCoverage()) {
  const path = isAbsolute(found.path) ? relative(process.cwd(), found.path) : found.path;
  const file = files.get(path);
  if (file) addBrowser(file, found);
}
const all = [...files.values()];
writeFileSync('coverage/coverage-final.json', JSON.stringify(Object.fromEntries(files)));
showGaps(all);
console.log('');
let failed = false;
for (const [name, total] of Object.entries(totalsOf(all))) {
  const percent = share(total);
  const low = percent < MINIMUM;
  failed ||= low;
  console.log(`${low ? '✗' : '✓'} ${name.padEnd(11)}${percent.toFixed(2)}%  (${total.join(' of ')})`);
}
if (failed) {
  console.error(`\nCoverage must be at least ${MINIMUM}%.`);
  process.exitCode = 1;
}
