import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { around, blade, bolts, boss, mm, outward, pipe, point, rib, ring, shell, turned, zAt } from '../shapes';

const STRUTS = 16;

/** Turbine rear frame: struts that carry the rear bearing through the exhaust. */
export function rearframe(p: Part): void {
  p.add(
    'nickel',
    turned([[2255, 596], [2266, 596], [2267, 580], [2414, 580], [2415, 594], [2425, 594], [2425, 562], [2255, 562], [2255, 596]], 88), // prettier-ignore
    turned([[2255, 372], [2340, 366], [2425, 342], [2425, 334], [2340, 356], [2255, 362], [2255, 372]], 64), // prettier-ignore
  );
  for (const s of [2300, 2376]) p.add('nickel', rib(s - 4, s + 4, 579, 598, 88));
  const strut = blade(
    [330, 460, 566].map((r) => ({ r, from: 2272, to: 2404, inlet: 14, outlet: -2, thickness: 0.13 })),
    7,
  );
  p.add('nickel', around(strut, STRUTS));
  // Cone to the rear bearing
  p.add('forged', turned([[2262, 364], [2272, 364], [2266, 250], [2230, 170], [2190, 132], [2160, 124], [2160, 117], [2196, 124], [2240, 164], [2258, 250], [2262, 364]], 52)); // prettier-ignore
  p.add('bolt', bolts(56, [2267, 588], 6, 8), bolts(56, [2415, 586], 6, 8, 'front'));
  // Oil comes and goes through the lowest struts
  for (const angle of [244, 296]) {
    p.add('steel', pipe([[2338, angle, 578], [2338, angle, 612], [2300, angle, 624], [2200, angle, 622], [2110, angle, 606]], 8, 9)); // prettier-ignore
    p.add('zinc', boss([2338, angle, 594], 14, 12, 6));
    p.add('zinc', outward(Kit.at(Kit.hex(mm(12), mm(16), 'z'), 0, mm(606), 0), [2108, angle, 0]));
  }
  // Three pairs of lugs for the rear mount
  for (const angle of [70, 90, 110]) {
    for (const side of [-1, 1]) {
      const lug = Kit.at(Kit.ring(mm(12), mm(27), mm(11), 'z', 20), 0, mm(626), mm(side * 14));
      const foot = Kit.at(Kit.box(mm(44), mm(36), mm(11), 0.004), 0, mm(592), mm(side * 14));
      p.add('forged', outward(lug, [2338, angle, 0]), outward(foot, [2338, angle, 0]));
    }
  }
  p.anchors.push(point([2340, 90, 600]));
}

/** Roller bearing No. 5 at the rear end of the long shaft, with the cover of its oil space. */
export function bearing5(p: Part): void {
  p.add('steel', ring(2142, 2168, 60, 72, 44), ring(2140, 2170, 98, 116.5, 44));
  p.add('satin', around(Kit.at(Kit.cyl(mm(12.5), mm(18), 'z', 12, 0), 0, mm(85), zAt(2155)), 17));
  p.add('bronze', ring(2142, 2146, 80, 90, 48), ring(2164, 2168, 80, 90, 48));
  p.add('case', turned([[2192, 122], [2280, 116], [2300, 96], [2306, 0], [2300, 0], [2292, 88], [2272, 106], [2192, 115], [2192, 122]], 44)); // prettier-ignore
  p.add('bolt', bolts(16, [2294, 106], 5, 8));
  p.add(
    'steel',
    pipe(
      [
        [2292, 300, 60],
        [2312, 300, 60],
        [2318, 300, 90],
        [2318, 300, 200],
        [2322, 298, 320],
      ],
      5,
      8,
    ),
  );
  p.anchors.push(point([2155, 90, 116]), point([2290, 90, 104]));
}

