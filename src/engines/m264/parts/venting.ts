import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { PLENUM } from '../shapes';
import { TOP_Y } from './cover';

/** The oil separator lies flat against the block below the intake manifold: its middle and its size. */
const BOX = { x: 0.95, y: 1.5, z: 1.1, d: 0.34, h: 0.84, w: 0.76 };
/** Valve on the separator for the way at part load. */
export const VENT_VALVE: Vec3 = [BOX.x + 0.2, BOX.y + 0.3, BOX.z - 0.1];
/** Heater in the line for full load. */
export const VENT_HEATER: Vec3 = [-0.66, TOP_Y + 0.17, 1.44];
/** Valve that lets fuel vapor from the tank into the intake. */
export const PURGE: Vec3 = [1.44, 2.14, 0.45];

/** Labyrinth of plastic in which the oil mist from the crankcase settles and runs back. */
export function separator(p: Part): void {
  const { x, y, z, d, h, w } = BOX;
  p.add('plastic', Kit.at(Kit.box(d, h, w, 0.03), x, y, z), Kit.at(Kit.box(0.03, h + 0.07, w + 0.07, 0.01), x + 0.04, y, z)); // prettier-ignore
  for (let i = 0; i < 4; i++) p.add('plastic', Kit.at(Kit.box(0.03, 0.03, w - 0.12, 0.006), x + d / 2 + 0.005, y - 0.32 + i * 0.14, z)); // prettier-ignore
  for (const dz of [-0.24, 0, 0.24]) p.add('plastic', Kit.at(Kit.box(0.03, 0.44, 0.03, 0.006), x + d / 2 + 0.006, y - 0.13, z + dz)); // prettier-ignore
  for (const dy of [-0.39, 0.39]) for (const dz of [-0.35, 0.35]) p.add('zinc', Kit.boltAt(0.026, 0.035, x + 0.055, y + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  const [vx, vy, vz] = VENT_VALVE;
  p.add('black', Kit.at(Kit.cyl(0.085, 0.14, 'x', 18), vx, vy, vz));
  // Neck on top, and the line to the intake manifold
  p.add('plastic', Kit.at(Kit.ring(0.05, 0.075, 0.1, 'y', 18), x + 0.02, y + h / 2 + 0.04, z + 0.2));
  p.anchors.push([x + d / 2, y, z]);
}

/** Hoses for the blow-by gas: at part load into the manifold, at full load into the pipe before the turbocharger. */
export function breather(p: Part): void {
  const { x, y, z, h } = BOX;
  const hose = (points: Vec3[], r: number, seg: number) => p.add('rubber', Kit.tube(points, r, seg, 14));
  hose([[x + 0.02, y + h / 2 + 0.06, z + 0.2], [x + 0.03, y + h / 2 + 0.2, z + 0.22], [1.14, 2.18, z + 0.24], [PLENUM.x - 0.1, 2.2, z + 0.2], [PLENUM.x - 0.04, PLENUM.y - 0.33, z + 0.18]], 0.055, 26); // prettier-ignore
  // From the cover over its front edge into the air pipe
  const [hx, hy, hz] = VENT_HEATER;
  p.add('plastic', Kit.at(Kit.lathe([[0, -0.15], [0.1, -0.15], [0.1, -0.1], [0.07, -0.09], [0.07, 0.03], [0, 0.03]], 20), hx, hy, hz)); // prettier-ignore
  hose([[hx, hy, hz], [hx, hy + 0.1, hz + 0.1], [hx, hy + 0.2, 1.9], [hx - 0.01, hy + 0.18, 2.45], [hx - 0.03, hy + 0.06, 2.84], [hx - 0.04, 3.84, 3.02]], 0.06, 40); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.17, 0.13, 0.15, 0.015), hx, hy + 0.05, hz + 0.1));
  p.add('zinc', Kit.at(Kit.ring(0.061, 0.072, 0.03, 'z', 18, 0), hx - 0.01, hy + 0.205, 2.1));
  p.anchors.push([1.14, 2.18, z + 0.24], [hx, hy + 0.07, 1.9]);
}

/** Solenoid valve with a thin hose to the manifold. The line from the charcoal filter arrives from the rear. */
export function purgevalve(p: Part): void {
  const [x, y, z] = PURGE;
  p.add(
    'black',
    Kit.at(Kit.cyl(0.075, 0.24, 'z', 18), x, y, z),
    Kit.at(Kit.box(0.1, 0.1, 0.12, 0.012), x + 0.07, y + 0.04, z),
  );
  p.add('forged', Kit.at(Kit.box(0.04, 0.14, 0.08, 0.006), x - 0.06, y + 0.1, z));
  p.add('black', Kit.at(Kit.cyl(0.028, 0.14, 'z', 12), x, y, z + 0.17), Kit.at(Kit.cyl(0.028, 0.14, 'z', 12), x, y, z - 0.17)); // prettier-ignore
  p.add('plastic', Kit.tube([[x, y, z + 0.18], [x, y + 0.01, z + 0.32], [x + 0.03, y + 0.08, z + 0.42], [x + 0.06, y + 0.2, z + 0.44]], 0.034, 18, 10)); // prettier-ignore
  p.add('plastic', Kit.tube([[x, y, z - 0.18], [x, y, z - 0.5], [x + 0.05, y - 0.02, -0.7], [x + 0.06, y, -1.3], [x, y + 0.02, -1.7], [x - 0.1, y + 0.02, -2.0]], 0.034, 44, 10)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.026, 0.008, 'y', 12, 0), [x - 0.1, y + 0.02, -2.003], [-0.3, 0, -1]));
  p.anchors.push([x, y, z]);
}
