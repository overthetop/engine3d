import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';

/** Center of the pinion, beside the ring gear, and of the motor, which sits further out. */
const PINION: Vec2 = [1.236, -0.63];
const MOTOR: Vec2 = [1.6, -0.82];

/** Electric starter with a reduction gear, as strong as the engine of a small car. */
export function starter(p: Part): void {
  const at = (g: Parameters<typeof Kit.at>[0], [x, y]: Vec2, z: number) => Kit.at(g, x, y, z);
  p.add('satin', at(Kit.gear(0.125, 13, 0.14, { bore: 0.05, depth: 0.05 }), PINION, -3.6));
  p.add('steel', at(Kit.cyl(0.05, 0.6, 'z', 18), PINION, -3.4));
  // Nose with the reduction gear
  const nose = Kit.poly([[1.08, -0.52], [1.08, -0.72], [1.4, -1.0], [1.62, -1.07], [1.84, -0.9], [1.82, -0.68], [1.62, -0.58], [1.3, -0.48]]); // prettier-ignore
  p.add('aluDark', Kit.at(Kit.ext(nose, 0.24, { bevel: 0.03, round: 2, crease: 0.9 }), 0, 0, -3.16));
  p.add('black', at(Kit.cyl(0.235, 0.98, 'z', 36), MOTOR, -2.56));
  for (const z of [-3.02, -2.12]) p.add('satin', at(Kit.ring(0.22, 0.245, 0.05, 'z', 36), MOTOR, z));
  p.add('aluDark', at(Kit.lathe([[0, -0.04], [0.235, -0.04], [0.235, 0.05], [0.2, 0.1], [0.08, 0.12], [0, 0.12]], 36, 'z'), MOTOR, -2.04)); // prettier-ignore
  for (const [x, y] of Kit.circle(4, 0.17, Math.PI / 4)) p.add('zinc', Kit.at(Kit.hex(0.022, 0.04, 'z'), MOTOR[0] + x, MOTOR[1] + y, -1.95)); // prettier-ignore
  // Solenoid on top of the motor, with its cable posts
  const solenoid: Vec2 = [1.82, -0.52];
  p.add('black', at(Kit.cyl(0.125, 0.6, 'z', 28), solenoid, -2.74));
  p.add('plastic', at(Kit.cyl(0.115, 0.08, 'z', 28), solenoid, -2.4));
  for (const x of [-0.055, 0.055]) {
    p.add('copper', at(Kit.cyl(0.022, 0.12, 'z', 12), [solenoid[0] + x, solenoid[1]], -2.32));
    p.add('zinc', at(Kit.hex(0.034, 0.03, 'z'), [solenoid[0] + x, solenoid[1]], -2.32));
  }
  // Battery cable up to a terminal on the side of the crankcase
  p.add('red', Kit.tube([[1.875, -0.52, -2.29], [1.89, -0.48, -2.05], [1.82, -0.28, -1.84], [1.58, -0.05, -1.73], [1.36, 0.02, -1.7]], 0.036, 24, 10)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.12, 0.2, 0.26, 0.015), 1.3, 0.02, -1.7));
  p.add('copper', Kit.at(Kit.hex(0.04, 0.05, 'x'), 1.375, 0.02, -1.7));
  p.label('24 V', 0.32, 0.12, [MOTOR[0], MOTOR[1] - 0.2365, -2.55, Math.PI / 2, 0, -Math.PI / 2], { color: '#d8dce0' });
  p.anchors.push([...MOTOR, -2.5]);
}
