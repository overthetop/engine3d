import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { THROTTLE, TURBO } from '../shapes';
import { OUTLET } from './turbo';

const { x: X, y: Y, compressor: COLD } = TURBO;
/** The charge air cooler stands in front of the engine: its middle and its size. */
const COOLER = { x: -1.28, y: 0.72, z: 3.3, w: 1.0, h: 1.9, d: 0.42 };
const CLAMP = 0.045;

const clamp = (p: Part, at: Vec3, axis: Vec3, r: number) => p.add('zinc', Kit.aim(Kit.ring(r, r + 0.013, CLAMP, 'y', 26, 0), at, axis)); // prettier-ignore

/** Pipe of plastic that brings the filtered air from the filter down to the compressor. */
export function intakepipe(p: Part): void {
  p.add('plastic', Kit.tube([[1.32, 3.92, 1.68], [1.48, 3.94, 2.02], [1.5, 3.95, 2.45], [1.16, 3.92, 2.86], [0.7, 3.86, 3.14], [0.1, 3.78, 3.27], [-0.6, 3.66, 3.36], [-1.2, 3.34, 3.24], [-1.62, 2.86, 2.9], [-1.79, 2.34, 2.74], [X, Y + 0.06, 2.52], [X, Y, COLD + 0.38]], 0.215, 64, 22)); // prettier-ignore
  clamp(p, [X, Y, COLD + 0.42], [0, 0, 1], 0.222);
  clamp(p, [1.32, 3.92, 1.74], [0, 0, 1], 0.222);
  for (const [at, axis] of [[[0.3, 3.81, 3.215], [1, 0.1, -0.05]], [[0.16, 3.79, 3.235], [1, 0.1, -0.04]], [[0.02, 3.768, 3.245], [1, 0.11, 0]]] as const) p.add('plastic', Kit.aim(Kit.torus(0.216, 0.02, 'y', 22, 5), at, axis)); // prettier-ignore
  // Bracket on the front cover
  p.add('plastic', Kit.at(Kit.box(0.06, 0.05, 0.46, 0.01), 0, 3.55, 2.78), Kit.at(Kit.box(0.1, 0.16, 0.05, 0.01), 0, 3.5, 2.56)); // prettier-ignore
  p.anchors.push([-0.2, 3.74, 3.13], [X, 2.6, 2.8]);
}

/** Hose that takes the hot, compressed air to the cooler. */
export function hotpipe(p: Part): void {
  const top = COOLER.y + COOLER.h / 2;
  p.add('rubber', Kit.tube([[OUTLET, Y - 0.7, COLD], [OUTLET, Y - 0.95, COLD], [OUTLET + 0.02, Y - 1.25, COLD + 0.1], [OUTLET + 0.06, Y - 1.4, COLD + 0.42], [OUTLET + 0.1, Y - 1.36, COLD + 0.82], [OUTLET + 0.16, 0.52, COLD + 1.1], [OUTLET + 0.34, 0.52, 3.16], [COOLER.x - COOLER.w / 2 - 0.13, 0.56, COOLER.z]], 0.17, 46, 20)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.165, 0.01, 'x', 20, 0), COOLER.x - COOLER.w / 2 - 0.125, 0.56, COOLER.z));
  clamp(p, [OUTLET, Y - 0.78, COLD], [0, 1, 0], 0.172);
  for (const t of [0, 0.07, 0.14]) p.add('rubber', Kit.at(Kit.torus(0.17, 0.018, 'y', 20, 5), OUTLET, Y - 0.9 - t, COLD + t * 0.1)); // prettier-ignore
  p.anchors.push([OUTLET + 0.02, Y - 1.25, COLD + 0.1], [OUTLET + 0.1, top - 1.1, 2.7]);
}

/** Cooler with flat tubes and fins between two tanks. */
export function chargecooler(p: Part): void {
  const { x, y, z, w, h, d } = COOLER;
  const rows = 15;
  const step = (h - 0.1) / rows;
  for (let i = 0; i <= rows; i++) p.add('alu', Kit.at(Kit.box(w - 0.16, 0.034, d - 0.12, 0.006), x, y - h / 2 + 0.05 + i * step, z)); // prettier-ignore
  // Folded fins between the tubes
  const folds = 24;
  const line = (t: number) => Array.from({ length: folds + 1 }, (_, k) => [-(w - 0.2) / 2 + ((w - 0.2) * k) / folds, (k % 2 ? 1 : -1) * (step / 2 - 0.016) + t] as const); // prettier-ignore
  const fin = Kit.poly([...line(0), ...line(0.006).toReversed()]);
  for (let i = 0; i < rows; i++) p.add('satin', Kit.at(Kit.ext(fin, d - 0.14, { bevel: 0, curve: 1, crease: 0.2 }), x, y - h / 2 + 0.047 + (i + 0.5) * step, z)); // prettier-ignore
  for (const s of [-1, 1]) {
    p.add('plastic', Kit.at(Kit.loft([{ y: -h / 2, w: 0.14, d: d - 0.08, r: 0.05 }, { y: -h / 2 + 0.05, w: 0.18, d, r: 0.06 }, { y: h / 2 - 0.05, w: 0.18, d, r: 0.06 }, { y: h / 2, w: 0.14, d: d - 0.08, r: 0.05 }]), x + s * (w / 2), y, z)); // prettier-ignore
    for (let i = 0; i < 7; i++) p.add('plastic', Kit.at(Kit.box(0.2, 0.025, d + 0.02, 0.005), x + s * (w / 2), y - 0.78 + i * 0.26, z)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.cyl(0.06, 0.1, 'y', 14), x + s * 0.34, y - h / 2 - 0.04, z));
  }
  // Necks for the hot air and the cooled air
  p.add('plastic', Kit.at(Kit.ring(0.14, 0.17, 0.16, 'x', 24), x - w / 2 - 0.13, 0.56, z));
  p.add('plastic', Kit.at(Kit.ring(0.14, 0.17, 0.16, 'x', 24), x + w / 2 + 0.13, 1.28, z));
  p.anchors.push([x, y, z + d / 2]);
}

/** Pipe that leads the cooled air up to the throttle. */
export function coldpipe(p: Part): void {
  const [tx, ty, tz] = THROTTLE;
  const from = COOLER.x + COOLER.w / 2 + 0.16;
  p.add('plastic', Kit.tube([[from, 1.28, COOLER.z], [from + 0.26, 1.29, COOLER.z], [0.1, 1.34, 3.32], [0.66, 1.56, 3.34], [1.2, 1.98, 3.3], [1.58, 2.38, 3.12], [tx - 0.02, ty - 0.03, 2.86], [tx, ty, tz + 0.22]], 0.19, 48, 20)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.262, 0.16, 'z', 28), tx, ty, tz + 0.2));
  clamp(p, [tx, ty, tz + 0.2], [0, 0, 1], 0.262);
  clamp(p, [from + 0.05, 1.28, COOLER.z], [1, 0, 0], 0.192);
  // Seat of the pressure and temperature sensors
  p.add('plastic', Kit.aim(Kit.box(0.16, 0.06, 0.22, 0.012), CHARGE_SEAT, [-0.45, 0.85, 0]));
  p.anchors.push([0.66, 1.56, 3.34], [1.58, 2.38, 3.12]);
}
/** Where the sensors sit on the cold pipe. */
export const CHARGE_SEAT: Vec3 = [0.76, 1.84, 3.33];
