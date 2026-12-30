import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { bevelGear, boltsOn, helicalGear, rollerBearing, spinner } from '../shapes';

/** Side gears turn the wheels, and the small gears between them let one wheel run ahead of the other. */
const SIDE = { teeth: 14, r: 0.293 };
const SMALL = { teeth: 10, r: 0.209 };

/** Differential with the large final gear bolted to it. */
export function differential(p: Part, moving: ElectricMoving): void {
  const { axle, gears, gearZ, diffZ } = dims;
  const group = (moving.differential = spinner(p, axle));
  p.mesh('steel', [Kit.at(helicalGear(gears.finalWheel, 0.42, -18, 0.89), 0, 0, gearZ[1])], group);
  const web = Kit.hole(Kit.poly(Kit.circle(96, 0.9)), 0, 0, 0.5);
  for (const [x, y] of Kit.circle(12, 0.6)) Kit.hole(web, x, y, 0.03);
  for (const [x, y] of Kit.circle(12, 0.77, Math.PI / 12)) Kit.hole(web, x, y, 0.055);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.1, { bevel: 0.01, curve: 10 }), 0, 0, gearZ[1] + 0.02),
    Kit.at(Kit.ring(0.865, 0.905, 0.4, 'z', 96), 0, 0, gearZ[1]),
  ], group); // prettier-ignore
  p.mesh('zinc', boltsOn(Kit.circle(12, 0.6), gearZ[1] - 0.03, -1, 0.042), group);

  p.mesh('iron', [...cage()], group);
  const middle = (g: BufferGeometry) => Kit.at(g, 0, 0, diffZ);
  p.mesh('satin', [
    middle(bevelGear(SIDE, SMALL.r, 0.13)),
    middle(bevelGear(SIDE, SMALL.r, 0.13).rotateX(Math.PI)),
    middle(Kit.at(Kit.ring(0.13, 0.27, 0.12, 'z', 36), 0, 0, 0.26)),
    middle(Kit.at(Kit.ring(0.13, 0.27, 0.12, 'z', 36), 0, 0, -0.26)),
    ...[0, Math.PI].map((turn) =>
      middle(bevelGear(SMALL, SIDE.r, 0.06, Math.PI / SMALL.teeth).rotateY(Math.PI / 2).rotateZ(turn)), // prettier-ignore
    ),
    ...[0, Math.PI].map((turn) => middle(Kit.at(Kit.ring(0.06, 0.18, 0.1, 'x', 28), 0.34, 0, 0).rotateZ(turn))),
  ], group); // prettier-ignore
  p.mesh('steel', [middle(Kit.cyl(0.062, 1.1, 'x', 24))], group);
  for (const [z, side] of [
    [-1.27, -1],
    [-2.5, 1],
  ] as const) {
    // prettier-ignore
    const [inner, outer] = z > -2 ? [0.24, 0.4] : [0.24, 0.34];
    const { cup, cone, rollers } = rollerBearing(inner, outer, 0.15, z, side);
    p.mesh('steel', [cone, ...rollers], group);
    p.add('satin', Kit.at(cup, ...axle, 0));
  }
  p.anchors.push([axle[0], axle[1] + 0.95, gearZ[1]], [axle[0], axle[1] + 0.4, diffZ]);
}

/** Cast cage: two bells joined by two pillars, with windows between them. */
function cage(): BufferGeometry[] {
  const { diffZ, gearZ } = dims;
  const flange = gearZ[1] + 0.07;
  const bell = (sign: 1 | -1, wide: number): Vec2[] => [
    [0.17, 0.34],
    [0.42, 0.34],
    [0.45, 0.3],
    [wide, 0.3],
    [wide, 0.37],
    [0.4, 0.42],
    [0.24, sign > 0 ? 0.36 : 0.62],
    [0.24, sign > 0 ? 0.53 : 0.85],
    [0.17, sign > 0 ? 0.53 : 0.85],
    [0.17, 0.34],
  ];
  const pillars = [0, Math.PI].map((turn) => {
    const arc = new Shape();
    arc.absarc(0, 0, 0.56, -0.8, 0.8, false);
    arc.absarc(0, 0, 0.44, 0.8, -0.8, true);
    return Kit.at(Kit.ext(arc, 0.66, { bevel: 0.012, curve: 14 }), 0, 0, diffZ).rotateZ(turn);
  });
  return [
    Kit.at(Kit.lathe(bell(1, 0.555), 56, 'z'), 0, 0, diffZ),
    Kit.at(Kit.lathe(bell(-1, 0.555), 56, 'z'), 0, 0, diffZ, Math.PI),
    Kit.at(Kit.ring(0.24, 0.7, 0.08, 'z', 72, 0.012), 0, 0, flange + 0.04),
    ...pillars,
  ];
}
