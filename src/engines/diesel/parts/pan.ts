import type { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { HALF, SKIRT_Y } from '../shapes';

const BACK = -HALF - 0.01;
const FRONT = HALF + 0.25;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
/** Floor at the flywheel end, and the deep end below the pump. */
const FLOOR = -1.0;
export const SUMP = { y: -1.64, w: 1.56, d: 1.9, z: 1.18 } as const;

/** Outline of a level plate, w along X and d along Z. */
const level = (w: number, d: number, r: number, z: number): Shape => Kit.rect(w, d, r, 0, -z);
const frame = (w: number, d: number, wall: number, r: number, z: number): Shape => {
  const s = level(w, d, r, z);
  s.holes.push(Kit.rectPath(w - wall * 2, d - wall * 2, Math.max(0.05, r - wall), 0, -z));
  return s;
};

/** Cast aluminum pan with cooling ribs, deep at the belt end where the pump draws its oil. */
export function pan(p: Part): void {
  // The flange is narrow in front, where the belt of the pump runs down behind it
  const flange = (inset: number, wall: number) => {
    const s = level(2.1 - inset * 2, LENGTH - inset * 2, 0.11, MIDDLE);
    s.holes.push(Kit.rectPath(2.1 - wall * 2, LENGTH - wall - 0.05, 0.05, 0, -MIDDLE - wall / 2 + 0.025));
    return s;
  };
  p.add('alu', Kit.plan(flange(0, 0.13), SKIRT_Y - 0.07, SKIRT_Y - 0.01, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(flange(0.015, 0.1), SKIRT_Y - 0.01, SKIRT_Y - 0.001, { bevel: 0 })); // prettier-ignore
  const open = { capTop: false, capBottom: false, seg: 5 };
  p.add('alu', Kit.loft([{ y: FLOOR, w: 1.72, d: LENGTH - 0.08, r: 0.2, z: MIDDLE }, { y: FLOOR + 0.06, w: 1.8, d: LENGTH - 0.03, r: 0.2, z: MIDDLE }, { y: SKIRT_Y - 0.06, w: 1.94, d: LENGTH - 0.02, r: 0.14, z: MIDDLE }], open)); // prettier-ignore
  p.add('alu', Kit.plan(frame(1.78, LENGTH - 0.06, 0.025, 0.16, MIDDLE), FLOOR + 0.03, SKIRT_Y - 0.07, { bevel: 0, curve: 5 })); // prettier-ignore
  const { y, w, d, z } = SUMP;
  const floor = level(1.74, LENGTH - 0.1, 0.18, MIDDLE);
  floor.holes.push(Kit.rectPath(w - 0.06, d - 0.06, 0.16, 0, -z));
  p.add('alu', Kit.plan(floor, FLOOR - 0.005, FLOOR + 0.03, { bevel: 0 }));
  p.add('alu', Kit.loft([{ y, w: w - 0.16, d: d - 0.16, r: 0.16, z }, { y: y + 0.06, w: w - 0.02, d: d - 0.02, r: 0.18, z }, { y: FLOOR + 0.02, w: w + 0.1, d: d + 0.02, r: 0.18, z }], { capTop: false, seg: 5 })); // prettier-ignore
  p.add('alu', Kit.plan(frame(w - 0.06, d - 0.06, 0.025, 0.16, z), y + 0.05, FLOOR + 0.03, { bevel: 0, curve: 5 }));
  p.add('alu', Kit.plan(level(w - 0.1, d - 0.1, 0.16, z), y + 0.03, y + 0.05, { bevel: 0 }));
  for (let i = 0; i < 8; i++) p.add('alu', Kit.at(Kit.box(0.022, 0.045, d - 0.36, 0.006), -0.52 + i * 0.15, y - 0.015, z)); // prettier-ignore
  for (const x of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const at = BACK + 0.2 + i * 0.455;
      const deep = at > 0.25;
      p.add('alu', Kit.at(Kit.box(0.05, deep ? 0.98 : 0.38, 0.035, 0.01), x * (deep ? 0.84 : 0.91), deep ? -1.06 : -0.78, at, 0, 0, x * -0.16)); // prettier-ignore
      p.add('zinc', Kit.boltAt(0.034, 0.045, x * 0.99, SKIRT_Y - 0.072, at - 0.04, Math.PI));
    }
  }
  // Drain plug with its seal, low at the back of the deep end
  const back = z - d / 2;
  p.add('alu', Kit.at(Kit.cyl(0.13, 0.1, 'z', 24), -0.3, y + 0.18, back));
  p.add('copper', Kit.at(Kit.ring(0.06, 0.085, 0.015, 'z', 24, 0), -0.3, y + 0.18, back - 0.056));
  p.add('zinc', Kit.at(Kit.hex(0.095, 0.07, 'z'), -0.3, y + 0.18, back - 0.1));
  p.anchors.push([-1.0, SKIRT_Y, 1.9], [1.0, SKIRT_Y, 1.9], [-1.0, SKIRT_Y, -1.7], [1.0, SKIRT_Y, -1.7]);
}

/** Upper end of the dipstick's tube, between the air cooler and the pump for the fuel. */
const HANDLE: Vec3 = [2.06, 3.16, 0.9];

/** Tube on the intake side, and the stick with the marks for the oil level. */
export function dipstick(p: Part): void {
  const z = 1.06;
  const [hx, hy, hz] = HANDLE;
  p.add('alu', Kit.aim(Kit.cyl(0.055, 0.12, 'y', 16), [0.94, -0.74, z], [0.7, 0.7, 0]));
  p.add('satin', Kit.tube([[0.96, -0.72, z], [1.1, -0.5, z], [1.18, -0.1, z + 0.02], [1.34, 0.6, z + 0.06], [1.62, 1.16, 1.16], [1.9, 1.7, 1.1], [2.04, 2.3, 0.96], [hx, hy - 0.1, hz]], 0.03, 56, 10)); // prettier-ignore
  p.add('steel', Kit.tube([[0.94, -0.75, z], [0.8, -0.95, z - 0.04], [0.66, -1.3, z - 0.1], [0.6, -1.56, z - 0.12]], 0.011, 16, 6)); // prettier-ignore
  p.add('orange', Kit.at(Kit.cyl(0.045, 0.1, 'y', 14), hx, hy - 0.06, hz), Kit.at(Kit.torus(0.055, 0.014, 'x', 20, 6), hx, hy + 0.04, hz)); // prettier-ignore
  p.anchors.push([hx, hy, hz], [1.34, 0.6, 1.12]);
}
