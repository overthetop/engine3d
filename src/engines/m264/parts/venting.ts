import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { PLENUM, boltAt, box } from '../shapes';
import { FILLER, TOP_Y } from './cover';

/** The oil separator closes a large opening in the side of the block: its outer face, and the outline of its flange in z and y. */
const FACE = 1.16;
const EDGE: readonly Vec2[] = [[-0.12, 0.98], [0.62, 0.98], [0.9, 1.16], [1.44, 1.28], [1.56, 1.42], [1.56, 1.98], [1.46, 2.06], [0.76, 2.06], [0.66, 1.94], [0.14, 1.9], [-0.12, 1.7]]; // prettier-ignore
/** Valve on the separator for the way at part load. */
export const VENT_VALVE: Vec3 = [FACE + 0.06, 1.66, 1.12];
/** Heater in the line for full load. */
export const VENT_HEATER: Vec3 = [-0.66, TOP_Y + 0.17, 1.5];
/** Valve that lets fuel vapor from the tank into the intake. It hangs on the rear of the block. */
export const PURGE: Vec3 = [1.72, 1.62, -1.9];

/** Labyrinth of plastic in which the oil mist from the crankcase settles and runs back. */
export function separator(p: Part): void {
  const side = (outline: readonly Vec2[], x0: number, x1: number, bevel: number) => Kit.at(Kit.ext(Kit.poly(outline.map(([z, y]): Vec2 => [-z, y]).toReversed()), x1 - x0, { bevel, curve: 2, round: 2 }).rotateY(Math.PI / 2), (x0 + x1) / 2); // prettier-ignore
  const inner = Kit.inset(EDGE, 0.1);
  p.add('black', side(EDGE, 0.76, 0.84, 0.012), side(inner, 0.8, FACE, 0.05));
  for (const [z, y] of Kit.along(Kit.inset(EDGE, 0.045), 0.42)) {
    p.add('black', Kit.at(Kit.cyl(0.06, 0.1, 'x', 10), 0.83, y, z));
    p.add('zinc', boltAt(0.034, 0.045, 0.885, y, z, 0, 0, -Math.PI / 2));
  }
  for (const [y, z, long] of [[1.18, 0.28, 0.6], [1.42, 0.5, 1.0], [1.72, 0.7, 1.1], [1.88, 1.1, 0.6]]) p.add('black', Kit.at(box(0.04, 0.035, long, 0.008), FACE + 0.005, y, z)); // prettier-ignore
  for (const [z, y, tall] of [[0.1, 1.4, 0.7], [0.45, 1.44, 0.8], [0.8, 1.6, 0.6], [1.36, 1.68, 0.5]]) p.add('black', Kit.at(box(0.04, tall, 0.035, 0.008), FACE + 0.005, y, z)); // prettier-ignore
  const [vx, vy, vz] = VENT_VALVE;
  p.add('black', Kit.at(Kit.cyl(0.11, 0.12, 'x', 14), vx, vy, vz));
  // Necks for the two hoses
  p.add('black', Kit.at(Kit.ring(0.05, 0.08, 0.16, 'z', 12), 1.02, 1.64, -0.1), Kit.at(Kit.ring(0.05, 0.075, 0.12, 'y', 12), 1.0, 2.0, 1.3)); // prettier-ignore
  p.anchors.push([FACE, 1.5, 0.5]);
}

