/* Coolant pump that can be switched off, thermostat, pipes, and the module of the oil filter with its cooler. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { COOLANT_PUMP, rollerRatio, TIMING } from '../drives';
import type { DieselMoving } from '../moving';
import { FILTER, HALF, HEAD_W } from '../shapes';

const { x: X, y: Y, r: R } = COOLANT_PUMP;
/** Electric valve on top of the pump that stops the flow of the coolant. */
export const PUMP_VALVE: Vec3 = [X + 0.2, Y + 0.5, HALF + 0.07];

/** Coolant pump behind the timing belt. A sleeve can slide over its turning wheel, and then no coolant flows. */
export function waterpump(p: Part, moving: DieselMoving): void {
  const put = (g: BufferGeometry, z: number) => Kit.at(g, X, Y, z);
  p.add('rubber', put(Kit.torus(0.27, 0.014, 'z', 44, 6), HALF + 0.004));
  p.add('diecast', put(Kit.lathe([[0, 0], [0.34, 0], [0.34, 0.045], [0.24, 0.06], [0.2, 0.1], [0.12, 0.12], [0, 0.12]], 48, 'z'), HALF + 0.006)); // prettier-ignore
  const ears = Kit.circle(5, 0.35, 0.5).map(([x, y]): Vec2 => [X + x, Y + y]);
  for (const [x, y] of ears) p.add('diecast', Kit.at(Kit.cyl(0.05, 0.05, 'z', 14), x, y, HALF + 0.03));
  p.add('zinc', Kit.boltsOn(ears, HALF + 0.05, 1, 0.028));
  // Valve on its seat, with the piston pump's channel below
  const [vx, vy, vz] = PUMP_VALVE;
  p.add('diecast', Kit.at(Kit.cyl(0.07, 0.26, 'y', 20), vx - 0.03, vy - 0.24, vz, 0, 0, -0.2));
  p.add('black', Kit.at(Kit.cyl(0.085, 0.18, 'y', 26), vx, vy - 0.05, vz), Kit.at(Kit.box(0.1, 0.11, 0.1, 0.014), vx + 0.09, vy - 0.02, vz)); // prettier-ignore
  p.add('zinc', Kit.boltAt(0.024, 0.04, vx - 0.12, vy - 0.14, vz));
  // Smooth cup on which the back of the belt runs
  const spin = turning(moving, p.addGroup(X, Y), rollerRatio(R));
  const cup = Kit.lathe([[0.05, 0.05], [R - 0.022, 0.05], [R - 0.022, -0.14], [R, -0.14], [R, 0.07], [R - 0.03, 0.1], [0.05, 0.1], [0.05, 0.05]], 48, 'z'); // prettier-ignore
  p.mesh('satin', [Kit.at(cup, 0, 0, TIMING.z + 0.02)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.055, 0.32, 'z', 20), 0, 0, TIMING.z - 0.02)], spin);
  // Wheel in the block, and the sleeve drawn back from it
  const inside = p.addHidden();
  p.mesh('brass', [put(Kit.ring(0.19, 0.205, 0.09, 'z', 44), HALF - 0.06), put(Kit.ring(0.07, 0.2, 0.012, 'z', 44, 0), HALF - 0.02)], inside); // prettier-ignore
  const wheel = p.addHidden(spin);
  p.mesh('anod', [Kit.at(Kit.cyl(0.17, 0.02, 'z', 40), 0, 0, HALF - 0.13), Kit.at(Kit.ring(0.09, 0.17, 0.014, 'z', 40, 0), 0, 0, HALF - 0.23), ...Kit.circle(6, 0.11).map(([x, y]) => Kit.at(Kit.box(0.13, 0.014, 0.09, 0.003), x, y, HALF - 0.18, 0, 0, Math.atan2(y, x) + 0.6))], wheel); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.035, 0.4, 'z', 16), 0, 0, HALF - 0.06)], wheel);
  p.anchors.push([X, Y, TIMING.z], PUMP_VALVE);
}

/** Middle of the housing of the thermostat, on the side of the block. */
const THERMOSTAT: Vec3 = [0.98, 1.72, -0.62];

