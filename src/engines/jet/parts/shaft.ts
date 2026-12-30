import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type JetMoving, movingGroup } from '../moving';
import { bolts, mm, point, ring, turned, zAt } from '../shapes';

/** The long inner shaft, with the cone that carries the fan. */
export function shaft(p: Part, moving: JetMoving): void {
  const group = (moving.shaft = movingGroup(p));
  p.mesh(
    'steel',
    [
      turned(
        [
          [470, 56],
          [700, 54],
          [720, 48],
          [1980, 48],
          [2000, 56],
          [2076, 56],
          [2076, 40],
          [470, 40],
          [470, 56],
        ],
        56,
      ),
      ring(424, 460, 57, 78.8, 56),
    ],
    group,
  );
  p.mesh(
    'forged',
    [
      turned(
        [
          [244, 176],
          [256, 176],
          [262, 152],
          [340, 92],
          [400, 74],
          [600, 72],
          [600, 57],
          [400, 58],
          [336, 76],
          [252, 138],
          [244, 138],
          [244, 176],
        ],
        72,
      ),
    ],
    group,
  );
  p.mesh('zinc', [Kit.at(Kit.gear(mm(74), 6, mm(20), { bore: mm(56), depth: mm(6) }), 0, 0, zAt(612))], group);
  // Splines for the turbine
  p.mesh(
    'satin',
    [Kit.at(Kit.gear(mm(60), 48, mm(46), { bore: mm(50), depth: mm(4), bevel: mm(0.5) }), 0, 0, zAt(2030))],
    group,
  );
  p.mesh('bronze', [ring(1100, 1112, 47, 51, 48), ring(1560, 1572, 47, 51, 48)], group);
  p.mesh('bolt', bolts(24, [257, 162], 6, 10), group);
  p.anchors.push(point([900, 90, 50]), point([1700, 90, 50]));
}
