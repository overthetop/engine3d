import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HALF } from '../shapes';
import { SKIRT_Y } from './block';
import { CASE_Z } from './timingcase';

const BACK = -HALF - 0.02;
const FRONT = CASE_Z + 0.02;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
/** Joint of the aluminum frame and the plastic pan below it. */
const JOINT = -0.98;

/** Oil pan in two parts: an aluminum frame that stiffens the block, and a light one of plastic below. */
export function pan(p: Part): void {
  const open = { capTop: false, seg: 5 };
  const frame = (y: number, w: number) => ({ y, w, d: LENGTH - (2.1 - w) * 0.2, r: 0.14, z: MIDDLE });
  const rim = Kit.rect(2.1, LENGTH, 0.12);
  rim.holes.push(Kit.rectPath(1.78, LENGTH - 0.14, 0.12));
  // plan() turns the outline over, so z runs the other way there
  p.add('diecast', Kit.at(Kit.plan(rim, SKIRT_Y - 0.054, SKIRT_Y - 0.004, { bevel: 0.01 }), 0, 0, MIDDLE));
  p.add('diecast', Kit.loft([frame(JOINT + 0.02, 1.8), frame(JOINT + 0.08, 1.82), frame(SKIRT_Y - 0.05, 1.92)], { ...open, capBottom: false })); // prettier-ignore
  const lip = Kit.rect(1.94, LENGTH - 0.02, 0.14);
  lip.holes.push(Kit.rectPath(1.62, LENGTH - 0.12, 0.14));
  p.add('diecast', Kit.at(Kit.plan(lip, JOINT, JOINT + 0.045, { bevel: 0.01 }), 0, 0, MIDDLE));
  for (const x of [-1, 1]) for (let i = 0; i < 9; i++) p.add('diecast', Kit.at(Kit.box(0.05, 0.36, 0.035, 0.01), x * 0.94, -0.77, BACK + 0.3 + i * 0.48, 0, 0, x * -0.12)); // prettier-ignore
  // Lower part: shallow at both ends, deep in the middle
  p.add('rubber', Kit.at(Kit.plan(lip, JOINT - 0.012, JOINT, { bevel: 0 }), 0, 0, MIDDLE));
  p.add('plastic', Kit.at(Kit.plan(lip, JOINT - 0.06, JOINT - 0.012, { bevel: 0.01 }), 0, 0, MIDDLE));
  p.add('plastic', Kit.loft([{ y: -1.34, w: 1.36, d: LENGTH - 0.14, r: 0.2, z: MIDDLE }, { y: -1.3, w: 1.5, d: LENGTH - 0.06, r: 0.22, z: MIDDLE }, { y: JOINT - 0.05, w: 1.66, d: LENGTH - 0.03, r: 0.2, z: MIDDLE }], open)); // prettier-ignore
  const z = -0.2;
  p.add('plastic', Kit.loft([{ y: -1.76, w: 1.14, d: 1.86, r: 0.2, z }, { y: -1.72, w: 1.28, d: 2.0, r: 0.22, z }, { y: -1.62, w: 1.34, d: 2.08, r: 0.22, z }, { y: -1.2, w: 1.5, d: 2.36, r: 0.22, z }], open)); // prettier-ignore
  // Inside of the walls, seen from above
  const lining = (finish: 'diecast' | 'plastic', w: number, d: number, y0: number, y1: number, at: number) => {
    const ring = Kit.rect(w, d, 0.2);
    ring.holes.push(Kit.rectPath(w - 0.05, d - 0.05, 0.18));
    p.add(finish, Kit.at(Kit.plan(ring, y0, y1, { bevel: 0, curve: 5 }), 0, 0, at));
  };
  lining('diecast', 1.8, LENGTH - 0.1, JOINT + 0.02, SKIRT_Y - 0.05, MIDDLE);
  lining('plastic', 1.5, LENGTH - 0.09, -1.31, JOINT - 0.05, MIDDLE);
  lining('plastic', 1.28, 2.0, -1.71, -1.31, z);
  const floor = Kit.rect(1.48, LENGTH - 0.1, 0.2);
  floor.holes.push(Kit.rectPath(1.28, 2.0, 0.2, 0, MIDDLE - z));
  p.add('plastic', Kit.at(Kit.plan(floor, -1.33, -1.3, { bevel: 0 }), 0, 0, MIDDLE), Kit.at(Kit.plan(Kit.rect(1.26, 1.98, 0.2), -1.74, -1.71, { bevel: 0 }), 0, 0, z)); // prettier-ignore
  // A net of ribs stiffens the plastic
  for (let i = 0; i < 7; i++) p.add('plastic', Kit.at(Kit.box(0.02, 0.035, 1.76, 0.005), -0.45 + i * 0.15, -1.77, z));
  for (let i = 0; i < 9; i++) p.add('plastic', Kit.at(Kit.box(1.06, 0.035, 0.02, 0.005), 0, -1.77, z - 0.8 + i * 0.2));
  for (const x of [-1, 1]) for (let i = 0; i < 8; i++) p.add('plastic', Kit.at(Kit.box(0.05, 0.34, 0.025, 0.006), x * 0.78, -1.16, BACK + 0.42 + i * 0.5, 0, 0, x * -0.24)); // prettier-ignore
  for (const x of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const at = BACK + 0.18 + i * 0.5;
      p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.99, SKIRT_Y - 0.056, at, Math.PI));
      p.add('zinc', Kit.boltAt(0.028, 0.04, x * 0.89, JOINT - 0.06, at + 0.12, Math.PI));
    }
  }
  // Drain plug of plastic: a quarter of a turn opens it.
  p.add('black', Kit.at(Kit.cyl(0.14, 0.05, 'y', 28), -0.3, -1.785, -0.86), Kit.at(Kit.box(0.2, 0.05, 0.05, 0.008), -0.3, -1.825, -0.86)); // prettier-ignore
  p.anchors.push([-1.0, SKIRT_Y, 2.1], [1.0, SKIRT_Y, 2.1], [-1.0, SKIRT_Y, -1.7], [1.0, SKIRT_Y, -1.7]);
}
