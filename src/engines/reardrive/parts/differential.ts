import { type BufferGeometry, type Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type RearDriveMoving, turnWith } from '../moving';

const { axle, gears, gearZ, diffZ } = dims;
/** Two side gears turn the wheels, and four small gears between them let one wheel run ahead of the other. */
const SIDE = { teeth: 14, r: 0.273 };
const SMALL = { teeth: 10, r: 0.195 };
const QUARTERS = [0, 1, 2, 3].map((i) => (i * Math.PI) / 2);

const middle = (g: BufferGeometry) => Kit.at(g, 0, 0, diffZ);

/** A group that turns with the wheels. */
function onAxle(p: Part, moving: RearDriveMoving): Group {
  return turnWith(moving, 'axle', p.addGroup(...axle));
}

/** Final gear, the largest of the drive. */
export function finalwheel(p: Part, moving: RearDriveMoving): void {
  const group = onAxle(p, moving);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.finalWheel, 0.42, -18, 0.91), 0, 0, gearZ[1])], group);
  const web = Kit.hole(Kit.poly(Kit.circle(96, 0.92)), 0, 0, 0.5);
  for (const [x, y] of Kit.circle(12, 0.6)) Kit.hole(web, x, y, 0.03);
  for (const [x, y] of Kit.circle(8, 0.775, Math.PI / 8)) Kit.hole(web, x, y, 0.085);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.09, { bevel: 0.01, curve: 10 }), 0, 0, gearZ[1]),
    Kit.at(Kit.ring(0.885, 0.925, 0.39, 'z', 96), 0, 0, gearZ[1]),
  ], group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 0.98, gearZ[1]]);
}

/** Bolts that join the final gear to the cage. */
export function wheelbolts(p: Part, moving: RearDriveMoving): void {
  const group = onAxle(p, moving);
  p.mesh('zinc', Kit.boltsOn(Kit.circle(12, 0.6), gearZ[1] - 0.045, -1, 0.042), group);
  p.mesh('steel', Kit.circle(12, 0.6).map(([x, y]) => Kit.at(Kit.cyl(0.029, 0.2, 'z', 8, 0), x, y, gearZ[1] + 0.02)), group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 0.6, gearZ[1] - 0.08]);
}

/** Cage of the differential. */
export function differential(p: Part, moving: RearDriveMoving): void {
  p.mesh('iron', cage(), onAxle(p, moving));
  p.anchors.push([axle[0], axle[1] + 0.5, diffZ]);
}

/** The two gears that drive the half shafts. */
export function sidegears(p: Part, moving: RearDriveMoving): void {
  const group = onAxle(p, moving);
  const bevels = [0, Math.PI].flatMap((turn) => [
    middle(Kit.bevelGear(SIDE, SMALL.r, 0.13).rotateX(turn)),
    middle(Kit.at(Kit.ring(0.13, 0.25, 0.1, 'z', 36), 0, 0, 0.235).rotateX(turn)),
  ]);
  p.mesh('satin', bevels, group);
  for (const side of [-1, 1]) p.mesh('bronze', [middle(Kit.at(Kit.ring(0.13, 0.25, 0.012, 'z', 36), 0, 0, side * 0.292))], group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 0.2, diffZ + 0.25]);
}

/** Four small gears between the side gears, and the cross of pins they turn on. */
export function pinions(p: Part, moving: RearDriveMoving): void {
  const group = onAxle(p, moving);
  p.mesh('satin', [
    // Every second small gear is turned by half a tooth, as the side gears have 3.5 teeth in a quarter turn
    ...QUARTERS.map((turn, i) =>
      middle(Kit.bevelGear(SMALL, SIDE.r, 0.06, i % 2 ? 0 : Math.PI / SMALL.teeth).rotateY(Math.PI / 2).rotateZ(turn)), // prettier-ignore
    ),
    ...QUARTERS.map((turn) => middle(Kit.at(Kit.ring(0.06, 0.165, 0.09, 'x', 28), 0.315, 0, 0).rotateZ(turn))),
  ], group); // prettier-ignore
  p.mesh(
    'steel',
    ['x', 'y'].map((way) => middle(Kit.cyl(0.058, 1.06, way as 'x' | 'y', 24))),
    group,
  );
  p.anchors.push([axle[0], axle[1] + 0.4, diffZ]);
}

/** Taper roller bearings of the differential. */
export function diffbearings(p: Part, moving: RearDriveMoving): void {
  const group = onAxle(p, moving);
  for (const [z, side] of [
    [-1.24, -1],
    [-2.285, 1],
  ] as const) {
    const { cup, cone, rollers } = Kit.rollerBearing(0.24, side < 0 ? 0.382 : 0.342, 0.14, z, side); // prettier-ignore
    p.mesh('steel', [cone, ...rollers], group);
    p.add('satin', Kit.at(cup, ...axle, 0));
  }
  p.anchors.push([axle[0], axle[1] + 0.34, -1.24]);
}

/** Cast cage: two bells joined by four pillars, with windows between them. */
function cage(): BufferGeometry[] {
  const bell = (end: number): Vec2[] => [
    [0.17, 0.3],
    [0.4, 0.3],
    [0.43, 0.27],
    [0.54, 0.27],
    [0.54, 0.33],
    [0.4, 0.375],
    [0.24, 0.375],
    [0.24, end],
    [0.17, end],
    [0.17, 0.3],
  ];
  const pillars = QUARTERS.map((turn) => {
    const arc = new Shape();
    arc.absarc(0, 0, 0.545, -0.42, 0.42, false);
    arc.absarc(0, 0, 0.44, 0.42, -0.42, true);
    return Kit.at(Kit.ext(arc, 0.58, { bevel: 0.012, curve: 10 }), 0, 0, diffZ).rotateZ(turn);
  });
  return [
    Kit.at(Kit.lathe(bell(0.53), 56, 'z'), 0, 0, diffZ),
    Kit.at(Kit.lathe(bell(0.66), 56, 'z'), 0, 0, diffZ, Math.PI),
    Kit.at(Kit.ring(0.45, 0.69, 0.07, 'z', 72, 0.012), 0, 0, gearZ[1] + 0.08),
    ...pillars,
  ];
}