/** Housing with a wax valve: cold coolant goes straight back to the pump, hot coolant to the radiator. */
export function thermostat(p: Part): void {
  const [x, y, z] = THERMOSTAT;
  p.add('rubber', Kit.at(Kit.ring(0.13, 0.17, 0.012, 'x', 22, 0), x - 0.33, y, z));
  p.add('black', Kit.at(Kit.ext(Kit.rect(0.42, 0.4, 0.12), 0.05, { bevel: 0.01 }).rotateY(Math.PI / 2), x - 0.3, y, z));
  p.add('black', Kit.at(Kit.cyl(0.17, 0.56, 'x', 24, 0.03), x, y, z));
  for (const dx of [-0.16, -0.05, 0.06, 0.17]) p.add('black', Kit.at(Kit.ring(0.16, 0.182, 0.018, 'x', 24, 0), x + dx, y, z)); // prettier-ignore
  for (const [dy, dz] of [[-0.15, -0.16], [0.15, -0.16], [-0.15, 0.16], [0.15, 0.16]]) p.add('zinc', Kit.boltAt(0.03, 0.04, x - 0.27, y + dy, z + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Short way down and forward to the pump, and the neck toward the radiator
  p.add('black', Kit.tube([[x - 0.06, y - 0.08, z + 0.04], [x - 0.06, y - 0.28, z + 0.08], [x - 0.08, y - 0.38, z + 0.24], [x - 0.1, y - 0.4, z + 0.46]], 0.12, 18, 20)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.145, 0.16, 'x', 22), x + 0.34, y, z), Kit.at(Kit.ring(0.14, 0.162, 0.03, 'x', 22), x + 0.4, y, z)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.12, 0.006, 'x', 28, 0), x + 0.421, y, z));
  const inside = p.addHidden();
  p.mesh('brass', [Kit.at(Kit.cyl(0.05, 0.2, 'x', 20), x, y, z), Kit.at(Kit.cyl(0.13, 0.012, 'x', 22), x + 0.12, y, z), Kit.at(Kit.cyl(0.1, 0.012, 'x', 22), x - 0.14, y, z)], inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.coil(0.1, 0.01, 0.16, 4, 60, 6).rotateZ(-Math.PI / 2), x - 0.06, y, z)], inside);
  p.anchors.push([x, y + 0.15, z]);
}

/** Connection at the flywheel end of the head, with its sensor, and the pipe along the block to the pump. */
const HEAD_OUTLET: Vec3 = [-0.36, 2.7, -HALF - 0.14];
/** Socket of the sensor on it. */
export const COOLANT_TEMP: Vec3 = [HEAD_OUTLET[0] - 0.12, HEAD_OUTLET[1] + 0.12, HEAD_OUTLET[2] - 0.03];
export function coolantpipes(p: Part): void {
  const [x, y, z] = HEAD_OUTLET;
  p.add('black', Kit.at(Kit.ext(Kit.rect(0.48, 0.34, 0.1), 0.05, { bevel: 0.01 }), x, y, -HALF - 0.03));
  p.add('black', Kit.at(Kit.cyl(0.13, 0.22, 'z', 30), x, y, z), Kit.at(Kit.cyl(0.13, 0.08, 'z', 30, 0.03), x, y, z - 0.13)); // prettier-ignore
  for (const [dx, dy] of [[-0.19, -0.11], [0.19, 0.11]]) p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], -HALF - 0.056, -1, 0.03)); // prettier-ignore
  // Necks: to the cooler of the returned exhaust, and to the heater of the car
  p.add('black', Kit.tube([[x, y - 0.04, z - 0.04], [x - 0.12, y - 0.2, z - 0.05], [x - 0.3, 2.4, z - 0.03]], 0.08, 12, 16)); // prettier-ignore
  p.add('rubber', Kit.tube([[x + 0.1, y, z - 0.06], [x + 0.34, y - 0.02, z - 0.1], [0.3, 2.6, z - 0.12], [0.6, 2.5, z - 0.16]], 0.075, 18, 14)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.06, 0.006, 'y', 16, 0), [0.601, 2.4995, z - 0.161], [0.3, -0.1, -0.04]));
  p.add(
    'black',
    Kit.aim(
      Kit.cyl(0.06, 0.1, 'y', 18),
      [COOLANT_TEMP[0] + 0.03, COOLANT_TEMP[1] - 0.03, COOLANT_TEMP[2]],
      [-0.7, 0.7, 0],
    ),
  );
  // Through the foot of the oil filter, from the thermostat to the seat of the pump
  const [tx, ty, tz] = THERMOSTAT;
  p.add('satin', Kit.tube([[tx - 0.1, ty - 0.4, tz + 0.42], [tx - 0.1, ty - 0.4, -0.1], [tx - 0.1, ty - 0.4, 0.01]], 0.1, 8, 18)); // prettier-ignore
  p.add('satin', Kit.tube([[tx - 0.1, ty - 0.4, 0.59], [tx - 0.1, ty - 0.39, 0.8], [X, Y - 0.14, 1.26], [X, Y - 0.04, 1.5]], 0.1, 20, 18)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.1, 0.136, 0.14, 'z', 26), tx - 0.1, ty - 0.4, tz + 0.48));
  p.add('zinc', Kit.at(Kit.box(0.24, 0.03, 0.08, 0.008), 0.74, ty - 0.27, 1.0), Kit.boltAt(0.03, 0.04, 0.66, ty - 0.255, 1.0)); // prettier-ignore
  p.anchors.push([x, y, z], [tx - 0.1, ty - 0.39, 0.8]);
}

