import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const FOLDER = 'src/ui/styles';
const SHEETS = readdirSync(FOLDER).map((file) => ({ file, css: readFileSync(`${FOLDER}/${file}`, 'utf8') }));

it('takes every font size from the shared list', () => {
  const odd = SHEETS.flatMap(({ file, css }) =>
    [...css.matchAll(/^\s*font(?:-size)?:\s.*$/gm)]
      .map(([line]) => line.trim())
      .filter((line) => !/var\(--text-\w+\)|inherit/.test(line))
      .map((line) => `${file}: ${line}`),
  );
  expect(odd).toEqual([]);
});

it('lights up under a mouse only, because after a tap the light would stay on', () => {
  const always = SHEETS.flatMap(({ file, css }) =>
    [...css.replaceAll(/^@media \(hover: hover\) \{\n[^]*?^\}/gm, '').matchAll(/^.*:hover.*$/gm)].map(
      ([line]) => `${file}: ${line}`,
    ),
  );
  expect(always).toEqual([]);
});
