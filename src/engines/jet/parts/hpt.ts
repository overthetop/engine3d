import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HPT_BLADES } from '../dims';
import { type JetMoving, movingGroup } from '../moving';
import { around, blades, bolts, mm, point, rib, ring, turned, zAt } from '../shapes';

/** Turbine that drives the compressor: one disk with cooled blades. */
export function hpt(p: Part, moving: JetMoving): void {
  const group = (moving.hpt = movingGroup(p));
  const { count, from, to, hub } = HPT_BLADES;
  p.mesh('coating', blades(HPT_BLADES, { root: [-46, 62], tip: [-22, 66], thickness: 0.2 }, 0, 7), group);
  p.mesh('nickel', [rib(from - 4, to + 4, hub - 5, hub, 124)], group);
  // Roots shaped like fir trees, held in slots of the disk
  const root = Kit.poly([[-3, 0], [-6.5, 5], [-4, 8], [-8, 13], [-5.5, 17], [-9, 22], [9, 22], [5.5, 17], [8, 13], [4, 8], [6.5, 5], [3, 0]].map(([x, y]) => [mm(x), mm(y)] as const)); // prettier-ignore
  p.mesh(
    'steel',
    around(
      Kit.at(Kit.ext(root, mm(to - from + 4), { bevel: 0 }), 0, mm(hub - 27), zAt((from + to) / 2)),
      count,
      0.5 / count,
    ),
    group,
  );
  p.mesh(
    'nickel',
    [
      turned(
        [
          [from, 282],
          [from, hub - 4],
          [to, hub - 4],
          [to, 282],
          [1732, 266],
          [1730, 130],
          [1752, 108],
          [1752, 66],
          [1690, 66],
          [1690, 108],
          [1712, 130],
          [1711, 266],
          [from, 282],
        ],
        72,
      ),
      // Shaft to the compressor
      turned([[1494, 116], [1504, 116], [1508, 94], [1660, 88], [1694, 112], [1694, 98], [1666, 74], [1508, 80], [1494, 80], [1494, 116]], 72), // prettier-ignore
      // Plate in front of the disk that leads cooling air up to the blades
      turned([[1686, 150], [1690, 270], [1700, 274], [1700, 268], [1696, 262], [1692, 150], [1686, 150]], 72), // prettier-ignore
    ],
    group,
  );
  p.mesh('steel', [ring(1520, 1526, 93, 100, 64), ring(1534, 1540, 93, 100, 64), ring(1548, 1554, 93, 100, 64)], group);
  p.mesh('bolt', bolts(24, [1503, 107], 5, 10), group);
  p.mesh('dark', around(Kit.at(Kit.cyl(mm(4), mm(3), 'z', 8), 0, mm(236), zAt(1690.5)), 31), group);
  p.anchors.push(point([1722, 90, 340]));
}
