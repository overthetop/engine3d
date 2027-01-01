import type { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type RearDriveMoving, turnWith } from '../moving';

const OUTLINE: Vec2[] = [
  [0.06, -2.38],
  [0.12, -2.38],
  [0.135, -2.365],
  [0.135, -2.21],
  [0.19, -2.2],
  [0.23, -2.17],
  [0.23, -1.7],
  [0.18, -1.68],
  [0.18, -1.33],
  [0.135, -1.32],
  [0.135, -1.17],
  [0.12, -1.16],
  [0.06, -1.16],
  [0.06, -2.38],
];

const { idler, gears, gearZ } = dims;

/** A group that turns with the counter shaft. */
function onShaft(p: Part, moving: RearDriveMoving): Group {
  return turnWith(moving, 'idler', p.addGroup(...idler));
}

/** Large gear of the counter shaft, driven by the rotor. */
export function bigwheel(p: Part, moving: RearDriveMoving): void {
  const group = onShaft(p, moving);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.wheel, 0.32, 22, 0.535), 0, 0, gearZ[0])], group);
  // Dished web with holes between rim and hub
  const web = Kit.hole(Kit.poly(Kit.circle(72, 0.545)), 0, 0, 0.17);
  for (const [x, y] of Kit.circle(8, 0.385)) Kit.hole(web, x, y, 0.066);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.1, { bevel: 0.008, curve: 12 }), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.515, 0.552, 0.28, 'z', 72), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.17, 0.26, 0.28, 'z', 40), 0, 0, gearZ[0]),
  ], group); // prettier-ignore
  p.anchors.push([idler[0], idler[1] + 0.58, gearZ[0]]);
}

/** Counter shaft, with the small gear that drives the axle cut into it. */
export function countershaft(p: Part, moving: RearDriveMoving): void {
  const group = onShaft(p, moving);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.finalPinion, 0.42, 18, 0.22), 0, 0, gearZ[1])], group);
  p.mesh('satin', [Kit.lathe(OUTLINE, 48, 'z')], group);
  p.anchors.push([idler[0], idler[1] + 0.28, gearZ[1]]);
}

/** Taper roller bearings of the counter shaft. */
export function counterbearings(p: Part, moving: RearDriveMoving): void {
  const group = onShaft(p, moving);
  for (const [z, side] of [
    [-1.24, -1],
    [-2.285, 1],
  ] as const) {
    const { cup, cone, rollers } = Kit.rollerBearing(0.135, 0.262, 0.14, z, side); // prettier-ignore
    p.mesh('steel', [cone, ...rollers], group);
    p.add('satin', Kit.at(cup, ...idler, 0));
  }
  p.anchors.push([idler[0], idler[1] + 0.26, -2.285]);
}
