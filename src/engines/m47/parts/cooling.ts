import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { CASE_Z } from '../case';
import type { M47Moving } from '../moving';
import { BELT, grooved, hub, rimBolts } from './accessory';
import { COOLER } from './oilfilter';

const [X, Y] = BELT.pump;
/** Middle of the thermostat's housing, on the adapter above the pump. */
const THERMOSTAT = { x: -0.36, y: 2.4, z: CASE_Z + 0.16 } as const;

/** Coolant pump on the timing case, with its pulley, its wheel and the adapter for the thermostat. */
export function waterpump(p: Part, moving: M47Moving): void {
  p.add('satin', Kit.at(Kit.ring(0.26, 0.35, 0.008, 'z', 40, 0), X, Y, CASE_Z + 0.004));
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.34, 0], [0.34, 0.04], [0.3, 0.06], [0.28, 0.09], [0.12, 0.12], [0.1, 0.14], [0, 0.14]], 44, 'z'), X, Y, CASE_Z + 0.006)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(Kit.circle(6, 0.31, 0.3).map(([dx, dy]): Vec2 => [X + dx, Y + dy]), CASE_Z + 0.048, 1, 0.026)); // prettier-ignore
  // Channel up to the thermostat
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([[X - 0.2, Y + 0.16], [X + 0.2, Y + 0.16], [X + 0.2, 2.5], [X + 0.12, 2.6], [X - 0.16, 2.6], [X - 0.22, 2.5]]), 0.09, { bevel: 0.014 }), 0, 0, CASE_Z + 0.05)); // prettier-ignore
  const spin = turning(moving, p.addGroup(X, Y), BELT.crankR / BELT.pumpR);
  p.mesh('black', [grooved(BELT.pumpR, 0.4), hub(0.41)], spin);
  p.mesh('zinc', rimBolts(0.14, 4), spin);
  // Impeller behind the wall
  const inside = p.addHidden(spin);
  p.mesh('nylon', Kit.circle(7, 0.13).map(([dx, dy]) => Kit.at(Kit.box(0.17, 0.014, 0.08, 0.003), dx, dy, CASE_Z - 0.1, 0, 0, Math.atan2(dy, dx) + 0.6)), inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.34, 'z', 16), 0, 0, CASE_Z)], inside);
  p.anchors.push([X, Y, BELT.z]);
}

/** Housing with a wax valve. It opens the way to the radiator only when the coolant is warm. */
export function thermostat(p: Part): void {
  const { x, y, z } = THERMOSTAT;
  p.add('rubber', Kit.at(Kit.ring(0.13, 0.16, 0.012, 'z', 30, 0), x, y, z - 0.062));
  p.add('diecast', Kit.at(Kit.ext(Kit.rect(0.4, 0.38, 0.1), 0.05, { bevel: 0.01 }), x, y, z - 0.03));
  p.add('diecast', Kit.at(Kit.cyl(0.165, 0.46, 'x', 34, 0.02), x, y, z + 0.06));
  for (const [dx, dy] of [[-0.16, -0.15], [0.16, -0.15], [-0.16, 0.15], [0.16, 0.15]]) p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], z, 1, 0.028)); // prettier-ignore
  for (const dx of [-0.14, -0.05, 0.04, 0.13]) p.add('diecast', Kit.at(Kit.ring(0.16, 0.178, 0.016, 'x', 34, 0), x + dx, y, z + 0.06)); // prettier-ignore
  // Neck and hose to the radiator
  const hose: Vec3[] = [[x - 0.32, y, z + 0.06], [x - 0.5, y + 0.02, z + 0.08], [x - 0.7, y, z + 0.2], [x - 0.86, y - 0.08, z + 0.46], [x - 0.9, y - 0.14, z + 0.62]]; // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.14, 0.16, 'x', 28), x - 0.29, y, z + 0.06));
  p.add('rubber', Kit.tube(hose, 0.16, 20, 22));
  p.add('zinc', Kit.at(Kit.ring(0.161, 0.175, 0.045, 'x', 30, 0), x - 0.39, y + 0.004, z + 0.062));
  p.add('dark', Kit.aim(Kit.cyl(0.13, 0.008, 'y', 24, 0), [x - 0.9002, y - 0.1403, z + 0.621], [-0.04, -0.06, 0.16]));
  p.anchors.push([x, y, z + 0.2]);
}

/** Steel pipe from the thermostat to the oil cooler, with a branch for the heater of the car. */
export function coolantpipe(p: Part): void {
  const { x, y, z } = THERMOSTAT;
  p.add('rubber', Kit.at(Kit.torus(0.062, 0.014, 'x', 22, 6), x + 0.235, y, z + 0.06));
  const port: Vec3 = [COOLER.x + 0.06, COOLER.y + 0.2, COOLER.z - 0.3];
  p.add('satin', Kit.tube([[x + 0.22, y, z + 0.06], [x + 0.4, y, z + 0.06], [0.6, 2.42, z + 0.08], [1.06, 2.44, z + 0.04], [1.3, 2.47, 2.42], [1.37, 2.5, 2.1], [1.38, 2.5, 1.3], [1.4, 2.48, 0.5], [1.38, 2.44, -0.2], [1.36, 2.3, -0.42]], 0.058, 64, 13)); // prettier-ignore
  p.add('rubber', Kit.tube([[1.365, 2.34, -0.38], [1.35, 2.16, -0.54], [1.24, 1.92, -0.6], [port[0] + 0.03, port[1] + 0.02, port[2] - 0.12], [port[0], port[1], port[2] + 0.06]], 0.072, 24, 14)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.073, 0.084, 0.035, 'z', 22, 0), port[0], port[1], port[2]));
  // Branch to the heater, along the rear of the plenum
  p.add('satin', Kit.tube([[1.38, 2.45, -0.18], [1.5, 2.42, -0.28], [1.56, 2.4, -0.6], [1.56, 2.36, -1.4], [1.5, 2.36, -1.9], [1.36, 2.4, -2.2]], 0.045, 30, 12)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.034, 0.006, 'y', 14, 0), [1.3595, 2.4002, -2.201], [-0.14, 0.04, -0.3]));
  // Clips on the front of the head and on the filter housing
  p.add('zinc', Kit.at(Kit.ring(0.058, 0.07, 0.04, 'x', 20, 0), 0.72, 2.425, z + 0.078), Kit.at(Kit.box(0.04, 0.014, 0.16, 0.004), 0.72, 2.355, z - 0.02)); // prettier-ignore
  p.anchors.push([0.5, 2.42, z + 0.07], [1.38, 2.5, 1.3]);
}
