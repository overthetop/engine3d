import type { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { CASE_Z } from '../case';
import { HALF, SKIRT_Y } from '../shapes';

const BACK = -HALF - 0.02;
const FRONT = CASE_Z + 0.02;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
/** Floor between the two deep ends. */
const FLOOR = -1.06;
/** The axle of the front wheels passes through the pan here, in a tunnel of its own. */
export const AXLE = { y: -1.24, z: 0.25, r: 0.3, end: 0.93 } as const;
/** Deep ends in front of the tunnel and behind it. The strainer draws from the rear one. */
const FRONT_SUMP = { y: -1.44, w: 1.36, d: 1.5, z: 1.5 };
export const REAR_SUMP = { y: -1.72, w: 1.4, d: 1.7, z: -1.02 };
type Sump = typeof FRONT_SUMP;

/** Outline of a level plate, w along X and d along Z. */
const level = (w: number, d: number, r: number, z: number): Shape => Kit.rect(w, d, r, 0, -z);
const opening = (w: number, d: number, r: number, z: number): Path => Kit.rectPath(w, d, r, 0, -z);
const frame = (w: number, d: number, wall: number, r: number, z: number): Shape => {
  const s = level(w, d, r, z);
  s.holes.push(opening(w - wall * 2, d - wall * 2, Math.max(0.05, r - wall), z));
  return s;
};

/** Cast aluminum pan with two deep ends. The drive shaft of a front wheel runs between them. */
export function pan(p: Part): void {
  p.add('alu', Kit.plan(frame(2.1, LENGTH, 0.13, 0.12, MIDDLE), SKIRT_Y - 0.07, SKIRT_Y - 0.012, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(frame(2.06, LENGTH - 0.03, 0.09, 0.1, MIDDLE), SKIRT_Y - 0.012, SKIRT_Y - 0.002, { bevel: 0 })); // prettier-ignore
  const open = { capTop: false, capBottom: false, seg: 5 };
  p.add('alu', Kit.loft([{ y: FLOOR, w: 1.66, d: LENGTH - 0.08, r: 0.2, z: MIDDLE }, { y: FLOOR + 0.06, w: 1.76, d: LENGTH - 0.03, r: 0.2, z: MIDDLE }, { y: SKIRT_Y - 0.06, w: 1.92, d: LENGTH - 0.02, r: 0.14, z: MIDDLE }], open)); // prettier-ignore
  p.add('alu', Kit.plan(frame(1.74, LENGTH - 0.12, 0.03, 0.16, MIDDLE), FLOOR + 0.03, SKIRT_Y - 0.07, { bevel: 0, curve: 5 })); // prettier-ignore
  const floor = level(1.68, LENGTH - 0.1, 0.18, MIDDLE);
  for (const { w, d, z } of [FRONT_SUMP, REAR_SUMP]) floor.holes.push(opening(w - 0.06, d - 0.06, 0.16, z));
  p.add('alu', Kit.plan(floor, FLOOR - 0.005, FLOOR + 0.03, { bevel: 0 }));
  for (const sump of [FRONT_SUMP, REAR_SUMP]) deepEnd(p, sump);
  tunnel(p);
  // Ribs and bolts along both sides
  for (const x of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const z = BACK + 0.2 + i * 0.46;
      if (Math.abs(z - AXLE.z) > 0.42) p.add('alu', Kit.at(Kit.box(0.05, 0.42, 0.035, 0.01), x * 0.9, -0.83, z, 0, 0, x * -0.2)); // prettier-ignore
      p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.99, SKIRT_Y - 0.072, z - 0.04, Math.PI));
    }
  }
  // Drain plug with its copper ring, low on the rear end
  const [x, y, z] = [-REAR_SUMP.w / 2, REAR_SUMP.y + 0.16, -1.2];
  p.add('alu', Kit.at(Kit.cyl(0.13, 0.08, 'x', 24), x, y, z));
  p.add('copper', Kit.at(Kit.ring(0.06, 0.085, 0.015, 'x', 24, 0), x - 0.047, y, z));
  p.add('zinc', Kit.at(Kit.hex(0.095, 0.07, 'x'), x - 0.09, y, z));
  p.anchors.push([-1.0, SKIRT_Y, 2.1], [1.0, SKIRT_Y, 2.1], [-1.0, SKIRT_Y, -1.7], [1.0, SKIRT_Y, -1.7]);
}

