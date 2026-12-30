import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { helicalGear, spinner } from '../shapes';

/** Hollow rotor shaft with its balancing discs, and the first gear cut into its end. */
export function shaft(p: Part, moving: ElectricMoving): void {
  const { shaftR, stackZ, gears, gearZ } = dims;
  const group = (moving.shaft = spinner(p));
  const outline: Vec2[] = [
    [0.09, -2.02],
    [0.12, -2.02],
    [0.135, -2.0],
    [0.135, -1.85],
    [0.17, -1.84],
    [0.17, -1.76],
    [0.2, -1.75],
    [0.2, -1.38],
    [0.175, -1.36],
    [0.175, -1.17],
    [0.215, -1.16],
    [0.215, -0.84],
    [shaftR, -0.82],
    [shaftR, 0.82],
    [0.2, 0.84],
    [0.2, 1.1],
    [0.15, 1.11],
    [0.15, 1.3],
    [0.12, 1.31],
    [0.12, 1.46],
    [0.11, 1.47],
    [0.09, 1.47],
    [0.09, -2.02],
  ];
  p.mesh('satin', [Kit.lathe(outline, 56, 'z')], group);
  p.mesh('steel', [Kit.at(helicalGear(gears.pinion, 0.34, -22, 0.19), 0, 0, gearZ[0])], group);
  // Discs that hold the core together. Small holes are drilled into their rims until the rotor runs true
  for (const side of [-1, 1]) {
    const disc = Kit.hole(Kit.poly(Kit.circle(96, 0.725)), 0, 0, shaftR);
    for (const [x, y] of Kit.circle(8, 0.4, Math.PI / 8)) Kit.hole(disc, x, y, 0.05);
    for (const [x, y] of Kit.circle(24, 0.665).slice(2, side > 0 ? 5 : 4)) Kit.hole(disc, x, y, 0.028);
    p.mesh('alu', [Kit.at(Kit.ext(disc, 0.055, { bevel: 0.008, curve: 10 }), 0, 0, side * (stackZ + 0.03))], group);
    p.mesh('steel', [Kit.at(Kit.ring(shaftR - 0.01, 0.31, 0.06, 'z', 40), 0, 0, side * (stackZ + 0.085))], group);
  }
  // Holes that throw oil onto the ends of the windings
  for (const z of [-0.98, 0.98])
    for (const [x, y] of Kit.circle(4, z < 0 ? 0.216 : 0.201))
      p.mesh('dark', [Kit.aim(Kit.cyl(0.018, 0.004, 'y', 12, 0), [x, y, z], [x, y, 0])], group);
  p.anchors.push([0, 0.2, 1.0], [0, 0.22, -1.56]);
}
