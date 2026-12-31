import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { PORT_IN, runnerPath } from '../shapes';

/** Middle of the plenum, and z of its two ends. */
export const PLENUM = { x: 1.84, y: 2.4, rear: -1.62, front: 1.4 };
const LONG = PLENUM.front - PLENUM.rear;
const MIDDLE = (PLENUM.front + PLENUM.rear) / 2;
/** Middle of the throttle housing. */
export const THROTTLE_Z = 1.64;

/** Plastic manifold with four runners, flaps in front of the ports, and the throttle. */
export function intake(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.46, 0.44, 0.1);
  p.add('plastic', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2), x + 0.075, y, 0));
  for (const z of dims.bores) {
    p.add('plastic', Kit.tube(runnerPath(z), 0.18, 24, 20));
    // Weld seams of the two shells along each runner, and ribs across it
    const path = runnerPath(z);
    for (const s of [-1, 1]) p.add('plastic', Kit.tube(path.map(([px, py]) => [px, py, z + s * 0.182] as const), 0.022, 20, 5)); // prettier-ignore
    for (const [px, py, turn] of [[1.2, 3.12, -1.27], [1.5, 3.155, -1.72], [1.76, 3.01, -2.35]]) p.add('plastic', Kit.at(Kit.ring(0.175, 0.2, 0.025, 'y', 26, 0.004), px, py, z, 0, 0, turn)); // prettier-ignore
    for (const s of [-0.22, 0.22]) p.add('zinc', Kit.boltAt(0.03, 0.045, x + 0.1, y + 0.17, z + s, 0, 0, -Math.PI / 2));
  }
  plenum(p);
  flaps(p);
  throttle(p);
  p.anchors.push(...dims.bores.map((z) => [1.36, 3.16, z] as const), [PLENUM.x, PLENUM.y, THROTTLE_Z]);
}

function plenum(p: Part): void {
  const { x, y } = PLENUM;
  const slice = (at: number, w: number, h: number) => ({ y: at, w, d: h, r: Math.min(w, h) * 0.34 });
  const half = LONG / 2;
  p.add('plastic', Kit.at(Kit.loft([slice(-half, 0.4, 0.44), slice(0.05 - half, 0.54, 0.58), slice(0.12 - half, 0.6, 0.64), slice(half - 0.3, 0.6, 0.64), slice(half - 0.1, 0.5, 0.52), slice(half, 0.46, 0.46)], { seg: 7 }), x, y, MIDDLE, Math.PI / 2)); // prettier-ignore
  // Ribs around the box and along its outer face
  const hoop = Kit.rect(0.66, 0.7, 0.22);
  for (let i = 0; i < 8; i++) p.add('plastic', Kit.at(Kit.ext(hoop, 0.025, { bevel: 0.005, curve: 7 }), x, y, PLENUM.rear + 0.24 + i * 0.35)); // prettier-ignore
  for (const dy of [-0.16, 0, 0.16]) p.add('plastic', Kit.at(Kit.box(0.03, 0.024, LONG - 0.42, 0.005), x + 0.31, y + dy, MIDDLE - 0.06)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.04, 0.035, LONG - 0.36, 0.008), x - 0.31, y - 0.02, MIDDLE - 0.05));
  // Feet down to the block
  for (const z of [0.44, -0.88]) {
    p.add('forged', Kit.at(Kit.box(0.6, 0.05, 0.1, 0.012), x - 0.42, y - 0.52, z, 0, 0, 0.75), Kit.at(Kit.box(0.44, 0.05, 0.1, 0.012), 0.98, 1.62, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.036, 0.05, x - 0.2, y - 0.36, z, Math.PI));
  }
  p.label('EA888', 0.6, 0.14, [x + 0.3285, y - 0.08, -0.12, 0, Math.PI / 2, 0], { color: '#8b9198', metalness: 0.1 });
}

/** A vacuum motor turns one shaft with four flaps. Closed, they let the air tumble into the cylinder. */
function flaps(p: Part): void {
  const [x, y] = [0.98, 2.74];
  p.add('steel', Kit.at(Kit.cyl(0.022, 3.4, 'z', 12), x, y, 0.02));
  for (const z of dims.bores) p.add('plastic', Kit.at(Kit.box(0.09, 0.1, 0.16, 0.012), x, y + 0.02, z));
  p.add('zinc', Kit.at(Kit.box(0.14, 0.035, 0.03, 0.006), x + 0.05, y, 1.72));
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.04], [0.145, 0.05], [0.145, 0.07], [0.13, 0.08], [0.11, 0.13], [0.03, 0.14], [0.03, 0.2], [0, 0.2]], 30), x + 0.12, y - 0.48, 1.78)); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.36, 'y', 8), x + 0.11, y - 0.14, 1.75));
}

function throttle(p: Part): void {
  const { x, y } = PLENUM;
  const z = THROTTLE_Z;
  const plate = Kit.rect(0.6, 0.6, 0.12);
  Kit.hole(plate, 0, 0, 0.225);
  p.add('plastic', Kit.at(Kit.ext(plate, 0.06), x, y, PLENUM.front + 0.03));
  p.add('diecast', Kit.at(Kit.ext(plate, 0.05), x, y, z - 0.14), Kit.at(Kit.ring(0.22, 0.27, 0.34, 'z', 40), x, y, z), Kit.at(Kit.ext(plate, 0.04), x, y, z + 0.12)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.224, 0.01, 'z', 32, 0), x, y, z - 0.15));
  p.add('brass', Kit.at(Kit.cyl(0.219, 0.012, 'z', 32, 0.003), x, y, z + 0.02, 0.16));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.62, 'x', 12), x, y, z + 0.02));
  // Motor below the bore, and the gears beside it under a plastic lid
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.42, 'x', 26), x - 0.02, y - 0.36, z + 0.01), Kit.at(Kit.box(0.4, 0.2, 0.2, 0.03), x - 0.02, y - 0.27, z + 0.01)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.09, 0.72, 0.3, 0.03), x + 0.32, y - 0.14, z + 0.01));
  for (const dx of [-0.24, 0.24]) for (const dy of [-0.24, 0.24]) p.add('zinc', Kit.boltAt(0.03, 0.04, x + dx, y + dy, z + 0.14, Math.PI / 2)); // prettier-ignore
  // Charge air comes up from the cooler
  p.add('rubber', Kit.tube([[x, y, z + 0.13], [x, y, z + 0.3], [x + 0.07, y - 0.1, z + 0.48], [x + 0.14, y - 0.32, z + 0.58], [x + 0.17, y - 0.58, z + 0.6]], 0.255, 26, 26)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.256, 0.268, 0.045, 'z', 36, 0), x, y, z + 0.2));
  p.add('dark', Kit.at(Kit.cyl(0.215, 0.01, 'y', 26, 0), x + 0.17, y - 0.582, z + 0.6));
}
