import { Path } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { helicalGear, rollerBearing, spinner } from '../shapes';

export const LOCK = { z: -1.84, r: 0.4, slots: 10 } as const;

/** Counter shaft: the large gear takes the rotor's speed, the small one passes it on to the axle. */
export function reduction(p: Part, moving: ElectricMoving): void {
  const { idler, gears, gearZ } = dims;
  const group = (moving.idler = spinner(p, idler));
  const { wheel, finalPinion } = gears;
  p.mesh('steel', [
    Kit.at(helicalGear(wheel, 0.34, 22, 0.575), 0, 0, gearZ[0]),
    Kit.at(helicalGear(finalPinion, 0.42, 18, 0.22), 0, 0, gearZ[1]),
  ], group); // prettier-ignore
  // Thin web with holes between rim and hub
  const web = Kit.hole(Kit.poly(Kit.circle(72, 0.585)), 0, 0, 0.15);
  for (const [x, y] of Kit.circle(6, 0.4)) Kit.hole(web, x, y, 0.085);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.12, { bevel: 0.008, curve: 12 }), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.555, 0.592, 0.3, 'z', 72), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.15, 0.25, 0.3, 'z', 40), 0, 0, gearZ[0]),
    lockWheel(),
  ], group); // prettier-ignore
  const outline: Vec2[] = [
    [0, -2.6],
    [0.12, -2.6],
    [0.135, -2.585],
    [0.135, -2.42],
    [0.2, -2.41],
    [0.23, -2.38],
    [0.23, -1.94],
    [0.17, -1.92],
    [0.17, -1.37],
    [0.135, -1.36],
    [0.135, -1.19],
    [0.12, -1.175],
    [0, -1.175],
  ];
  p.mesh('satin', [Kit.lathe(outline, 44, 'z')], group);
  for (const [z, side] of [
    [-1.26, -1],
    [-2.5, 1],
  ] as const) {
    // prettier-ignore
    const { cup, cone, rollers } = rollerBearing(0.135, 0.27, 0.15, z, side);
    p.mesh('steel', [cone, ...rollers], group);
    p.add('satin', Kit.at(cup, ...idler, 0));
  }
  p.anchors.push([idler[0], idler[1] + 0.6, gearZ[0]], [...idler, gearZ[1]]);
}

/** Wheel with square slots that the parking pawl drops into. */
function lockWheel() {
  const { z, r, slots } = LOCK;
  const outline = Array.from({ length: slots }, (_, i): Vec2[] => {
    const at = (t: number, radius: number): Vec2 => {
      const a = ((i + t) / slots) * Math.PI * 2;
      return [Math.cos(a) * radius, Math.sin(a) * radius];
    };
    return [at(-0.2, r - 0.075), at(0.2, r - 0.075), at(0.25, r - 0.01), at(0.29, r), at(0.5, r), at(0.71, r), at(0.75, r - 0.01)]; // prettier-ignore
  }).flat();
  const shape = Kit.poly(outline);
  const bore = new Path();
  bore.absarc(0, 0, 0.16, 0, Math.PI * 2, true);
  shape.holes.push(bore);
  return Kit.at(Kit.ext(shape, 0.11, { bevel: 0.008 }), 0, 0, z);
}