function deepEnd(p: Part, { y, w, d, z }: Sump): void {
  p.add('alu', Kit.loft([{ y, w: w - 0.16, d: d - 0.16, r: 0.16, z }, { y: y + 0.06, w: w - 0.02, d: d - 0.02, r: 0.18, z }, { y: FLOOR + 0.02, w: w + 0.1, d: d + 0.06, r: 0.18, z }], { capTop: false, seg: 5 })); // prettier-ignore
  p.add('alu', Kit.plan(frame(w - 0.06, d - 0.06, 0.025, 0.16, z), y + 0.05, FLOOR + 0.03, { bevel: 0, curve: 5 }));
  p.add('alu', Kit.plan(level(w - 0.1, d - 0.1, 0.16, z), y + 0.03, y + 0.05, { bevel: 0 }));
  for (let i = 0; i < 7; i++) p.add('alu', Kit.at(Kit.box(0.022, 0.045, d - 0.36, 0.006), -0.45 + i * 0.15, y - 0.015, z)); // prettier-ignore
}

/** Round tube across the pan, with a flange for the differential on one side and for the bearing on the other. */
function tunnel(p: Part): void {
  const { y, z, r, end } = AXLE;
  p.add('alu', Kit.at(Kit.ring(r - 0.04, r, end * 2 - 0.08, 'x', 36), 0, y, z));
  for (const s of [-1, 1]) {
    const flange = Kit.rect(0.92, 0.78, 0.12);
    Kit.hole(flange, 0, 0, r - 0.04);
    p.add(
      'alu',
      Kit.at(Kit.ext(flange, 0.08, { bevel: 0.01, curve: 14 }).rotateY(Math.PI / 2), s * (end - 0.04), y, z),
    );
    for (const dz of [-0.36, 0.36]) p.add('alu', Kit.at(Kit.box(0.2, 0.62, 0.05, 0.012), s * 0.8, y + 0.1, z + dz));
  }
}

/** Sheet below the crankshaft that keeps the oil in the rear end from sloshing. */
export function splashplate(p: Part): void {
  const { w, d, z } = REAR_SUMP;
  const s = level(w + 0.16, d - 0.3, 0.12, z - 0.12);
  for (const [i, x] of [-0.42, -0.14, 0.14, 0.42].entries()) for (let k = 0; k < 4; k++) if (i + k !== 3) s.holes.push(Kit.rectPath(0.16, 0.05, 0.02, x, 0.62 + k * 0.31)); // prettier-ignore
  p.add('satin', Kit.plan(s, -0.965, -0.953, { bevel: 0, curve: 5 }));
  for (const side of [-1, 1]) {
    p.add('satin', Kit.at(Kit.box(0.012, 0.09, d - 0.5, 0), side * 0.77, -0.99, z - 0.12));
    for (const dz of [-0.6, 0.5]) p.add('zinc', Kit.boltAt(0.03, 0.04, side * 0.7, -0.953, z + dz - 0.12));
  }
  p.anchors.push([0, -0.95, z]);
}

/** Tube on the intake side, and the stick with the marks for the oil level. */
export function dipstick(p: Part): void {
  const z = -0.62;
  p.add('alu', Kit.aim(Kit.cyl(0.055, 0.12, 'y', 16), [0.93, -0.76, z], [0.6, 0.8, 0]));
  p.add('rubber', Kit.aim(Kit.torus(0.034, 0.012, 'y', 18, 6), [0.97, -0.7, z], [0.6, 0.8, 0]));
  p.add('satin', Kit.tube([[0.95, -0.74, z], [1.06, -0.58, z], [1.1, -0.34, z], [1.06, 0.6, z], [1.03, 1.4, z], [1.16, 2.0, z], [1.5, 2.5, z], [1.58, 2.9, z + 0.02], [1.58, 3.3, z + 0.04]], 0.03, 56, 10)); // prettier-ignore
  p.add('steel', Kit.tube([[0.93, -0.77, z], [0.8, -0.95, z], [0.66, -1.2, z - 0.02], [0.6, -1.6, z - 0.04]], 0.011, 16, 6)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.box(0.24, 0.03, 0.07, 0.008), 1.0, 1.36, z), Kit.boltAt(0.03, 0.04, 0.92, 1.375, z));
  p.add('yellow', Kit.at(Kit.cyl(0.045, 0.08, 'y', 14), 1.58, 3.34, z + 0.04), Kit.at(Kit.torus(0.05, 0.013, 'x', 20, 6), 1.58, 3.42, z + 0.04)); // prettier-ignore
  p.anchors.push([1.58, 3.4, z], [1.06, 0.6, z]);
}
