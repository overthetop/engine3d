import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { LPT_BLADES, LPT_VANES } from '../dims';
import { type JetMoving, turning } from '../moving';
import { around, blades, bolts, mm, point, rib, ring, turned, zAt } from '../shapes';

/** Long shaft through the whole core. It brings the power of the rear turbine to the fan. */
export function lptshaft(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('steel', [turned([[470, 56], [700, 54], [720, 48], [1980, 48], [2000, 56], [2076, 56], [2076, 40], [470, 40], [470, 56]], 44)], group); // prettier-ignore
  const spline = (place: number, length: number, r: number) =>
    Kit.at(Kit.gear(mm(r), 44, mm(length), { bore: mm(r - 5), depth: mm(2.6), bevel: 0 }), 0, 0, zAt(place));
  p.mesh('satin', [spline(520, 70, 57.3), spline(2030, 46, 57)], group);
  p.mesh('zinc', [Kit.at(Kit.gear(mm(55), 12, mm(14), { bore: mm(40), depth: mm(5) }), 0, 0, zAt(464))], group);
  p.mesh('bronze', [ring(1100, 1112, 47, 51, 48), ring(1560, 1572, 47, 51, 48)], group);
  p.anchors.push(point([1200, 90, 50]), point([1700, 90, 50]));
}

/** Cone from the disks of the rear turbine to the long shaft. */
export function lptsupport(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('forged', [turned([[1996, 322], [2008, 322], [2040, 240], [2056, 130], [2066, 86], [2110, 78], [2140, 78], [2140, 60], [2110, 57.5], [2010, 57.5], [2010, 70], [2046, 82], [2040, 130], [2024, 240], [1996, 306], [1996, 322]], 60)], group); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.gear(mm(84), 12, mm(8), { bore: mm(60), depth: mm(4) }), 0, 0, zAt(2124))], group);
  p.mesh('bolt', bolts(36, [2006, 314], 4.5, 7), group);
  p.anchors.push(point([2040, 90, 240]));
}

/** Four disks, joined by drums with seals under the vanes. */
export function lptdisks(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  for (const { from, to, hub } of LPT_BLADES) {
    const middle = (from + to) / 2;
    p.mesh('nickel', [turned([[from, hub - 8], [to, hub - 8], [to, hub - 24], [middle + 4, hub - 34], [middle + 4, 262], [middle + 14, 250], [middle + 14, 228], [middle - 14, 228], [middle - 14, 250], [middle - 4, 262], [middle - 4, hub - 34], [from, hub - 24], [from, hub - 8]], 36)], group); // prettier-ignore
  }
  for (const { from, to, hub } of LPT_VANES.slice(1)) {
    p.mesh('forged', [ring(from - 14, to + 14, hub - 26, hub - 20, 48)], group);
    p.mesh('steel', [0.3, 0.7].map((k) => ring(from + (to - from) * k - 1.5, from + (to - from) * k + 1.5, hub - 21, hub - 11, 48)), group); // prettier-ignore
  }
  p.anchors.push(point([2090, 90, 340]));
}

/** Four rings of blades. Their tips join into a ring, with two sharp fins that keep gas from slipping past. */
export function lptblades(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  const inside = p.addHidden(group);
  for (const [i, row] of LPT_BLADES.entries()) {
    const parent = i < 3 ? inside : group; // the last ring shows from behind
    const { from, to, hub, tip } = row;
    const bend = { root: [-38, 54], tip: [-8, 60], thickness: 0.13 } as const;
    p.mesh('nickel', blades({ ...row, tip: tip - 9 }, bend, 0, i < 3 ? 3 : 4), parent);
    p.mesh('nickel', [ring(from - 1, to + 1, tip - 11, tip - 6, 60), rib(from - 4, to + 4, hub - 7.5, hub, 60)], parent); // prettier-ignore
    const fins: BufferGeometry[] = [from + 10, to - 10].map((at) => turned([[at - 2, tip - 7], [at, tip], [at + 2, tip - 7]], 52)); // prettier-ignore
    p.mesh('steel', fins, parent);
  }
  p.anchors.push(point([2200, 90, 500]));
}

/** Roller bearing No. 4, between both shafts: each of its rings turns. */
export function bearing4(p: Part): void {
  p.add('steel', ring(1812, 1836, 49, 55, 48), ring(1808, 1842, 68, 75.5, 48));
  p.add('satin', around(Kit.at(Kit.cyl(mm(6.3), mm(18), 'z', 10, 0), 0, mm(61.5), zAt(1824)), 22));
  p.add('bronze', ring(1811, 1815, 58, 65, 40), ring(1833, 1837, 58, 65, 40));
  p.anchors.push(point([1824, 90, 75]));
}
