import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { type M264Moving, turning } from '../moving';
import { BELT_Z, COOLANT_PUMP, PUMP_RATIO } from './accessory';
import { CASE_Z } from './timingcase';

const [X, Y] = COOLANT_PUMP;
/** Middle of the thermostat housing, on the intake side of the head. */
export const THERMOSTAT: Vec3 = [1.18, 1.72, -0.15];

/** Plate with the seal and the bearing of the shaft. It closes the pocket in the timing cover. */
export function coolantpump(p: Part): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, X, Y, z);
  p.add('diecast', put(Kit.lathe([[0.075, -0.02], [0.345, -0.02], [0.35, -0.01], [0.35, 0.03], [0.2, 0.045], [0.15, 0.08], [0.13, 0.15], [0.075, 0.15], [0.075, -0.02]], 34, 'z'), CASE_Z + 0.056)); // prettier-ignore
  p.add('rubber', put(Kit.torus(0.285, 0.012, 'z', 32, 6), CASE_Z + 0.036));
  p.add('zinc', Kit.boltsOn(Kit.circle(7, 0.312, 0.2), CASE_Z + 0.082, 1, 0.026).map((g) => Kit.at(g, X, Y, 0))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(7, 0.2, 0.65)) p.add('diecast', Kit.at(Kit.box(0.16, 0.018, 0.06, 0.004), X + dx, Y + dy, CASE_Z + 0.115, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  p.anchors.push([X, Y + 0.25, CASE_Z + 0.08]);
}

/** Shaft with the wheel that throws the coolant outward, and the pulley for the ribbed belt. */
export function pumpwheel(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(X, Y), PUMP_RATIO);
  const at = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, 0, 0, z);
  p.mesh('steel', [at(Kit.cyl(0.05, 0.42, 'z', 14), 2.53)], spin);
  // Wheel with curved vanes, in the pocket of the timing cover
  p.mesh('plastic', [at(Kit.ring(0.05, 0.22, 0.016, 'z', 28), 2.425), at(Kit.lathe([[0.04, -0.05], [0.1, 0.05], [0.04, 0.05]], 16, 'z'), 2.37), ...Kit.circle(8, 0.14).map(([dx, dy]) => Kit.at(Kit.box(0.17, 0.014, 0.08, 0.002), dx, dy, 2.38, 0, 0, Math.atan2(dy, dx) + 0.6))], spin); // prettier-ignore
  const rim = Kit.lathe([[0.27, -0.1], [0.33, -0.1], [0.33, -0.088], ...Array.from({ length: 6 }, (_, k) => [[0.31, -0.085 + k * 0.0283], [0.294, -0.0708 + k * 0.0283]] as const).flat(), [0.33, 0.088], [0.33, 0.1], [0.27, 0.1], [0.27, -0.1]], 32, 'z'); // prettier-ignore
  const web = Kit.poly(Kit.circle(40, 0.275));
  for (const [x, y] of Kit.circle(4, 0.19, 0.4)) Kit.hole(web, x, y, 0.045);
  p.mesh('satin', [at(rim, BELT_Z), at(Kit.ext(web, 0.025, { bevel: 0.004, curve: 6 }), BELT_Z + 0.03)], spin);
  p.mesh('bolt', Kit.circle(4, 0.1, 0.4 + Math.PI / 4).map(([dx, dy]) => Kit.at(Kit.hex(0.03, 0.03, 'z'), dx, dy, BELT_Z + 0.055)), spin); // prettier-ignore
  p.anchors.push([X, Y, BELT_Z]);
}