const { x: FX, z: FZ, from: LOW, to: HIGH } = FILTER;
/** Threads of the two pressure switches. */
export const OIL_PORTS = { high: [FX + 0.2, 1.3, FZ + 0.2], low: [FX + 0.24, 1.3, FZ - 0.16] } as const;
const OIL_COOLER_Y = HIGH + 0.24;

/** Housing on the side of the block. The filter hangs in it and comes out below, the cooler sits on top. */
export function oilfilter(p: Part): void {
  const put = (g: BufferGeometry) => Kit.at(g, FX, 0, FZ);
  p.add('diecast', put(Kit.lathe([[0.19, 0.5], [0.24, 0.5], [0.24, 0.58], [0.225, 0.6], [0.225, 1.2], [0.25, 1.26], [0.25, HIGH - 0.06], [0, HIGH - 0.06], [0, 1.24], [0.19, 1.2], [0.19, 0.5]], 42))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(8, 0.23)) p.add('diecast', Kit.at(Kit.box(0.03, 0.56, 0.02, 0.005), FX + dx, 0.9, FZ + dz, 0, -Math.atan2(dz, dx))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.56, 0.06, 0.66, 0.02), FX, HIGH - 0.03, FZ));
  // Foot on the block, with the channels for oil and coolant
  p.add('diecast', Kit.at(Kit.box(0.52, 0.4, 0.6, 0.03), FX - 0.38, 1.28, FZ), Kit.at(Kit.box(0.14, 0.74, 0.6, 0.03), 0.67, 1.34, FZ)); // prettier-ignore
  for (const dy of [-0.3, 0.3]) for (const dz of [-0.24, 0.24]) p.add('zinc', Kit.boltAt(0.036, 0.05, 0.74, 1.34 + dy, FZ + dz, 0, 0, -Math.PI / 2)); // prettier-ignore
  for (const [x, y, z] of Object.values(OIL_PORTS)) p.add('diecast', Kit.at(Kit.cyl(0.08, 0.14, 'x', 20), x - 0.06, y, z)); // prettier-ignore
  p.anchors.push([FX, 1.0, FZ]);
}

/** Folded paper on a core, and the cap with a hexagon that is screwed in from below. */
export function filterelement(p: Part): void {
  p.add('filter', Kit.at(Kit.gear(0.175, 40, 0.58, { bore: 0.08, depth: 0.05, bevel: 0 }), FX, 0.87, FZ, Math.PI / 2));
  for (const y of [0.57, 1.17]) p.add('nylon', Kit.at(Kit.ring(0.07, 0.182, 0.02, 'y', 34, 0), FX, y, FZ));
  p.add('nylon', Kit.at(Kit.ring(0.06, 0.078, 0.6, 'y', 20), FX, 0.87, FZ));
  p.add('black', Kit.at(Kit.lathe([[0, LOW], [0.16, LOW], [0.19, LOW + 0.03], [0.245, LOW + 0.07], [0.25, LOW + 0.1], [0.25, 0.495], [0.185, 0.495], [0.185, 0.56], [0, 0.56]], 42), FX, 0, FZ), Kit.at(Kit.hex(0.11, 0.07), FX, LOW - 0.03, FZ)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.torus(0.187, 0.01, 'y', 36, 6), FX, 0.53, FZ));
  for (const [dx, dz] of Kit.circle(16, 0.25)) p.add('black', Kit.at(Kit.box(0.016, 0.09, 0.028, 0.004), FX + dx, 0.44, FZ + dz, 0, -Math.atan2(dz, dx))); // prettier-ignore
  p.anchors.push([FX, 0.7, FZ], [FX, LOW, FZ]);
}

/** Stack of plates: oil runs through every other gap, coolant through the ones between. */
export function oilcooler(p: Part): void {
  const plate = Kit.rect(0.5, 0.58, 0.1, FX, -FZ);
  for (let i = 0; i < 10; i++) p.add('satin', Kit.plan(plate, HIGH + 0.02 + i * 0.041, HIGH + 0.052 + i * 0.041, { bevel: 0.008, curve: 5 })); // prettier-ignore
  p.add('satin', Kit.plan(Kit.rect(0.54, 0.62, 0.1, FX, -FZ), HIGH, HIGH + 0.02, { bevel: 0.004 }));
  for (const dx of [-0.22, 0.22]) for (const dz of [-0.26, 0.26]) p.add('zinc', Kit.boltAt(0.026, 0.035, FX + dx, HIGH + 0.43, FZ + dz)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.34, 0.02, 0.4, 0.008), FX, HIGH + 0.435, FZ));
  p.anchors.push([FX, OIL_COOLER_Y, FZ], [HEAD_W + 0.3, OIL_COOLER_Y, FZ]);
}