/** Outer wall of the nozzle that speeds up the hot jet. */
export function exhaustnozzle(p: Part): void {
  p.add('titanium', shell([[2427, 576], [2480, 574], [2560, 556], [2660, 516], [2760, 466], [2820, 438]], 6, 88)); // prettier-ignore
  p.add('nickel', turned([[2427, 594], [2437, 594], [2438, 576], [2438, 568], [2427, 568], [2427, 594]], 88), ring(2812, 2824, 431, 443, 88)); // prettier-ignore
  for (const [s, r] of [[2540, 562], [2700, 498]] as const) p.add('nickel', rib(s - 3, s + 3, r - 6, r + 5, 88)); // prettier-ignore
  p.add('bolt', bolts(56, [2438, 585], 6, 8));
  p.anchors.push(point([2620, 90, 536]));
}

/** Rounded cone in the middle of the jet, bolted to the rear frame. */
export function plug(p: Part): void {
  p.add(
    'nickel',
    turned([[2428, 338], [2470, 342], [2520, 336], [2580, 316], [2650, 280], [2730, 228], [2820, 164], [2900, 104], [2960, 58], [2984, 32], [2990, 0], [2980, 0], [2950, 50], [2810, 158], [2640, 274], [2520, 328], [2428, 330], [2428, 338]], 88), // prettier-ignore
  );
  p.add('nickel', ring(2700, 2706, 240, 251, 64), ring(2426, 2436, 312, 339, 64));
  p.add('dark', around(Kit.at(Kit.cyl(mm(4), mm(2), 'y', 8), 0, mm(342), zAt(2470)), 24));
  p.anchors.push(point([2860, 40, 134]));
}

/** Front and rear mount: they hang the engine on the pylon under the wing. */
export function mounts(p: Part): void {
  const put = (at: readonly [number, number], finish: Parameters<Part['add']>[0], ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(piece, [at[0], at[1], 0])),
    );
  // Front: two feet on the hub of the fan frame, and a beam with the pins for the pylon
  for (const angle of [66, 114]) {
    put([903, angle], 'forged', Kit.at(Kit.box(mm(70), mm(50), mm(44), 0.012), 0, mm(502), 0));
    put([903, angle], 'steel', Kit.at(Kit.cyl(mm(14), mm(60), 'z', 20), 0, mm(510), 0));
  }
  put([903, 90], 'forged', Kit.at(Kit.box(mm(330), mm(40), mm(40), 0.012), 0, mm(520), 0), Kit.at(Kit.box(mm(120), mm(44), mm(50), 0.012), 0, mm(556), 0)); // prettier-ignore
  put([903, 90], 'bolt', ...[-42, 42].flatMap((x) => [-13, 13].map((z) => Kit.at(Kit.hex(mm(8), mm(14)), mm(x), mm(584), mm(z))))); // prettier-ignore
  // Rear: three links between the lugs of the rear frame and a beam
  for (const angle of [70, 90, 110]) {
    put([2338, angle], 'steel', Kit.at(Kit.cyl(mm(12), mm(56), 'z', 16), 0, mm(626), 0));
    put([2338, angle], 'forged', Kit.at(Kit.ring(mm(12), mm(25), mm(14), 'z', 20), 0, mm(626), 0), Kit.at(Kit.box(mm(24), mm(54), mm(14), 0.004), 0, mm(668), 0)); // prettier-ignore
  }
  const beam = Kit.poly([[-250, 648], [-236, 672], [-90, 716], [90, 716], [236, 672], [250, 648], [214, 642], [80, 690], [-80, 690], [-214, 642]].map(([x, y]) => [mm(x), mm(y)] as const)); // prettier-ignore
  p.add('forged', Kit.at(Kit.ext(beam, mm(46), { bevel: mm(4) }), 0, 0, zAt(2338)));
  p.add(
    'bolt',
    [-60, 60].map((x) => Kit.at(Kit.hex(mm(9), mm(12)), mm(x), mm(724), zAt(2338))),
  );
  p.anchors.push(point([903, 90, 580]), point([2338, 90, 715]));
}