/** Housing with a wax element that an electric heater can open early, and a slide that turns. */
export function thermostat(p: Part): void {
  const [x, y, z] = THERMOSTAT;
  const put = (g: ReturnType<typeof Kit.cyl>, dx = 0, dy = 0, dz = 0) => Kit.at(g, x + dx, y + dy, z + dz);
  p.add('plastic', put(Kit.lathe([[0, -0.24], [0.16, -0.24], [0.18, -0.22], [0.18, 0.18], [0.22, 0.19], [0.22, 0.23], [0.16, 0.25], [0, 0.25]], 28, 'z'))); // prettier-ignore
  p.add('plastic', put(Kit.box(0.3, 0.34, 0.3, 0.03), -0.18));
  p.add('plastic', put(Kit.box(0.05, 0.5, 0.46, 0.02), -0.37));
  for (const dy of [-0.2, 0.2]) for (const dz of [-0.18, 0.18]) p.add('zinc', Kit.boltAt(0.03, 0.04, x - 0.345, y + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Necks to the radiator, and the small one to the heater
  p.add('plastic', put(Kit.ring(0.11, 0.14, 0.26, 'x', 24), 0.27, 0.02, 0.02), put(Kit.ring(0.135, 0.158, 0.04, 'x', 24), 0.37, 0.02, 0.02)); // prettier-ignore
  p.add('dark', put(Kit.cyl(0.108, 0.01, 'x', 18, 0), 0.385, 0.02, 0.02));
  p.add('plastic', put(Kit.ring(0.05, 0.07, 0.18, 'y', 18), 0.02, 0.24, -0.12));
  p.add('dark', put(Kit.cyl(0.05, 0.008, 'y', 14, 0), 0.02, 0.325, -0.12));
  for (const [dx, dy] of Kit.circle(3, 0.2, 0.6))
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, z + 0.25));
  // Plug of the heater
  p.add('black', put(Kit.box(0.12, 0.08, 0.12, 0.012), 0, 0, 0.3));
  p.anchors.push([x, y, z]);
}

/** Pipes along the intake side: one feeds the pump, one the oil cooler. */
export function coolantpipes(p: Part): void {
  const [x, y, z] = THERMOSTAT;
  const clamp = (at: Vec3, axis: Vec3, r: number) => p.add('zinc', Kit.aim(Kit.ring(r, r + 0.012, 0.04, 'y', 20, 0), at, axis)); // prettier-ignore
  p.add('plastic', Kit.tube([[x - 0.05, y - 0.1, z + 0.14], [x - 0.08, y - 0.3, z + 0.32], [1.04, 1.16, 0.42], [1.04, 0.94, 0.66], [1.03, 0.9, 1.1], [1.02, 0.9, 1.6], [1.0, 0.92, 2.0]], 0.085, 60, 16)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(0.085, 0.14, 0.05, 'z', 20), 1.0, 0.92, 1.96));
  p.add('rubber', Kit.tube([[x + 0.06, y - 0.12, z - 0.05], [x + 0.08, y - 0.26, z - 0.1], [x + 0.14, 1.34, -0.28], [1.34, 1.18, -0.28]], 0.055, 24, 14)); // prettier-ignore
  p.add('rubber', Kit.tube([[1.34, 0.82, -0.56], [1.42, 0.82, -0.6], [1.45, 0.9, -0.78], [1.4, 1.2, -1.0], [1.28, 1.42, -1.3], [1.12, 1.5, -1.66], [1.05, 1.5, -1.9], [1.0, 1.52, -2.1]], 0.055, 46, 14)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.046, 0.008, 'y', 14, 0), [0.999, 1.5205, -2.102], [-0.24, 0.1, -1]));
  clamp([x + 0.07, y - 0.2, z - 0.07], [0.05, -1, -0.2], 0.056);
  clamp([1.41, 0.815, -0.585], [0.9, 0.05, -0.4], 0.056);
  for (const pz of [0.9, 1.6]) p.add('zinc', Kit.at(Kit.box(0.2, 0.02, 0.06, 0.005), 0.92, 0.8, pz), Kit.boltAt(0.024, 0.03, 0.9, 0.81, pz)); // prettier-ignore
  p.anchors.push([1.03, 0.9, 1.2], [1.4, 1.2, -1.0]);
}
