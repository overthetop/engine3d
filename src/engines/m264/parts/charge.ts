import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { THROTTLE, TURBO, box } from '../shapes';
import { OUTLET, OUTWARD } from './turbo';

const { x: X, y: Y } = TURBO;
/** The charge air cooler stands low in front of the engine, behind the bumper: its middle and its size. */
const COOLER = { x: 0, y: -1.5, z: 3.96, w: 4.7, h: 0.84, d: 0.38 };
const [HOT_Y, COLD_Y] = [-1.5, -1.36];
const CLAMP = 0.05;

const clamp = (p: Part, at: Vec3, axis: Vec3, r: number) => p.add('zinc', Kit.aim(Kit.ring(r, r + 0.013, CLAMP, 'y', 26, 0), at, axis)); // prettier-ignore

/** Pipe of plastic that brings the filtered air from the filter down to the compressor. */
export function intakepipe(p: Part): void {
  p.add('plastic', Kit.tube([[1.79, 4.2, 1.68], [1.82, 4.2, 2.06], [1.62, 4.17, 2.6], [1.1, 4.08, 3.02], [0.3, 3.93, 3.28], [-0.6, 3.7, 3.5], [-1.4, 3.32, 3.74], [-2.02, 2.76, 3.98], [-2.28, 2.2, 4.04], [X, Y + 0.08, 3.92], [X, Y, 3.66], [X, Y, 3.4]], 0.235, 55, 20)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.lathe([[0.235, 0.18], [0.25, 0.18], [0.36, 0.06], [0.36, -0.14], [0.326, -0.14], [0.326, 0.02], [0.235, 0.14]], 30, 'z'), X, Y, 3.4)); // prettier-ignore
  clamp(p, [X, Y, 3.34], [0, 0, 1], 0.361);
  clamp(p, [1.79, 4.2, 1.74], [0, 0, 1], 0.242);
  // Bellows, which let the engine move against the car
  for (let i = 0; i < 6; i++) p.add('plastic', Kit.aim(Kit.torus(0.237, 0.022, 'y', 24, 5), [0.5 - i * 0.075, 3.968 - i * 0.0165, 3.222 + i * 0.02], [-1, -0.22, 0.27])); // prettier-ignore
  // Bracket on the front cover
  p.add('plastic', Kit.at(box(0.06, 0.05, 0.5, 0.01), 0.05, 3.62, 2.84), Kit.at(box(0.1, 0.16, 0.05, 0.01), 0.05, 3.58, 2.57)); // prettier-ignore
  p.anchors.push([-0.2, 3.82, 3.4], [-2.2, 2.4, 4.02]);
}

/** Hose that takes the hot, compressed air to the cooler. */
export function hotpipe(p: Part): void {
  const at = (along: number) => OUTLET.map((v, i) => v + OUTWARD[i] * along) as unknown as Vec3;
  const end: Vec3 = [COOLER.x - COOLER.w / 2 - 0.15, HOT_Y, COOLER.z];
  p.add('rubber', Kit.tube([at(0.14), at(0.34), [-3.24, -0.36, 3.5], [-3.22, -0.9, 3.72], [-3.08, -1.32, 3.9], [-2.82, HOT_Y + 0.01, COOLER.z], end], 0.18, 33, 16)); // prettier-ignore
  p.add('black', Kit.aim(Kit.ring(0.2, 0.275, 0.13, 'y', 24), at(0.13), OUTWARD));
  p.add('dark', Kit.at(Kit.cyl(0.175, 0.01, 'x', 20, 0), ...end));
  clamp(p, at(0.26), OUTWARD, 0.182);
  clamp(p, [end[0] - 0.06, HOT_Y, COOLER.z], [1, 0, 0], 0.184);
  for (let i = 0; i < 4; i++) p.add('rubber', Kit.aim(Kit.torus(0.18, 0.02, 'y', 18, 5), [-3.236, -0.44 - i * 0.08, 3.535 + i * 0.033], [0, -1, 0.42])); // prettier-ignore
  p.anchors.push([-3.24, -0.2, 3.42], [-3.1, -1.3, 3.9]);
}

