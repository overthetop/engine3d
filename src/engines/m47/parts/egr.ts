import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { CASE_Z } from '../case';
import { LOG, PLENUM } from '../shapes';
import { vacuumHose, vacuumValve } from '../vacuum';

const { x: PX, y: PY, to: JOINT } = PLENUM;
/** Middle of the housing in which exhaust and fresh air meet, and its front end. */
const MIXER = { x: PX, y: PY, z: JOINT + 0.36 };
export const VALVE_FRONT: Vec3 = [PX, PY, MIXER.z + 0.36];
/** Vacuum capsule below the housing, and the electric valve that feeds it, on the housing of the oil filter. */
const CAN = { x: PX, y: PY - 0.42, z: MIXER.z + 0.06 };
export const EGR_VALVE: Vec3 = [1.4, 1.84, 0.42];
/** Cooler across the front of the engine. */
const COOLER = { y: 2.86, z: CASE_Z + 0.26, half: 0.42 };

/** Cools the exhaust with coolant on its way to the intake. A thermostat of its own lets the coolant through. */
export function egrcooler(p: Part): void {
  const { y, z, half } = COOLER;
  p.add('satin', Kit.at(Kit.box(half * 2, 0.27, 0.27, 0.03), 0, y, z));
  for (let i = 0; i < 6; i++) p.add('satin', Kit.at(Kit.box(0.03, 0.29, 0.29, 0.008), -0.3 + i * 0.12, y, z));
  for (const side of [-1, 1]) {
    p.add('forged', Kit.at(Kit.ext(Kit.rect(0.36, 0.36, 0.08), 0.035, { bevel: 0.006 }).rotateY(Math.PI / 2), side * half, y, z)); // prettier-ignore
    for (const a of [-1, 1]) for (const b of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035, 'x'), side * (half + 0.03), y + a * 0.135, z + b * 0.135)); // prettier-ignore
    // Feet on the front of the head
    p.add('forged', Kit.at(Kit.box(0.09, 0.09, 0.16, 0.012), side * 0.3, y - 0.12, CASE_Z + 0.07));
  }
  // Hot pipe from the front of the manifold, with bellows
  const hot: Vec3[] = [[LOG.x, LOG.y, 1.5], [LOG.x - 0.02, LOG.y + 0.02, 1.72], [LOG.x - 0.03, LOG.y + 0.05, 2.1], [LOG.x - 0.02, y, 2.44], [-0.88, y, z - 0.04], [-0.68, y, z], [-half - 0.02, y, z]]; // prettier-ignore
  p.add('blued', Kit.tube(hot, 0.075, 50, 16));
  for (let i = 0; i < 7; i++) p.add('blued', Kit.at(Kit.torus(0.078, 0.017, 'z', 18, 5), LOG.x - 0.028, LOG.y + 0.035, 1.84 + i * 0.036)); // prettier-ignore
  // Thermostat for the coolant on top, with the screw that lets the air out
  const [tx, ty] = [0.2, y + 0.25];
  p.add('diecast', Kit.at(Kit.cyl(0.075, 0.12, 'y', 20), tx - 0.1, y + 0.18, z));
  p.add('diecast', Kit.at(Kit.cyl(0.095, 0.44, 'x', 26, 0.012), tx, ty, z), Kit.at(Kit.cyl(0.05, 0.1, 'x', 18), tx + 0.26, ty, z)); // prettier-ignore
  p.add('brass', Kit.at(Kit.cyl(0.035, 0.07, 'y', 14), tx - 0.12, ty + 0.12, z));
  p.add('dark', Kit.at(Kit.box(0.05, 0.004, 0.01, 0), tx - 0.12, ty + 0.156, z));
  p.add('rubber', Kit.tube([[tx + 0.26, ty, z], [tx + 0.4, ty, z + 0.02], [tx + 0.48, ty - 0.08, z + 0.05], [tx + 0.48, ty - 0.3, z + 0.03], [tx + 0.44, y - 0.36, z - 0.02]], 0.062, 22, 12)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.05, 0.12, 'y', 18), -0.24, y - 0.18, z));
  p.anchors.push([0, y, z], [tx, ty, z], [LOG.x, LOG.y, 1.8]);
}

