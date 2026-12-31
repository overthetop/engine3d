import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { LOG, PLENUM } from '../shapes';
import { CASE_Z } from './timingcase';

const { x: PX, y: PY, to: JOINT } = PLENUM;
/** Middle of the housing in which exhaust and fresh air meet, and of the vacuum capsule on top. */
export const MIXER = { x: PX, y: PY, z: JOINT + 0.36 };
export const EGR_CAN = { x: PX, y: PY + 0.5, z: MIXER.z + 0.06 };
/** Cooler across the front of the engine. */
const COOLER = { y: 2.86, z: CASE_Z + 0.26, half: 0.42 };

/** Leads some of the exhaust around the front, through a cooler, and back into the intake air. */
export function egr(p: Part): void {
  const { y, z, half } = COOLER;
  // Cooler: exhaust runs through flat pipes, and coolant flows around them
  p.add('satin', Kit.at(Kit.box(half * 2, 0.27, 0.27, 0.03), 0, y, z));
  for (let i = 0; i < 6; i++) p.add('satin', Kit.at(Kit.box(0.03, 0.29, 0.29, 0.008), -0.3 + i * 0.12, y, z));
  for (const side of [-1, 1]) {
    p.add('forged', Kit.at(Kit.ext(Kit.rect(0.36, 0.36, 0.08), 0.035, { bevel: 0.006 }).rotateY(Math.PI / 2), side * half, y, z)); // prettier-ignore
    for (const a of [-1, 1]) for (const b of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035, 'x'), side * (half + 0.03), y + a * 0.135, z + b * 0.135)); // prettier-ignore
    // Coolant in and out
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.1, 'z', 18), side * 0.24, y - 0.06, z + 0.17), Kit.at(Kit.ring(0.045, 0.06, 0.02, 'z', 18), side * 0.24, y - 0.06, z + 0.22)); // prettier-ignore
    // Feet on the timing case
    p.add('forged', Kit.at(Kit.box(0.09, 0.09, 0.16, 0.012), side * 0.3, y - 0.12, CASE_Z + 0.07));
  }
  // Hot pipe from the front of the manifold, with bellows
  const hot: Vec3[] = [[LOG.x, LOG.y, 1.5], [LOG.x - 0.02, LOG.y + 0.02, 1.72], [LOG.x - 0.03, LOG.y + 0.05, 2.1], [LOG.x - 0.02, y, 2.44], [-0.88, y, z - 0.04], [-0.68, y, z], [-half - 0.02, y, z]]; // prettier-ignore
  p.add('blued', Kit.tube(hot, 0.075, 50, 18));
  for (let i = 0; i < 7; i++) p.add('blued', Kit.at(Kit.torus(0.078, 0.017, 'z', 26, 8), LOG.x - 0.028, LOG.y + 0.035, 1.84 + i * 0.036)); // prettier-ignore
  // Cooled gas on to the valve
  p.add('satin', Kit.tube([[half + 0.02, y, z], [0.62, y, z], [0.8, y + 0.02, z - 0.04], [0.98, PY - 0.03, z - 0.24], [1.02, PY, MIXER.z + 0.12], [1.12, PY, MIXER.z + 0.04]], 0.075, 40, 18)); // prettier-ignore
  valve(p);
  p.anchors.push([0, y, z], [MIXER.x, MIXER.y, MIXER.z]);
}

/** Housing on the front of the manifold: the valve in the middle lets the exhaust into the stream of fresh air. */
function valve(p: Part): void {
  const { x, y, z } = MIXER;
  const front = z + 0.36;
  p.add('diecast', Kit.at(Kit.ext(Kit.rect(0.5, 0.54, 0.12), 0.05, { bevel: 0.008 }), x, y, JOINT + 0.052));
  for (const a of [-1, 1]) for (const b of [-1, 1]) p.add('zinc', Kit.boltAt(0.03, 0.04, x + a * 0.2, y + b * 0.22, JOINT + 0.078, Math.PI / 2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0.17, -0.3], [0.21, -0.3], [0.25, -0.2], [0.25, 0.16], [0.2, 0.24], [0.2, 0.36], [0.17, 0.36], [0.17, -0.3]], 40, 'z'), x, y, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.2, 'x', 26), x - 0.22, y, z + 0.06), Kit.at(Kit.cyl(0.13, 0.26, 'y', 28), x, y + 0.27, z + 0.06)); // prettier-ignore
  // Capsule that lifts the valve when vacuum reaches it
  const can = Kit.lathe([[0, 0], [0.09, 0], [0.12, 0.03], [0.2, 0.05], [0.215, 0.07], [0.2, 0.09], [0.18, 0.17], [0.05, 0.2], [0, 0.2]], 38); // prettier-ignore
  p.add('zinc', Kit.at(can, EGR_CAN.x, EGR_CAN.y - 0.1, EGR_CAN.z));
  p.add('brass', Kit.at(Kit.cyl(0.02, 0.1, 'y', 10), EGR_CAN.x + 0.06, EGR_CAN.y + 0.13, EGR_CAN.z));
  p.mesh('steel', [Kit.at(Kit.cyl(0.022, 0.5, 'y', 12), x, y + 0.16, z + 0.06), Kit.at(Kit.cyl(0.1, 0.03, 'y', 24), x, y - 0.06, z + 0.06)], p.addHidden()); // prettier-ignore
  // Hose from the charge air cooler
  p.add('zinc', Kit.at(Kit.ring(0.232, 0.246, 0.05, 'z', 40), x, y, front - 0.03));
  p.add('rubber', Kit.tube([[x, y, front - 0.08], [x, y, front + 0.1], [x + 0.04, y - 0.08, front + 0.3], [x + 0.12, y - 0.32, front + 0.42], [x + 0.18, y - 0.62, front + 0.42]], 0.23, 34, 26)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.2, 0.008, 'y', 28, 0), [x + 0.1805, y - 0.623, front + 0.4195], [0.2, -1, -0.03]));
}
