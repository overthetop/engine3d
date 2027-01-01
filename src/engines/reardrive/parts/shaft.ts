import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type RearDriveMoving, turnWith } from '../moving';

const BORE = 0.1;

const { shaftR, stackZ, gears, gearZ } = dims;

/** Hollow rotor shaft with the first gear cut into its end. */
export function shaft(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'rotor', p.addGroup());
  const outline: Vec2[] = [
    [BORE, -1.9],
    [0.122, -1.9],
    [0.135, -1.885],
    [0.135, -1.74],
    [0.17, -1.73],
    [0.17, -1.69],
    [0.2, -1.68],
    [0.2, -1.33],
    [0.175, -1.32],
    [0.175, -1.15],
    [0.23, -1.14],
    [0.23, -0.86],
    [0.3, -0.8],
    [shaftR, -0.79],
    [shaftR, 0.79],
    [0.3, 0.8],
    [0.22, 0.87],
    [0.22, 1.11],
    [0.15, 1.12],
    [0.15, 1.3],
    [0.12, 1.31],
    [0.12, 1.46],
    [0.11, 1.47],
    [BORE, 1.47],
    [BORE, -1.9],
  ];
  p.mesh('satin', [Kit.lathe(outline, 64, 'z')], group);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.pinion, 0.32, -22, 0.19), 0, 0, gearZ[0])], group);
  // Holes that throw oil onto the ends of the windings
  for (const z of [-0.98, 0.98])
    for (const [x, y] of Kit.circle(6, z < 0 ? 0.231 : 0.221))
      p.mesh('dark', [Kit.aim(Kit.cyl(0.018, 0.004, 'y', 12, 0), [x, y, z], [x, y, 0])], group);
  p.anchors.push([0, 0.22, 1.0], [0, 0.23, -1.5]);
}

/** Discs that hold the core together. Small holes are drilled into their rims until the rotor runs true. */
export function endplates(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'rotor', p.addGroup());
  for (const side of [-1, 1]) {
    const disc = Kit.hole(Kit.poly(Kit.circle(96, 0.73)), 0, 0, shaftR);
    for (const [x, y] of Kit.circle(6, 0.52, Math.PI / 6)) Kit.hole(disc, x, y, 0.045);
    for (const [x, y] of Kit.circle(30, 0.675).slice(2, side > 0 ? 6 : 4)) Kit.hole(disc, x, y, 0.024);
    p.mesh('alu', [Kit.at(Kit.ext(disc, 0.05, { bevel: 0.008, curve: 10 }), 0, 0, side * (stackZ + 0.028))], group);
    p.mesh('alu', [Kit.at(Kit.ring(0.61, 0.635, 0.03, 'z', 72), 0, 0, side * (stackZ + 0.06))], group);
    p.mesh('steel', [Kit.at(Kit.ring(shaftR - 0.01, 0.42, 0.05, 'z', 48), 0, 0, side * (stackZ + 0.077))], group);
  }
  p.anchors.push([0, 0.7, stackZ + 0.05], [0, 0.7, -stackZ - 0.05]);
}
