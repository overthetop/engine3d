/*
 * The hybrid drive beside the engine. Volkswagen has published what is in it, but no drawing of its inside, so both
 * parts are closed housings with an estimated shape.
 */
import type { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { HALF } from '../shapes';

const FRONT = -HALF - 0.005;
const REAR = -4.7;
/** Direction of the speed sensor, seen from the crankshaft. */
export const SENSOR_ANGLE = 0.535;
/** Middle of the output to the wheels, behind and below the crankshaft. */
const OUTPUT: Vec2 = [-1.02, -0.62];
/** Where the high-voltage cables end, on the power electronics. */
export const ELECTRONICS: Vec3 = [0.12, 1.66, -3.5];

/** Housing with the generator, the drive motor, the clutch and the gears for both. */
export function hybridmodule(p: Part): void {
  const around: Vec3[] = [
    [0, 0, 1.2],
    [...OUTPUT, 0.52],
    [0.3, -0.2, 0.96],
  ];
  const ring = (z0: number, z1: number, grow: number, bevel = 0.03) => p.add('diecast', Kit.at(Kit.ext(Kit.poly(Kit.hull(around, grow).filter((_, i) => i % 2 === 0)), z0 - z1, { bevel, round: 2 }), 0, 0, (z0 + z1) / 2)); // prettier-ignore
  // Bell around the flywheel, open toward the engine
  const bell = Kit.poly(Kit.hull(around, 0).filter((_, i) => i % 2 === 0));
  Kit.hole(bell, 0, 0, 1.17);
  p.add('diecast', Kit.at(Kit.ext(bell, 0.3, { bevel: 0.012, curve: 36 }), 0, 0, FRONT - 0.36));
  // Its front edge has a gap for the speed sensor of the crankshaft
  const angle = ([x, y]: Vec2) => (Math.atan2(y, x) - SENSOR_ANGLE + 4 * Math.PI) % (2 * Math.PI);
  const open = ([x, y]: Vec2) => Math.min(angle([x, y]), 2 * Math.PI - angle([x, y])) > 0.12;
  const edge = Kit.hull(around, 0)
    .filter(open)
    .toSorted((a, b) => angle(a) - angle(b));
  const inner = Kit.circle(72, 1.17)
    .filter(open)
    .toSorted((a, b) => angle(b) - angle(a));
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...edge, ...inner]), 0.2, { bevel: 0.01 }), 0, 0, FRONT - 0.11));
  ring(FRONT - 0.5, -2.95, -0.02);
  ring(-2.95, -3.02, 0.06, 0.01);
  ring(-3.02, -4.28, -0.05);
  ring(-4.28, -4.34, 0.0, 0.01);
  // Rear cover, smaller, with round lids over the shafts
  const cover: Vec3[] = [
    [0.04, 0.02, 0.92],
    [-0.76, -0.46, 0.44],
    [0.3, -0.16, 0.74],
  ];
  p.add('diecast', Kit.at(Kit.ext(Kit.poly(Kit.hull(cover).filter((_, i) => i % 2 === 0)), 0.3, { bevel: 0.06, round: 3 }), 0, 0, -4.46)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.42, 0.12, 'z', 48, 0.03), 0, 0, REAR + 0.06), Kit.at(Kit.cyl(0.24, 0.1, 'z', 36, 0.02), -0.7, -0.44, REAR + 0.08)); // prettier-ignore
  // Ribs around the two electric machines, and along the housing
  for (const z of [-2.55, -2.75, -3.25, -3.5, -3.75, -4.0]) p.add('diecast', Kit.at(Kit.ext(ribbon(around, -0.03, 0.035), 0.035, { bevel: 0.008 }), 0, 0, z)); // prettier-ignore
  for (const a of [0.2, 0.7, 1.2, 1.7, 2.2, 2.7, -0.4]) p.add('diecast', Kit.at(Kit.box(0.05, 0.04, 1.9, 0.01), Math.cos(a) * 1.17, Math.sin(a) * 1.17, -3.4, 0, 0, a)); // prettier-ignore
  // Screws of each joint
  for (const [z, grow] of [[-2.95, 0.035], [-4.28, -0.025]]) for (const [x, y] of Kit.along(Kit.hull(around, grow), 0.52)) p.add('zinc', Kit.boltsOn([[x, y]], z + 0.004, 1, 0.034)); // prettier-ignore
  for (const [x, y] of Kit.along(Kit.hull(cover, -0.04), 0.46)) p.add('zinc', Kit.boltsOn([[x, y]], -4.6, -1, 0.03));
  for (const [x, y] of Kit.circle(9, 1.27, 0.3).filter((at) => at[1] > -0.4)) {
    p.add('diecast', Kit.at(Kit.cyl(0.075, 0.16, 'z', 18), x, y, FRONT - 0.09));
    p.add('zinc', Kit.boltsOn([[x, y]], FRONT - 0.17, -1, 0.045));
  }
  // Flanges of the drive shafts
  const [ox, oy] = OUTPUT;
  for (const [z, s] of [
    [-2.28, 1],
    [-4.4, -1],
  ]) {
    // prettier-ignore
    p.add('forged', Kit.at(Kit.cyl(0.36, 0.1, 'z', 44, 0.02), ox - 0.02, oy - 0.02, z + s * 0.06));
    p.add('steel', Kit.at(Kit.cyl(0.24, 0.12, 'z', 40, 0.02), ox - 0.02, oy - 0.02, z + s * 0.14), Kit.at(Kit.gear(0.12, 24, 0.12, { depth: 0.014, bevel: 0.003 }), ox - 0.02, oy - 0.02, z + s * 0.24)); // prettier-ignore
  }
  // Foot of the power electronics, a cooler for the oil, and the plugs of drain and filler
  p.add('diecast', Kit.at(Kit.box(1.5, 0.3, 1.5, 0.04), ELECTRONICS[0], 1.2, ELECTRONICS[2]));
  p.add(
    'zinc',
    Kit.at(Kit.hex(0.09, 0.05), 0.2, -1.2, -3.4, Math.PI),
    Kit.at(Kit.hex(0.09, 0.05, 'x'), 1.27, 0.1, -2.7),
  );
  p.label(['TQ250-1F'], 0.72, 0.14, [1.2, 0.3, -3.62, 0, Math.PI / 2, 0.26], { color: '#6d747b', metalness: 0.6 });
  p.anchors.push([0, 0.6, -2.6], [0, 0, REAR]);
}

