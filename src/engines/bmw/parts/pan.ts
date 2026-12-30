import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HALF } from '../shapes';
import { CASE_Z } from './timingcase';

const BACK = -HALF - 0.03;
const MIDDLE = (BACK + CASE_Z) / 2;
const LENGTH = CASE_Z - BACK;

/** Cast oil pan: shallow at the front, where it clears the front axle, and deep at the rear. */
export function pan(p: Part): void {
  const rim = Kit.rect(2.04, LENGTH, 0.12);
  rim.holes.push(Kit.rectPath(1.72, LENGTH - 0.14, 0.12));
  // plan() turns the outline over, so z runs the other way there
  p.add('case', Kit.at(Kit.plan(rim, -0.555, -0.504, { bevel: 0.01 }), 0, 0, MIDDLE));
  const open = { capTop: false, seg: 5 };
  p.add('case', Kit.loft([{ y: -1.3, w: 1.36, d: LENGTH - 0.34, r: 0.2, z: MIDDLE }, { y: -1.26, w: 1.5, d: LENGTH - 0.22, r: 0.24, z: MIDDLE }, { y: -1.16, w: 1.58, d: LENGTH - 0.14, r: 0.24, z: MIDDLE }, { y: -0.6, w: 1.76, d: LENGTH - 0.06, r: 0.2, z: MIDDLE }, { y: -0.54, w: 1.82, d: LENGTH - 0.02, r: 0.2, z: MIDDLE }], open)); // prettier-ignore
  const z = -1.75;
  p.add('case', Kit.loft([{ y: -1.72, w: 1.2, d: 1.86, r: 0.2, z }, { y: -1.68, w: 1.34, d: 2.0, r: 0.24, z }, { y: -1.58, w: 1.42, d: 2.08, r: 0.24, z }, { y: -1.14, w: 1.54, d: 2.24, r: 0.22, z }], open)); // prettier-ignore
  // Cooling ribs along the bottom and stiffening ribs on the sides
  for (let i = 0; i < 9; i++) p.add('case', Kit.at(Kit.box(0.03, 0.05, 1.7, 0.008), -0.48 + i * 0.12, -1.735, z));
  for (let i = 0; i < 7; i++) p.add('case', Kit.at(Kit.box(1.2, 0.045, 0.035, 0.008), 0, -1.315, -0.35 + i * 0.5));
  for (const x of [-1, 1])
    for (let i = 0; i < 11; i++) {
      const at = BACK + 0.35 + i * 0.56;
      p.add('case', Kit.at(Kit.box(0.04, 0.58, 0.035, 0.01), x * 0.855, -0.86, at, 0, 0, x * -0.15));
      p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.95, -0.556, at - 0.2, Math.PI));
    }
  p.add('brass', Kit.at(Kit.hex(0.075, 0.07, 'x'), 0.74, -1.5, z));
  p.add('copper', Kit.at(Kit.ring(0.05, 0.088, 0.02, 'x', 20), 0.71, -1.5, z));
  p.anchors.push([-0.96, -0.53, 2.9], [0.96, -0.53, 2.9], [-0.96, -0.53, -2.8], [0.96, -0.53, -2.8]);
}
