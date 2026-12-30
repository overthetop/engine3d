import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HPT_BLADES, HPT_VANES } from '../dims';
import { around, blades, block, bolts, boss, mm, point, ring, turned, zAt } from '../shapes';

/** Ring of cooled vanes that aims the hot gas at the first turbine, and the ring the blades turn in. */
export function hptnozzle(p: Part): void {
  const { hub, tip, from, to } = HPT_VANES;
  p.add('coating', blades(HPT_VANES, { root: [0, -70], tip: [0, -72], thickness: 0.24 }, 0, 8));
  p.add('coating', ring(from - 2, to + 2, tip, tip + 4, 88), ring(from - 2, to + 2, hub - 4, hub, 88));
  p.add('nickel', ring(from + 2, to, tip + 4, tip + 12, 88), ring(from + 4, to - 2, hub - 14, hub - 4, 88));
  p.add('nickel', ring(from + 14, from + 20, tip + 10, 398, 88), ring(from + 12, from + 18, 262, hub - 12, 88));
  // The ring around the blades, in segments
  const shroud = HPT_BLADES.tip + 3;
  p.add('coating', ring(1695, 1748, shroud, shroud + 5, 88));
  p.add(
    'nickel',
    turned([[1692, 386], [1700, 386], [1702, shroud + 14], [1740, shroud + 14], [1742, 396], [1750, 396], [1750, shroud + 5], [1692, shroud + 5], [1692, 386]], 88), // prettier-ignore
  );
  p.add('dark', around(Kit.at(block(1.2, 2, 52), 0, mm(shroud + 0.2), zAt(1721.5)), 42));
  p.add('dark', around(Kit.at(block(1.4, 3, 40), 0, mm(tip + 3.2), zAt(1672)), 21));
  // Rows of cooling holes in front of the vanes
  p.add('dark', around(boss([from + 3, 90, tip + 3], 2, 2, 6), 84));
  p.add('bolt', bolts(40, [1668, 388], 5, 8, 'front'), bolts(32, [1664, 274], 5, 8, 'front')); // prettier-ignore
  p.anchors.push(point([1672, 90, 372]));
}