/** A narrow band along the outline of the housing. */
function ribbon(around: readonly Vec3[], from: number, to: number): Shape {
  const s = Kit.poly(Kit.hull(around, to).filter((_, i) => i % 3 === 0));
  s.holes.push(Kit.holeOf(Kit.hull(around, from).filter((_, i) => i % 3 === 0)));
  return s;
}

/** Power electronics on top of the housing, with orange cables for the high voltage. */
export function powerelectronics(p: Part): void {
  const [x, y, z] = ELECTRONICS;
  p.add('diecast', Kit.at(Kit.box(1.62, 0.36, 1.56, 0.04), x, y - 0.12, z), Kit.at(Kit.box(1.72, 0.05, 1.66, 0.015), x, y + 0.08, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(1.64, 0.16, 1.58, 0.05), x, y + 0.18, z));
  for (let i = 0; i < 9; i++)
    p.add('diecast', Kit.at(Kit.box(0.025, 0.05, 1.1, 0.008), x - 0.6 + i * 0.15, y + 0.27, z));
  for (const [dx, dz] of Kit.along([[-0.81, -0.78], [0.81, -0.78], [0.81, 0.78], [-0.81, 0.78]], 0.36)) p.add('zinc', Kit.boltAt(0.026, 0.034, x + dx, y + 0.105, z + dz)); // prettier-ignore
  // Two sealed plugs and cables to the battery, and one to the compressor of the air conditioning
  for (const [dz, r, end] of [
    [-0.42, 0.075, 0.9],
    [-0.18, 0.075, 0.7],
    [0.3, 0.05, 0.5],
  ]) {
    // prettier-ignore
    p.add('black', Kit.at(Kit.box(0.14, 0.2, 0.2, 0.02), x + 0.86, y - 0.12, z + dz));
    p.add('orange', Kit.at(Kit.box(0.14, 0.17, 0.17, 0.02), x + 0.99, y - 0.12, z + dz), Kit.tube([[x + 1.05, y - 0.12, z + dz], [x + 1.22, y - 0.12, z + dz], [x + 1.4, y - 0.24, z + dz + 0.04], [x + 1.46, y - 0.5, z + dz + 0.06], [x + 1.46, y - 0.5 - end, z + dz + 0.06]], r, 26, 14)); // prettier-ignore
    p.add('copperwire', Kit.at(Kit.cyl(r * 0.6, 0.03, 'y', 14, 0), x + 1.46, y - 0.51 - end, z + dz + 0.06));
  }
  p.add('black', Kit.at(Kit.box(0.14, 0.16, 0.24, 0.02), x - 0.86, y - 0.1, z + 0.62));
  for (const dz of [-0.5, 0.1]) p.add('satin', Kit.at(Kit.ring(0.055, 0.075, 0.2, 'x', 22), x - 0.9, y - 0.14, z + dz));
  // Warning of high voltage
  p.label('⚡', 0.3, 0.26, [x - 0.4, y + 0.3, z + 0.3, -Math.PI / 2, 0, 0], { color: '#14171c', background: '#f2b705', metalness: 0, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, y + 0.2, z]);
}
