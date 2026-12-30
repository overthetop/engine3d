import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { LPT_BLADES, LPT_TIP, LPT_VANES, radiusAlong } from '../dims';
import { hiddenGroup } from '../moving';
import { type Around, blades, block, bolts, boss, mm, outward, pipe, point, rib, ring, turned, zAt } from '../shapes';

const WALL = 16;
const outside = (s: number) => radiusAlong(LPT_TIP, s) + WALL;

/** Case of the rear turbine, with its four rings of vanes and the cooling pipes around it. */
export function lptcase(p: Part): void {
  const line: readonly Vec2[] = [
    [1766, 414],
    ...[1800, 1900, 2000, 2100, 2200, 2240].map((s): Vec2 => [s, outside(s)]),
  ];
  const inner = [...line].reverse().map(([s, r]): Vec2 => [s, r - 7]);
  p.add('nickel', turned([[1754, 430], [1765, 430], ...line, [2241, 596], [2253, 596], [2253, 566], ...inner, [1754, 408], [1754, 430]], 112)); // prettier-ignore
  // Duct from the front turbine out to the larger rear one
  p.add('coating', turned([[1755, 366], [1800, 436], [1800, 432], [1755, 362], [1755, 366]], 88), turned([[1755, 312], [1800, 345], [1800, 340], [1755, 306], [1755, 312]], 88)); // prettier-ignore
  const inside = hiddenGroup(p);
  LPT_VANES.forEach((row, i) => {
    p.mesh(
      i ? 'nickel' : 'coating',
      blades(row, { root: [-30, -58], tip: [-10, -60], thickness: 0.16 }, 0, 4),
      i < 3 ? inside : p.content,
    );
    const { from, to, hub } = row;
    p.mesh('nickel', [ring(from - 2, to + 2, hub - 5, hub + 1, 88)], inside);
    p.mesh('nickel', [turned([[from, outside(from) - 6], [to, outside(to) - 6], [to, radiusAlong(LPT_TIP, to)], [from, radiusAlong(LPT_TIP, from)], [from, outside(from) - 6]], 88)], inside); // prettier-ignore
  });
  // Honeycomb rings that the blade tips run against
  for (const { from, to, tip } of LPT_BLADES) p.mesh('filter', [ring(from - 2, to + 2, tip + 2, tip + 9, 88)], inside);
  for (const s of [1902, 2008, 2116]) p.add('nickel', rib(s - 3, s + 3, outside(s) - 3, outside(s) + 9, 88));
  addCooling(p);
  addProbes(p);
  p.add('bolt', bolts(56, [2240, 586], 6, 8, 'front'), bolts(48, [1766, 422], 6, 8)); // prettier-ignore
  p.anchors.push(point([1980, 90, outside(1980)]));
}

/** Pipes that blow fan air on the case, so that it shrinks and closes the gap around the blades. */
function addCooling(p: Part): void {
  for (const s of [1838, 1872, 1938, 1974, 2044, 2080, 2152, 2190]) {
    p.add('steel', Kit.at(Kit.torus(mm(outside(s) + 13), mm(6), 'z', 72, 5), 0, 0, zAt(s)));
  }
  for (const angle of [24, 156, 270]) {
    const spine: Around[] = [1822, 1920, 2020, 2120, 2204].map((s) => [s, angle, outside(s) + 26]);
    p.add('steel', pipe(spine, 14, 12));
    p.add(
      'zinc',
      [1818, 2208].map((s) => outward(Kit.at(Kit.hex(mm(18), mm(10), 'z'), 0, mm(outside(s) + 26), 0), [s, angle, 0])),
    );
    const steps = [1838, 1938, 2044, 2152];
    p.add(
      'zinc',
      steps.map((s) => outward(Kit.at(block(46, 5, 16), 0, mm(20), 0), [s, angle, outside(s)])),
    );
  }
}

/** Nine temperature probes in the gas, and the cable that joins them. */
function addProbes(p: Part): void {
  for (let i = 0; i < 9; i++) {
    const at: Around = [1912, 10 + i * 40, outside(1912) - 2];
    p.add('steel', boss(at, 13, 9, 6), boss(at, 7, 30, 12));
  }
  const cable = Array.from({ length: 37 }, (_, i): Around => [1912, 10 + i * 10, outside(1912) + 30]);
  p.add('copperwire', pipe(cable, 4, 6));
}