/** Hoses for the blow-by gas: one links crankcase and oil filler, one feeds the manifold, one the pipe before the turbocharger. */
export function breather(p: Part): void {
  const hose = (points: Vec3[], r: number, seg: number) => p.add('rubber', Kit.tube(points, r, seg, 14));
  hose([[1.0, 2.04, 1.3], [1.02, 2.2, 1.31], [1.14, 2.34, 1.5], [1.5, 2.38, 1.72], [1.78, 2.42, 1.6], [PLENUM.x - 0.22, 2.44, 1.36]], 0.058, 30); // prettier-ignore
  // Corrugated hose from the filler back and down around the rear runner
  const [fx, , fz] = FILLER;
  const way: Vec3[] = [[fx + 0.2, 4.04, fz - 0.1], [1.04, 4.04, 0.36], [1.16, 4.0, -0.3], [1.28, 3.92, -1.1], [1.37, 3.66, -1.56], [1.37, 3.2, -1.82], [1.28, 2.6, -1.92], [1.16, 2.16, -1.72], [1.08, 1.84, -1.2], [1.03, 1.66, -0.6], [1.02, 1.64, -0.1]]; // prettier-ignore
  p.add('plastic', Kit.conduit(way, 0.088, 0.075, 9));
  // From the cover over its front edge into the air pipe
  const [hx, hy, hz] = VENT_HEATER;
  p.add('plastic', Kit.at(Kit.lathe([[0, -0.15], [0.1, -0.15], [0.1, -0.1], [0.07, -0.09], [0.07, 0.03], [0, 0.03]], 20), hx, hy, hz)); // prettier-ignore
  hose([[hx, hy, hz], [hx, hy + 0.1, hz + 0.08], [hx - 0.02, hy + 0.27, 1.9], [hx - 0.04, hy + 0.28, 2.4], [hx - 0.06, hy + 0.14, 2.9], [hx - 0.08, 3.8, 3.3]], 0.065, 40); // prettier-ignore
  p.add('black', Kit.at(box(0.17, 0.13, 0.15, 0.015), hx, hy + 0.05, hz + 0.08));
  p.add('zinc', Kit.at(Kit.ring(0.066, 0.078, 0.03, 'z', 12, 0), hx - 0.03, hy + 0.285, 2.14));
  p.anchors.push([1.18, 3.98, -0.6], [1.14, 2.34, 1.5], [hx, hy + 0.2, 1.9]);
}

/** Solenoid valve on the rear of the block. Its line from the charcoal filter arrives from behind. */
export function purgevalve(p: Part): void {
  const [x, y, z] = PURGE;
  p.add('black', Kit.at(Kit.lathe([[0, -0.16], [0.13, -0.16], [0.2, -0.12], [0.2, -0.04], [0.16, -0.02], [0.16, 0.05], [0.2, 0.07], [0.2, 0.13], [0.1, 0.17], [0, 0.17]], 23), x, y, z)); // prettier-ignore
  p.add('black', Kit.at(box(0.12, 0.1, 0.12, 0.012), x + 0.2, y - 0.08, z), Kit.at(Kit.ring(0.03, 0.045, 0.14, 'y', 10), x, y + 0.23, z), Kit.at(Kit.ring(0.03, 0.045, 0.14, 'y', 10), x, y - 0.22, z)); // prettier-ignore
  p.add('forged', Kit.at(box(0.84, 0.03, 0.16, 0.008), x - 0.48, y - 0.02, z), Kit.at(box(0.03, 0.26, 0.2, 0.008), x - 0.9, y - 0.1, z)); // prettier-ignore
  p.add('zinc', boltAt(0.036, 0.045, x - 0.875, y - 0.12, z, 0, 0, -Math.PI / 2));
  p.add('plastic', Kit.tube([[x, y + 0.26, z], [x + 0.02, y + 0.46, z], [x + 0.12, y + 0.66, z + 0.02], [PLENUM.x - 0.1, PLENUM.y - 0.08, z + 0.1], [PLENUM.x, PLENUM.y, PLENUM.rear + 0.04]], 0.045, 19, 8)); // prettier-ignore
  p.add('satin', Kit.tube([[x, y - 0.26, z], [x, y - 0.5, z - 0.02], [x + 0.04, y - 0.72, z - 0.14], [x + 0.08, y - 0.94, z - 0.4], [x + 0.1, y - 1.1, z - 0.66]], 0.034, 19, 8)); // prettier-ignore
  p.add('black', Kit.aim(Kit.cyl(0.055, 0.1, 'y', 10), [x + 0.1, y - 1.1, z - 0.66], [0.05, -0.5, -0.85]));
  p.anchors.push([x + 0.1, y, z]);
}
