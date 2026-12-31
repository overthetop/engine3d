import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HALF } from '../shapes';
import { SKIRT_Y } from './block';
import { CASE_Z } from './timingcase';

const BACK = -HALF - 0.02;
const FRONT = CASE_Z + 0.02;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
/** The deep part, below the balance shafts. */
const DEEP = { y: -1.7, w: 1.22, d: 3.3, z: -0.12 };
/** Floor of the shallow part in front. */
const FLOOR = -1.3;

/** Cast aluminum pan. It is deep below the balance shafts, and its walls stiffen the engine. */
export function pan(p: Part): void {
  const open = { capTop: false, seg: 5 };
  const ring = (w: number, d: number, wall: number, r: number) => {
    const s = Kit.rect(w, d, r);
    s.holes.push(Kit.rectPath(w - wall * 2, d - wall * 2, Math.max(0.05, r - wall)));
    return s;
  };
  p.add('alu', Kit.at(Kit.plan(ring(2.1, LENGTH, 0.12, 0.12), SKIRT_Y - 0.06, SKIRT_Y - 0.004, { bevel: 0.01 }), 0, 0, MIDDLE)); // prettier-ignore
  p.add('alu', Kit.loft([{ y: FLOOR, w: 1.46, d: LENGTH - 0.12, r: 0.18, z: MIDDLE }, { y: FLOOR + 0.05, w: 1.6, d: LENGTH - 0.05, r: 0.2, z: MIDDLE }, { y: SKIRT_Y - 0.05, w: 1.92, d: LENGTH - 0.02, r: 0.14, z: MIDDLE }], { ...open, capBottom: false })); // prettier-ignore
  const { y, w, d, z } = DEEP;
  p.add('alu', Kit.loft([{ y, w: w - 0.14, d: d - 0.14, r: 0.18, z }, { y: y + 0.05, w, d, r: 0.2, z }, { y: FLOOR + 0.02, w: w + 0.2, d: d + 0.2, r: 0.2, z }], open)); // prettier-ignore
  const floor = Kit.rect(1.5, LENGTH - 0.1, 0.18);
  floor.holes.push(Kit.rectPath(w + 0.1, d + 0.1, 0.2, 0, MIDDLE - z));
  p.add('alu', Kit.at(Kit.plan(floor, FLOOR - 0.005, FLOOR + 0.03, { bevel: 0 }), 0, 0, MIDDLE));
  // Inside of the walls, seen from above
  p.add('alu', Kit.at(Kit.plan(ring(1.76, LENGTH - 0.12, 0.03, 0.16), FLOOR + 0.03, SKIRT_Y - 0.06, { bevel: 0, curve: 5 }), 0, 0, MIDDLE)); // prettier-ignore
  p.add('alu', Kit.at(Kit.plan(ring(w + 0.08, d + 0.08, 0.03, 0.2), y + 0.04, FLOOR + 0.03, { bevel: 0, curve: 5 }), 0, 0, z)); // prettier-ignore
  p.add('alu', Kit.at(Kit.plan(Kit.rect(w - 0.02, d - 0.02, 0.2), y + 0.02, y + 0.05, { bevel: 0 }), 0, 0, z));
  // Cooling ribs below and along both sides
  for (let i = 0; i < 9; i++)
    p.add('alu', Kit.at(Kit.box(0.022, 0.045, d - 0.4, 0.006), -0.44 + i * 0.11, y - 0.015, z));
  for (const x of [-1, 1]) {
    for (let i = 0; i < 10; i++) p.add('alu', Kit.at(Kit.box(0.05, 0.62, 0.035, 0.01), x * 0.9, -0.92, BACK + 0.24 + i * 0.44, 0, 0, x * -0.22)); // prettier-ignore
    for (let i = 0; i < 9; i++) p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.99, SKIRT_Y - 0.062, BACK + 0.18 + i * 0.5, Math.PI)); // prettier-ignore
  }
  p.add('zinc', Kit.at(Kit.cyl(0.11, 0.03, 'x', 24), -0.63, y + 0.16, -0.9), Kit.at(Kit.hex(0.075, 0.07, 'x'), -0.67, y + 0.16, -0.9)); // prettier-ignore
  // Tube for the dipstick
  p.add('satin', Kit.tube([[0.9, SKIRT_Y - 0.14, -0.62], [1.04, SKIRT_Y - 0.04, -0.62], [1.08, SKIRT_Y + 0.2, -0.62], [1.06, 0.6, -0.62], [1.02, 1.4, -0.62], [1.14, 2.0, -0.62], [1.5, 2.5, -0.62], [1.56, 2.9, -0.6], [1.56, 3.3, -0.58]], 0.03, 60, 10)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.cyl(0.045, 0.08, 'y', 14), 1.56, 3.34, -0.58), Kit.at(Kit.torus(0.05, 0.013, 'x', 20, 6), 1.56, 3.42, -0.58)); // prettier-ignore
  p.anchors.push([-1.0, SKIRT_Y, 2.1], [1.0, SKIRT_Y, 2.1], [-1.0, SKIRT_Y, -1.7], [1.0, SKIRT_Y, -1.7]);
}