/** Housing on the front of the manifold. The valve in it lets cooled exhaust into the stream of fresh air. */
export function egrvalve(p: Part): void {
  const { x, y, z } = MIXER;
  p.add('diecast', Kit.at(Kit.ext(Kit.rect(0.5, 0.54, 0.12), 0.05, { bevel: 0.008 }), x, y, JOINT + 0.052));
  for (const a of [-1, 1]) for (const b of [-1, 1]) p.add('zinc', Kit.boltAt(0.03, 0.04, x + a * 0.2, y + b * 0.22, JOINT + 0.078, Math.PI / 2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0.17, -0.3], [0.21, -0.3], [0.25, -0.2], [0.25, 0.16], [0.2, 0.24], [0.2, 0.36], [0.17, 0.36], [0.17, -0.3]], 40, 'z'), x, y, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.2, 'y', 26), x, y + 0.3, z + 0.06), Kit.at(Kit.cyl(0.13, 0.2, 'y', 28), x, y - 0.27, z + 0.06)); // prettier-ignore
  // Capsule that lifts the valve when vacuum reaches it
  const can = Kit.lathe([[0, 0], [0.09, 0], [0.12, 0.03], [0.2, 0.05], [0.215, 0.07], [0.2, 0.09], [0.18, 0.17], [0.05, 0.2], [0, 0.2]], 38); // prettier-ignore
  p.add('zinc', Kit.at(can, CAN.x, CAN.y + 0.06, CAN.z, Math.PI));
  p.add('brass', Kit.at(Kit.cyl(0.02, 0.1, 'y', 10), CAN.x, CAN.y - 0.18, CAN.z));
  p.mesh('steel', [Kit.at(Kit.cyl(0.022, 0.5, 'y', 12), x, y - 0.16, z + 0.06), Kit.at(Kit.cyl(0.1, 0.03, 'y', 24), x, y + 0.14, z + 0.06)], p.addHidden()); // prettier-ignore
  // Pipe from the cooler with a clamp at each end
  const { half, y: from, z: front } = COOLER;
  p.add('satin', Kit.tube([[half + 0.02, from, front], [0.6, from + 0.02, front], [0.8, from + 0.16, front - 0.06], [0.95, 3.32, front - 0.3], [1.06, 3.5, front - 0.52], [1.18, 3.52, MIXER.z + 0.07], [x, 3.42, MIXER.z + 0.06], [x, 3.34, MIXER.z + 0.06]], 0.075, 44, 16)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.076, 0.094, 0.05, 'x', 22), half + 0.07, from, front), Kit.at(Kit.ring(0.076, 0.094, 0.05, 'y', 22), x, 3.38, MIXER.z + 0.06)); // prettier-ignore
  // Electric valve, clipped to the housing of the oil filter, and its hoses
  vacuumValve(p, EGR_VALVE, 1);
  const [vx, vy, vz] = [EGR_VALVE[0] + 0.1, EGR_VALVE[1] + 0.17, EGR_VALVE[2]];
  vacuumHose(p, [[vx, vy, vz + 0.035], [vx, vy + 0.14, vz + 0.1], [vx + 0.08, vy + 0.24, vz + 0.6], [vx + 0.02, vy + 0.24, 1.6], [CAN.x + 0.04, CAN.y - 0.32, CAN.z - 0.06], [CAN.x, CAN.y - 0.3, CAN.z], [CAN.x, CAN.y - 0.22, CAN.z]]); // prettier-ignore
  vacuumHose(p, [[vx, vy, vz - 0.035], [vx, vy + 0.14, vz - 0.1], [vx + 0.08, vy + 0.4, vz - 0.3], [1.66, 2.6, -0.4], [1.62, 2.96, -0.5]]); // prettier-ignore
  p.anchors.push([x, y, z], [CAN.x, CAN.y, CAN.z]);
}
