import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { TURBO } from '../shapes';
import { FILTER } from './cover';
import { VALVE_FRONT } from './egr';
import { OUTLET } from './turbo';

const { x: X, y: Y, r: R, from: FROM, to: TO } = FILTER;
/** Hot-film meter on the front of the trough. */
export const METER: Vec3 = [X, Y, TO + 0.17];
/** Mouth of the compressor. */
const INLET: Vec3 = [TURBO.x, TURBO.y, TURBO.compressor + 0.36];
/** Sensor for the temperature of the charge air, in the pipe from the cooler. */
export const CHARGE_TEMP: Vec3 = [1.71, 3.14, 2.94];

const clamp = (p: Part, r: number, g: (ring: BufferGeometry) => BufferGeometry) => p.add('zinc', g(Kit.ring(r, r + 0.013, 0.045, 'y', 32, 0))); // prettier-ignore

/** Lid over the trough, and the snout at the rear through which the engine breathes in. */
export function airfilter(p: Part): void {
  const long = TO - FROM;
  const roof = (r: number): Vec2[] => [[r, 0], [r - 0.01, 0.12], [r - 0.07, 0.25], [r - 0.18, 0.31], [-r + 0.18, 0.31], [-r + 0.07, 0.25], [-r + 0.01, 0.12], [-r, 0]]; // prettier-ignore
  const inner = Kit.inset(roof(R), 0.03).map(([x, y]): Vec2 => [x, Math.max(0, y < 0.05 ? 0 : y)]);
  p.add('black', Kit.at(Kit.ext(Kit.poly([...roof(R), ...inner.toReversed()]), long, { bevel: 0, crease: 0.8 }), X, Y, (FROM + TO) / 2)); // prettier-ignore
  for (const z of [FROM + 0.02, TO - 0.02]) p.add('black', Kit.at(Kit.ext(Kit.poly(roof(R)), 0.04, { bevel: 0.01 }), X, Y, z)); // prettier-ignore
  for (const z of [-1.2, -0.55, 0.1, 0.75, 1.35]) p.add('black', Kit.at(Kit.box(0.42, 0.025, 0.04, 0.008), X, Y + 0.315, z)); // prettier-ignore
  for (const z of [-1.6, 0, 1.55]) for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.03, 0.04, X + s * (R + 0.01), Y + 0.035, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(R * 2 + 0.05, 0.035, long, 0.008), X, Y + 0.016, (FROM + TO) / 2));
  // Snout
  p.add('black', Kit.at(Kit.loft([{ y: 0, w: 0.5, d: 0.34, r: 0.08 }, { y: 0.2, w: 0.48, d: 0.32, r: 0.08, x: 0.02 }, { y: 0.4, w: 0.42, d: 0.3, r: 0.08, x: 0.08 }], { capTop: false }), X, Y + 0.02, FROM + 0.01, -Math.PI / 2)); // prettier-ignore
  p.add('dark', Kit.at(Kit.box(0.38, 0.26, 0.006, 0), X + 0.078, Y + 0.02, FROM - 0.38));
  p.anchors.push([X, Y + 0.3, 0.6], [X, Y + 0.3, -1.2]);
}

/** Round paper cartridge. The air passes from outside to inside and leaves at the front. */
export function airelement(p: Part): void {
  const [from, to] = [FROM + 0.12, TO - 0.03];
  const middle = (from + to) / 2;
  p.add('filter', Kit.at(Kit.gear(0.27, 56, to - from - 0.08, { bore: 0.17, depth: 0.09, bevel: 0 }), X, Y, middle));
  p.add('rubber', Kit.at(Kit.ring(0.165, 0.29, 0.05, 'z', 44), X, Y, to - 0.01), Kit.at(Kit.cyl(0.285, 0.05, 'z', 44), X, Y, from + 0.01)); // prettier-ignore
  for (const z of [-0.95, -0.2, 0.55]) p.add('nylon', Kit.at(Kit.ring(0.268, 0.276, 0.02, 'z', 40, 0), X, Y, z));
  p.anchors.push([X, Y + 0.27, 0]);
}

/** Round housing with a heated film in the stream of air. */
export function airmeter(p: Part): void {
  const [x, y, z] = METER;
  const put = (finish: Finish, g: BufferGeometry, dz = 0) => p.add(finish, Kit.at(g, x, y, z + dz));
  put('black', Kit.ring(0.205, 0.238, 0.24, 'z', 42));
  for (const dz of [-0.1, 0.1]) put('black', Kit.ring(0.23, 0.258, 0.04, 'z', 42), dz);
  for (const a of [0.5, 2.6, 4.7]) {
    const [dx, dy] = [Math.cos(a) * 0.28, Math.sin(a) * 0.28];
    p.add('black', Kit.at(Kit.cyl(0.05, 0.05, 'z', 14), x + dx, y + dy, z - 0.1));
    p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], z - 0.075, 1, 0.024));
  }
  p.add('black', Kit.at(Kit.box(0.12, 0.16, 0.16, 0.02), x - 0.27, y, z));
  // The bridge in the middle carries the film; a grid smooths the air before it
  p.add('nylon', Kit.at(Kit.box(0.3, 0.07, 0.1, 0.01), x - 0.06, y, z));
  p.add('copper', Kit.at(Kit.box(0.07, 0.04, 0.004, 0), x + 0.01, y, z + 0.052));
  for (let i = -3; i <= 3; i++) {
    const half = Math.sqrt(0.2 ** 2 - (i * 0.055) ** 2) * 2;
    p.add('dark', Kit.at(Kit.box(0.008, half, 0.02, 0), x + i * 0.055, y, z - 0.1));
    p.add('dark', Kit.at(Kit.box(half, 0.008, 0.02, 0), x, y + i * 0.055, z - 0.1));
  }
  p.anchors.push([x, y, z]);
}

