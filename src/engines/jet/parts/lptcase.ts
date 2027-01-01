import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { LPT_BLADES, LPT_TIP, LPT_VANES, radiusAlong } from '../dims';
import { type Around, blades, block, bolts, boss, mm, outward, pipe, point, rib, ring, turned, zAt } from '../shapes';

const WALL = 16;
const outside = (s: number) => radiusAlong(LPT_TIP, s) + WALL;

/** Case of the rear turbine, which gets wider toward the rear. */
export function lptcase(p: Part): void {
  const line: readonly Vec2[] = [[1766, 414], ...[1800, 1900, 2000, 2100, 2200, 2240].map((s): Vec2 => [s, outside(s)])]; // prettier-ignore
  const inner = [...line].reverse().map(([s, r]): Vec2 => [s, r - 7]);
  p.add('nickel', turned([[1754, 430], [1765, 430], ...line, [2241, 596], [2253, 596], [2253, 566], ...inner, [1754, 408], [1754, 430]], 88)); // prettier-ignore
  // Honeycomb rings that the blade tips run against
  const inside = p.addHidden();
  for (const { from, to, tip } of LPT_BLADES) p.mesh('filter', [ring(from - 2, to + 2, tip + 2, tip + 9, 52)], inside);
  for (const s of [1902, 2008, 2116]) p.add('nickel', rib(s - 3, s + 3, outside(s) - 3, outside(s) + 9, 64));
  // Bosses for the temperature probes in the second ring of vanes
  for (let i = 0; i < 8; i++) p.add('nickel', boss([1926, 170 - i * 45, outside(1926) - 3], 17, 7, 14));
  p.add('bolt', bolts(56, [2240, 586], 6, 8, 'front'), bolts(48, [1766, 422], 6, 8));
  p.anchors.push(point([1980, 90, outside(1980)]));
}

/** Four rings of vanes, in segments, and the duct that leads the gas out to them. */
export function lptnozzles(p: Part): void {
  p.add('coating', turned([[1755, 366], [1800, 436], [1800, 432], [1755, 362], [1755, 366]], 64), turned([[1755, 312], [1800, 345], [1800, 340], [1755, 306], [1755, 312]], 64)); // prettier-ignore
  LPT_VANES.forEach((row, i) => {
    const { from, to, hub } = row;
    p.add(i ? 'nickel' : 'coating', blades(row, { root: [-30, -58], tip: [-10, -60], thickness: 0.16 }, 0, 3));
    p.add('nickel', ring(from - 2, to + 2, hub - 5, hub + 1, 52));
    p.add('nickel', turned([[from, outside(from) - 8], [to, outside(to) - 8], [to, radiusAlong(LPT_TIP, to)], [from, radiusAlong(LPT_TIP, from)], [from, outside(from) - 8]], 52)); // prettier-ignore
  });
  p.anchors.push(point([1926, 90, 420]));
}

/** Pipes that blow fan air on the case, so that it shrinks and closes the gap around the blades. */
export function lptcooling(p: Part): void {
  for (const s of [1838, 1872, 1946, 1974, 2044, 2080, 2152, 2190]) {
    p.add('steel', Kit.at(Kit.torus(mm(outside(s) + 13), mm(6), 'z', 56, 5), 0, 0, zAt(s)));
  }
  for (const angle of [10, 150, 268]) {
    const spine: Around[] = [1822, 1920, 2020, 2120, 2204].map((s) => [s, angle, outside(s) + 26]);
    p.add('steel', pipe(spine, 14, 12));
    for (const s of [1818, 2208]) p.add('zinc', outward(Kit.at(Kit.hex(mm(18), mm(10), 'z'), 0, mm(outside(s) + 26), 0), [s, angle, 0])); // prettier-ignore
    for (const s of [1838, 1946, 2044, 2152]) p.add('zinc', outward(Kit.at(block(46, 5, 16), 0, mm(20), 0), [s, angle, outside(s)])); // prettier-ignore
  }
  p.anchors.push(point([2044, 90, outside(2044) + 19]));
}

/** Two valves on the core that let cool or warm air onto the turbine cases, as the computer asks. */
export function clearancevalves(p: Part): void {
  for (const [place, angle] of [
    [1560, 332],
    [1560, 20],
  ] as const) {
    const put = (finish: Parameters<Part['add']>[0], ...pieces: BufferGeometry[]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(piece, [place, angle, 0])),
      );
    put('alu', Kit.at(Kit.cyl(mm(30), mm(56), 'z', 24), 0, mm(470), 0), Kit.at(Kit.cyl(mm(12), mm(40), 'x', 12), mm(40), mm(470), 0), Kit.at(Kit.box(mm(52), mm(36), mm(44), 0.006), mm(78), mm(470), 0)); // prettier-ignore
    put('steel', ...[-28, 28].map((s) => Kit.at(Kit.ring(mm(24), mm(34), mm(6), 'z', 24), 0, mm(470), mm(s))));
    put('bolt', ...[-16, 16].flatMap((x) => [-14, 14].map((z) => Kit.at(Kit.hex(mm(4), mm(6)), mm(78 + x), mm(489), mm(z))))); // prettier-ignore
    put('forged', Kit.at(Kit.box(mm(30), mm(36), mm(14), 0.004), 0, mm(430), mm(0)));
    // Air comes from the front, and goes on to the ring of pipes that this valve feeds
    p.add('skin', pipe([[1532, angle, 470], [1490, angle, 486], [1400, angle, 486], [1330, angle, 470], [1300, angle, 440]], 21, 14)); // prettier-ignore
    p.add('steel', outward(Kit.at(Kit.ring(mm(20), mm(27), mm(10), 'z', 24), 0, mm(440), 0), [1300, angle, 0]));
    if (angle === 332) p.add('skin', pipe([[1588, angle, 470], [1640, angle, 470], [1690, angle - 1, 462], [1712, angle - 2, 440], [1712, angle - 2, 398]], 14, 12)); // prettier-ignore
    else p.add('skin', pipe([[1588, angle, 470], [1680, angle - 3, 478], [1760, angle - 8, 486], [1812, 11, 480], [1828, 10, outside(1828) + 27]], 14, 12)); // prettier-ignore
  }
  p.anchors.push(point([1560, 332, 500]), point([1560, 20, 500]));
}

/** Eight temperature probes in the gas, and the cable that joins them. */
export function egtprobes(p: Part): void {
  const inside = p.addHidden();
  for (let i = 0; i < 8; i++) {
    const at: Around = [1926, 170 - i * 45, outside(1926) + 4];
    p.add('steel', boss(at, 13, 7, 6), boss(at, 7, 42, 10));
    p.mesh('steel', [boss([1926, at[1], outside(1926) - 74], 4.5, 80, 8)], inside);
  }
  const cable = Array.from({ length: 33 }, (_, i): Around => [1926, 170 - (i * 315) / 32, outside(1926) + 46]);
  p.add('copperwire', pipe(cable, 4, 6));
  p.add('steel', outward(Kit.at(Kit.box(mm(44), mm(20), mm(30), 0.004), mm(34), mm(outside(1926) + 46), 0), [1926, 170, 0])); // prettier-ignore
  p.anchors.push(point([1926, 80, outside(1926) + 46]));
}
