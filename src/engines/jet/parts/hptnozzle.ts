import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HPT_BLADES, HPT_VANES } from '../dims';
import { around, blades, block, bolts, boss, mm, pipe, point, ring, turned, zAt } from '../shapes';

const { hub, tip, from, to } = HPT_VANES;
const SHROUD = HPT_BLADES.tip + 3;

/** Ring of cooled vanes that aims the hot gas at the first turbine. */
export function hptnozzle(p: Part): void {
  p.add('coating', blades(HPT_VANES, { root: [0, -70], tip: [0, -72], thickness: 0.24 }, 0, 6));
  p.add('coating', ring(from - 1, to + 0.4, tip, tip + 4, 60), ring(from - 1, to + 0.4, hub - 4, hub, 60));
  p.add('nickel', ring(from + 2, to, tip + 4, tip + 12, 60), ring(from + 4, to - 2, hub - 14, hub - 4, 60));
  p.add('nickel', ring(from + 14, from + 20, tip + 10, 398, 60), ring(from + 12, from + 18, 262, hub - 12, 60));
  // Gaps between the segments, and rows of cooling holes in front of the vanes
  p.add('dark', around(Kit.at(block(1.4, 3, 40), 0, mm(tip + 3.2), zAt(1672)), 21), around(boss([from + 3, 90, tip + 3], 2.4, 2, 5), 42)); // prettier-ignore
  p.add('bolt', bolts(40, [1668, 388], 5, 8, 'front'), bolts(32, [1664, 274], 5, 8, 'front'));
  p.anchors.push(point([1672, 90, 372]));
}

/** Honeycomb seal in front of the turbine disk. It stands still, close to the teeth of the rotating seal. */
export function hptinnerseal(p: Part): void {
  p.add('nickel', turned([[1660, 261], [1671, 261], [1678, 216], [1678, 178], [1664, 172], [1664, 178], [1669, 184], [1669, 214], [1660, 252], [1660, 261]], 60)); // prettier-ignore
  p.add('filter', ring(1663.5, 1678, 166, 173, 60));
  p.add('bolt', bolts(28, [1660, 255], 4, 6, 'front'));
  p.add('dark', around(Kit.at(Kit.cyl(mm(4.5), mm(3), 'z', 6), 0, mm(237), zAt(1674.5)), 28));
  p.anchors.push(point([1672, 90, 230]));
}

/** Ring of segments around the blades. Air on its outside keeps the gap small. */
export function hptshroud(p: Part): void {
  p.add('coating', ring(1695, 1748, SHROUD, SHROUD + 5, 60));
  p.add(
    'nickel',
    turned([[1692, 386], [1700, 386], [1702, SHROUD + 14], [1740, SHROUD + 14], [1742, 396], [1750, 396], [1750, SHROUD + 5], [1692, SHROUD + 5], [1692, 386]], 60), // prettier-ignore
  );
  p.add('dark', around(Kit.at(block(1.2, 2, 52), 0, mm(SHROUD + 0.2), zAt(1721.5)), 42));
  // Pipe with holes that blows on the ring between its flanges
  p.add('steel', Kit.at(Kit.torus(mm(384), mm(5), 'z', 56, 6), 0, 0, zAt(1712)), pipe([[1712, 330, 384], [1712, 330, 398]], 7, 8)); // prettier-ignore
  p.anchors.push(point([1720, 90, 390]));
}