/** Wide pipe from the meter around the front and down to the compressor. The crankcase gas joins it on the way. */
export function airpipe(p: Part): void {
  const [mx, my, mz] = METER;
  const [ix, iy, iz] = INLET;
  p.add('plastic', Kit.tube([[mx, my, mz + 0.12], [mx, my, mz + 0.24], [mx - 0.12, my - 0.02, mz + 0.5], [-1.0, 3.98, 2.62], [-1.42, 3.5, 2.7], [-1.62, 2.98, 2.56], [-1.58, 2.44, 2.2], [ix - 0.03, iy + 0.1, 1.78], [ix, iy, iz + 0.38]], 0.215, 52, 24)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.205, 0.255, 0.06, 'z', 40), mx, my, mz + 0.15));
  // Bellows at the compressor
  for (let i = 0; i < 5; i++)
    p.add('rubber', Kit.at(Kit.torus(0.215, 0.026, 'z', 30, 5), ix, iy, iz + 0.12 + i * 0.05));
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.232, 0.36, 'z', 28, 0), ix, iy, iz + 0.2));
  clamp(p, 0.233, (g) => Kit.at(g, ix, iy, iz + 0.04, Math.PI / 2));
  // Hose from the pressure valve on the cover, with a small heater against ice where it ends
  p.add('rubber', Kit.tube([[0.3, 4.06, 0.28], [0.22, 4.2, 0.5], [0.1, 4.42, 0.86], [0.06, 4.47, 1.3], [0.02, 4.45, 1.8], [-0.04, 4.36, 2.2], [-0.24, 4.14, 2.64], [-0.6, 3.92, 2.86], [-0.9, 3.86, 2.82], [-1.06, 3.84, 2.72]], 0.055, 52, 12)); // prettier-ignore
  p.add('black', Kit.aim(Kit.cyl(0.08, 0.12, 'y', 20), [-0.93, 3.87, 2.8], [-0.4, -0.05, -0.25]));
  p.anchors.push([-1.5, 3.4, 2.7], [ix, iy, iz + 0.3]);
}

/** Pipe for the hot compressed air, over the side and down to the cooler in front. */
export function hotpipe(p: Part): void {
  const [x, y, z] = OUTLET;
  p.add('black', Kit.at(Kit.ring(0.15, 0.215, 0.07, 'y', 34), x, y + 0.035, z));
  p.add('rubber', Kit.at(Kit.torus(0.17, 0.014, 'y', 34, 6), x, y + 0.004, z));
  for (const a of [0.4, 2.5, 4.6]) p.add('zinc', Kit.boltAt(0.028, 0.04, x + Math.cos(a) * 0.2, y + 0.07, z + Math.sin(a) * 0.2)); // prettier-ignore
  p.add('plastic', Kit.tube([[x, y + 0.05, z], [x, y + 0.2, z + 0.02], [x - 0.1, y + 0.36, z + 0.18], [x - 0.26, y + 0.3, z + 0.5], [x - 0.34, y - 0.02, z + 0.8], [x - 0.36, 1.7, z + 1.1], [x - 0.36, 1.15, z + 1.45]], 0.165, 40, 22)); // prettier-ignore
  p.add('rubber', Kit.tube([[x - 0.36, 1.3, z + 1.36], [x - 0.36, 1.1, z + 1.48], [x - 0.35, 0.95, z + 1.6]], 0.182, 8, 22)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.15, 0.008, 'y', 24, 0), [x - 0.35, 0.949, z + 1.601], [0.01, -0.15, 0.12]));
  p.anchors.push([x - 0.3, y + 0.2, z + 0.6]);
}

/** Pipe for the cooled air, from the cooler in front up to the valve on the manifold. */
export function coldpipe(p: Part): void {
  const [x, y, z] = VALVE_FRONT;
  p.add('plastic', Kit.tube([[x, y, z - 0.06], [x, y, z + 0.16], [x + 0.12, y - 0.02, z + 0.44], [x + 0.42, y - 0.12, z + 0.66], [x + 0.74, y - 0.4, z + 0.72], [2.1, 2.1, 3.06], [2.12, 1.6, 3.08], [2.06, 1.1, 3.12]], 0.19, 44, 24)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.235, 0.14, 'z', 38), x, y, z - 0.03));
  clamp(p, 0.236, (g) => Kit.at(g, x, y, z - 0.03, Math.PI / 2));
  p.add(
    'rubber',
    Kit.tube(
      [
        [2.08, 1.26, 3.1],
        [2.05, 1.05, 3.12],
        [2.0, 0.86, 3.14],
      ],
      0.206,
      8,
      24,
    ),
  );
  p.add('dark', Kit.aim(Kit.cyl(0.17, 0.008, 'y', 26, 0), [2.0, 0.859, 3.14], [-0.05, -0.19, 0.02]));
  // Boss of the temperature sensor
  p.add('plastic', Kit.at(Kit.cyl(0.08, 0.12, 'y', 18), CHARGE_TEMP[0], CHARGE_TEMP[1] - 0.06, CHARGE_TEMP[2]));
  p.anchors.push([2.1, 1.7, 3.08]);
}