/** Cooler with flat tubes and fins between two tanks. */
export function chargecooler(p: Part): void {
  const { x, y, z, w, h, d } = COOLER;
  const rows = 8;
  const step = (h - 0.08) / rows;
  for (let i = 0; i <= rows; i++) p.add('alu', Kit.at(box(w - 0.16, 0.026, d - 0.12, 0.006), x, y - h / 2 + 0.04 + i * step, z)); // prettier-ignore
  // Folded fins between the tubes
  const folds = 72;
  const line = (t: number) => Array.from({ length: folds + 1 }, (_, k) => [-(w - 0.2) / 2 + ((w - 0.2) * k) / folds, (k % 2 ? 1 : -1) * (step / 2 - 0.012) + t] as const); // prettier-ignore
  const fin = Kit.poly([...line(0), ...line(0.006).toReversed()]);
  for (let i = 0; i < rows; i++) p.add('satin', Kit.at(Kit.ext(fin, d - 0.14, { bevel: 0, curve: 1, crease: 0.2 }), x, y - h / 2 + 0.037 + (i + 0.5) * step, z)); // prettier-ignore
  for (const s of [-1, 1]) {
    p.add('black', Kit.at(Kit.loft([{ y: -h / 2, w: 0.14, d: d - 0.08, r: 0.05 }, { y: -h / 2 + 0.05, w: 0.2, d, r: 0.06 }, { y: h / 2 - 0.05, w: 0.2, d, r: 0.06 }, { y: h / 2, w: 0.14, d: d - 0.08, r: 0.05 }]), x + s * (w / 2), y, z)); // prettier-ignore
    for (let i = 0; i < 5; i++) p.add('black', Kit.at(box(0.22, 0.025, d + 0.02, 0.005), x + s * (w / 2), y - 0.34 + i * 0.17, z)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.cyl(0.06, 0.1, 'y', 10), x + s * (w / 2 - 0.3), y - h / 2 - 0.04, z));
    // Necks for the hot air and the cooled air
    p.add('black', Kit.at(Kit.ring(0.145, 0.176, 0.18, 'x', 18), x + s * (w / 2 + 0.14), s > 0 ? COLD_Y : HOT_Y, z));
  }
  p.anchors.push([x, y, z + d / 2]);
}

/** Pipe that leads the cooled air up to the throttle. */
export function coldpipe(p: Part): void {
  const [tx, ty, tz] = THROTTLE;
  const from = COOLER.x + COOLER.w / 2 + 0.15;
  p.add('alu', Kit.tube([[from + 0.1, COLD_Y, COOLER.z], [from + 0.34, COLD_Y + 0.02, COOLER.z], [3.04, -1.08, 3.92], [3.1, -0.5, 3.8], [3.08, 0.3, 3.7], [3.0, 1.1, 3.68], [2.92, 1.7, 3.7]], 0.185, 35, 16)); // prettier-ignore
  p.add('rubber', Kit.tube([[2.936, 1.56, 3.695], [2.9, 1.84, 3.7], [2.82, 2.24, 3.64], [tx + 0.02, ty - 0.02, 3.44], [tx, ty, tz + 0.2]], 0.215, 19, 20)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.3, 0.16, 'z', 24), tx, ty, tz + 0.23), Kit.at(Kit.ring(0.15, 0.205, 0.26, 'x', 24), from + 0.04, COLD_Y, COOLER.z)); // prettier-ignore
  clamp(p, [tx, ty, tz + 0.23], [0, 0, 1], 0.3);
  clamp(p, [2.926, 1.64, 3.698], [-0.1, 1, 0.02], 0.217);
  clamp(p, [from + 0.08, COLD_Y, COOLER.z], [1, 0, 0], 0.206);
  // Seat of the pressure and temperature sensors
  p.add('alu', Kit.aim(box(0.16, 0.06, 0.24, 0.012), CHARGE_SEAT, [1, 0.1, 0]));
  p.anchors.push([3.08, 0.3, 3.7], [2.85, 2.1, 3.66]);
}
/** Where the sensors sit on the cold pipe. */
export const CHARGE_SEAT: Vec3 = [3.25, 0.72, 3.68];
