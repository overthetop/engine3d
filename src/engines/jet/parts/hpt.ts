import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HPT_BLADES } from '../dims';
import { type JetMoving, turning } from '../moving';
import { around, blades, bolts, mm, point, rib, ring, turned, zAt } from '../shapes';

const { count, from, to, hub } = HPT_BLADES;

/** Shaft from the turbine disk forward to the compressor. */
export function hptfrontshaft(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [turned([[1494, 116], [1504, 116], [1508, 94], [1640, 88], [1676, 112], [1680, 118], [1686, 118], [1686, 100], [1646, 74], [1508, 80], [1494, 80], [1494, 116]], 60)], group); // prettier-ignore
  p.mesh('steel', [1520, 1534, 1548].map((s) => ring(s, s + 6, 93, 100, 52)), group); // prettier-ignore
  p.mesh('bolt', bolts(24, [1503, 107], 5, 10), group);
  p.anchors.push(point([1580, 90, 92]));
}

/** Plate in front of the disk with the teeth that seal it, and the holes that lead cooling air to the blades. */
export function hptfrontseal(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [turned([[1683, 120], [1683, 262], [1689, 276], [1700, 278], [1700, 272], [1695, 264], [1691, 200], [1690, 120], [1683, 120]], 60)], group); // prettier-ignore
  p.mesh('nickel', [ring(1664, 1684, 154, 158, 52)], group);
  const teeth = [1666, 1671, 1676].map((s) => turned([[s - 1.3, 157], [s, 164], [s + 1.3, 157]], 44)); // prettier-ignore
  p.mesh('steel', teeth, group); // prettier-ignore
  p.mesh('dark', around(Kit.at(Kit.cyl(mm(4), mm(3), 'z', 6, 0), 0, mm(236), zAt(1682)), 31), group);
  p.anchors.push(point([1684, 90, 250]));
}

/** Disk of the single high-pressure stage, with slots shaped like fir trees. */
export function hptdisk(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [turned([[from, 272], [from, 284], [to, 284], [to, 272], [1732, 262], [1730, 130], [1750, 112], [1750, 66], [1692, 66], [1692, 112], [1712, 130], [1711, 262], [from, 272]], 60)], group); // prettier-ignore
  const post = Kit.poly([[-5, 0], [-4, 6], [-6.2, 9], [-3.6, 14], [-5.6, 17], [-3.4, 22], [3.4, 22], [5.6, 17], [3.6, 14], [6.2, 9], [4, 6], [5, 0]].map(([x, y]) => [mm(x), mm(y)] as const)); // prettier-ignore
  const posts = Kit.at(Kit.ext(post, mm(to - from), { bevel: 0, curve: 1 }), 0, mm(283), zAt((from + to) / 2));
  p.mesh('nickel', around(posts, count), group);
  p.mesh('steel', [ring(1692.5, 1698, 118, 124, 44)], group);
  p.anchors.push(point([1722, 90, 240]));
}

/** Hollow blades, cast as single crystals, with cooling air inside. */
export function hptblades(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('coating', blades(HPT_BLADES, { root: [-46, 62], tip: [-22, 66], thickness: 0.2 }, 0, 6), group);
  p.mesh('nickel', [rib(from - 4, to + 4, hub - 4, hub, 124)], group);
  const root = Kit.poly([[-3.4, 0], [-8, 6], [-5.6, 9], [-9, 14], [-6.8, 17], [-9.5, 23], [9.5, 23], [6.8, 17], [9, 14], [5.6, 9], [8, 6], [3.4, 0]].map(([x, y]) => [mm(x), mm(y)] as const)); // prettier-ignore
  const piece = Kit.at(Kit.ext(root, mm(to - from + 3), { bevel: 0, curve: 1 }), 0, mm(hub - 27), zAt((from + to) / 2));
  p.mesh('steel', around(piece, count, 0.5 / count), group);
  p.anchors.push(point([1722, 90, 340]));
}

/** Short shaft behind the disk. Bearing No. 4 inside it rides on the long shaft of the fan. */
export function hptrearshaft(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [turned([[1751, 128], [1762, 128], [1774, 100], [1846, 92], [1846, 76], [1770, 78], [1758, 92], [1751, 92], [1751, 128]], 60)], group); // prettier-ignore
  p.mesh('steel', [1784, 1793, 1802].map((s) => turned([[s - 2, 97], [s, 107], [s + 2, 97]], 44)), group); // prettier-ignore
  p.mesh('bolt', bolts(20, [1762, 117], 5, 9), group);
  p.anchors.push(point([1800, 90, 100]));
}
