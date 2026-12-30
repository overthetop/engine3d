import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { around, blade, bolts, mm, outward, pipe, point, rib, ring, turned } from '../shapes';

const STRUTS = 14;

/** Turbine rear frame: struts that carry the rear bearing through the exhaust. */
export function rearframe(p: Part): void {
  p.add(
    'nickel',
    turned([[2255, 596], [2266, 596], [2267, 580], [2414, 580], [2415, 594], [2425, 594], [2425, 562], [2255, 562], [2255, 596]], 112), // prettier-ignore
    turned([[2255, 372], [2340, 366], [2425, 342], [2425, 334], [2340, 356], [2255, 362], [2255, 372]], 88), // prettier-ignore
  );
  for (const s of [2300, 2376]) p.add('nickel', rib(s - 4, s + 4, 579, 598, 112));
  const strut = blade(
    [330, 460, 566].map((r) => ({ r, from: 2272, to: 2404, inlet: 14, outlet: -2, thickness: 0.13 })),
    8,
  );
  p.add('nickel', around(strut, STRUTS));
  // Cone and housing of the rear bearing, with its oil lines
  p.add('forged', turned([[2262, 364], [2272, 364], [2266, 250], [2230, 170], [2190, 132], [2160, 122], [2160, 114], [2196, 122], [2240, 164], [2258, 250], [2262, 364]], 72)); // prettier-ignore
  p.add('steel', ring(2148, 2176, 86, 116, 64), ring(2176, 2184, 60, 118, 64));
  p.add('case', turned([[2190, 132], [2280, 120], [2300, 96], [2306, 0], [2300, 0], [2292, 90], [2272, 110], [2190, 124], [2190, 132]], 64)); // prettier-ignore
  p.add('bolt', bolts(16, [2294, 110], 5, 8));
  p.add('bolt', bolts(56, [2267, 588], 6, 8), bolts(56, [2415, 586], 6, 8, 'front')); // prettier-ignore
  for (const angle of [244, 296]) {
    p.add('steel', pipe([[2338, angle, 578], [2338, angle, 612], [2300, angle, 624], [2200, angle, 622], [2080, angle, 588]], 8, 10)); // prettier-ignore
    p.add('zinc', outward(Kit.at(Kit.hex(mm(14), mm(12)), 0, mm(602), 0), [2338, angle, 0]));
    p.add('zinc', outward(Kit.at(Kit.hex(mm(12), mm(16), 'z'), 0, mm(588), 0), [2078, angle, 0]));
  }
  // Three lugs for the rear mount
  for (const angle of [70, 90, 110]) {
    for (const side of [-1, 1]) {
      const lug = Kit.at(Kit.ring(mm(12), mm(27), mm(11), 'z', 24), 0, mm(626), mm(side * 14));
      p.add('forged', outward(lug, [2338, angle, 0]));
      p.add(
        'forged',
        outward(Kit.at(Kit.box(mm(44), mm(36), mm(11), 0.004), 0, mm(592), mm(side * 14)), [2338, angle, 0]),
      );
    }
    p.add('steel', outward(Kit.at(Kit.cyl(mm(12), mm(52), 'z', 16), 0, mm(626), 0), [2338, angle, 0]));
  }
  p.anchors.push(point([2340, 90, 600]));
}
