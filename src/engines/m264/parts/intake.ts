import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { PLENUM, PORT_IN, runnerPath, THROTTLE } from '../shapes';

const LONG = PLENUM.front - PLENUM.rear;
const MIDDLE = (PLENUM.front + PLENUM.rear) / 2;

/** Manifold of two plastic shells. Its four runners are short, so that boost builds up quickly. */
export function manifold(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.5, 0.42, 0.1);
  p.add('plastic', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2), x + 0.075, y, 0));
  for (const z of dims.bores) {
    const path = runnerPath(z);
    p.add('plastic', Kit.tube(path, 0.18, 12, 18));
    for (const s of [-1, 1]) p.add('plastic', Kit.tube(path.map(([px, py]) => [px, py, z + s * 0.182] as const), 0.022, 10, 4)); // prettier-ignore
    p.add('plastic', Kit.at(Kit.ring(0.175, 0.2, 0.025, 'x', 18, 0), 1.14, 2.805, z));
    for (const s of [-0.24, 0.24]) p.add('zinc', Kit.boltAt(0.03, 0.045, x + 0.1, y + 0.14, z + s, 0, 0, -Math.PI / 2));
  }
  plenum(p);
  // Elbow from the throttle into the front of the plenum
  const [tx, ty, tz] = THROTTLE;
  p.add('plastic', Kit.tube([[tx, ty, tz - 0.16], [tx - 0.03, ty + 0.01, 2.0], [tx - 0.14, ty + 0.03, 1.8], [PLENUM.x + 0.02, PLENUM.y, 1.58]], 0.245, 16, 24)); // prettier-ignore
  const plate = Kit.rect(0.6, 0.6, 0.12);
  Kit.hole(plate, 0, 0, 0.225);
  p.add('plastic', Kit.at(Kit.ext(plate, 0.06), tx, ty, tz - 0.19));
  p.anchors.push(...dims.bores.map((z) => [1.2, 2.98, z] as const));
}

function plenum(p: Part): void {
  const { x, y } = PLENUM;
  const slice = (at: number, w: number, h: number) => ({ y: at, w, d: h, r: Math.min(w, h) * 0.34 });
  const half = LONG / 2;
  p.add('plastic', Kit.at(Kit.loft([slice(-half, 0.34, 0.5), slice(0.05 - half, 0.46, 0.64), slice(0.12 - half, 0.52, 0.72), slice(half - 0.3, 0.52, 0.72), slice(half - 0.1, 0.5, 0.58), slice(half, 0.46, 0.5)], { seg: 7 }), x, y, MIDDLE, Math.PI / 2)); // prettier-ignore
  // Ribs around the box and along its outer face
  const hoop = Kit.rect(0.575, 0.78, 0.2);
  for (let i = 0; i < 9; i++) p.add('plastic', Kit.at(Kit.ext(hoop, 0.025, { bevel: 0.005, curve: 5 }), x, y, PLENUM.rear + 0.24 + i * 0.35)); // prettier-ignore
  for (const dy of [-0.18, 0, 0.18]) p.add('plastic', Kit.at(Kit.box(0.03, 0.024, LONG - 0.42, 0.005), x + 0.27, y + dy, MIDDLE - 0.06)); // prettier-ignore
  // Seam where the two shells are welded
  p.add('plastic', Kit.at(Kit.box(0.045, 0.035, LONG - 0.34, 0.008), x - 0.02, y + 0.385, MIDDLE - 0.05), Kit.at(Kit.box(0.045, 0.035, LONG - 0.34, 0.008), x - 0.02, y - 0.385, MIDDLE - 0.05)); // prettier-ignore
  // Feet down to the block
  for (const z of [0.52, -1.0]) {
    p.add('forged', Kit.at(Kit.box(0.06, 0.62, 0.1, 0.012), x - 0.24, y - 0.62, z, 0, 0, -0.5), Kit.at(Kit.box(0.38, 0.05, 0.1, 0.012), 0.94, 1.78, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.036, 0.05, x - 0.05, y - 0.4, z, Math.PI));
  }
}

/** Aluminum housing with a round plate, turned by an electric motor. */
export function throttle(p: Part): void {
  const [x, y, z] = THROTTLE;
  const plate = Kit.rect(0.6, 0.6, 0.12);
  Kit.hole(plate, 0, 0, 0.225);
  p.add('diecast', Kit.at(Kit.ext(plate, 0.05), x, y, z - 0.13), Kit.at(Kit.ring(0.22, 0.27, 0.34, 'z', 32), x, y, z), Kit.at(Kit.ext(plate, 0.04), x, y, z + 0.12)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.224, 0.01, 'z', 24, 0), x, y, z - 0.15));
  p.add('brass', Kit.at(Kit.cyl(0.219, 0.012, 'z', 24, 0.003), x, y, z + 0.02, 0.16));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.62, 'x', 12), x, y, z + 0.02));
  // Motor below the bore, and the gears beside it under a plastic lid
  p.add('diecast', Kit.at(Kit.cyl(0.12, 0.42, 'x', 20), x - 0.02, y - 0.36, z + 0.01), Kit.at(Kit.box(0.4, 0.2, 0.2, 0.03), x - 0.02, y - 0.27, z + 0.01)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.09, 0.72, 0.3, 0.03), x + 0.32, y - 0.14, z + 0.01));
  for (const dx of [-0.24, 0.24]) for (const dy of [-0.24, 0.24]) p.add('zinc', Kit.boltAt(0.03, 0.04, x + dx, y + dy, z + 0.14, Math.PI / 2)); // prettier-ignore
  p.anchors.push([x, y, z]);
}

/** The air filter stands beside the cover: the middle of its box and half of its size. */
const BOX = { x: 1.48, y: 3.72, w: 0.46, h: 0.44, long: 1.5 };
/** Joint of the box with its lid. */
const LID_Y = BOX.y + 0.1;
/** Engine computer on the outer wall of the box. It is cooled by the air that streams past behind it. */
export const COMPUTER: Vec3 = [BOX.x + BOX.w + 0.03, BOX.y - 0.1, -0.2];

/** Box of plastic in two halves, closed by screws. */
export function airfilterbox(p: Part): void {
  const { x, y, w, h, long } = BOX;
  const ring = (at: number, grow: number, r = 0.14) => ({ y: at, w: (w + grow) * 2, d: (long + grow) * 2, r, x, z: 0 });
  p.add('plastic', Kit.loft([ring(y - h, -0.1), ring(y - h + 0.05, -0.05), ring(LID_Y - 0.03, 0), ring(LID_Y - 0.03, 0.035), ring(LID_Y, 0.035)], { seg: 6 })); // prettier-ignore
  p.add('plastic', Kit.loft([ring(LID_Y, 0.035), ring(LID_Y + 0.03, 0.035), ring(LID_Y + 0.03, 0), ring(y + h - 0.06, -0.05), ring(y + h, -0.12)], { seg: 6 })); // prettier-ignore
  for (let i = 0; i < 9; i++) {
    const z = -1.2 + i * 0.3;
    p.add('plastic', Kit.at(Kit.box(0.62, 0.03, 0.03, 0.006), x, y + h + 0.004, z));
    if (Math.abs(z - COMPUTER[2]) > 0.55)
      p.add('plastic', Kit.at(Kit.box(0.03, 0.4, 0.03, 0.006), x + w + 0.005, y - 0.16, z));
  }
  for (const s of [-1, 1])
    for (const z of [-1.25, -0.42, 0.42, 1.25]) {
      p.add('plastic', Kit.at(Kit.cyl(0.05, 0.14, 'y', 12), x + s * (w + 0.03), LID_Y, z));
      p.add('zinc', Kit.boltAt(0.024, 0.03, x + s * (w + 0.03), LID_Y + 0.07, z));
    }
  // Necks: clean air leaves the lid at the front, fresh air enters the lower half
  p.add('plastic', Kit.at(Kit.ring(0.2, 0.235, 0.22, 'z', 28), x - 0.16, y + 0.2, long + 0.06));
  p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.36, 0.26, 0.08), 0.16), x + 0.24, y - 0.19, long + 0.05));
  // Feet on the manifold
  for (const z of [-1.1, 0.2, 1.2]) p.add('rubber', Kit.at(Kit.cyl(0.06, 0.16, 'y', 14), x, y - h - 0.07, z));
  for (const z of [-1.1, 0.2, 1.2]) p.add('plastic', Kit.at(Kit.box(0.16, 0.05, 0.16, 0.01), x, y - h - 0.16, z));
  p.anchors.push([x, y + h, -0.9], [x + w, LID_Y, 1]);
}

/** Folded paper in a frame of foam, between the two halves of the box. */
export function airfilter(p: Part): void {
  const { x, w, long } = BOX;
  const folds = 56;
  const at = (i: number) => -long + 0.06 + ((long * 2 - 0.12) * i) / folds;
  const line = (t: number) => Array.from({ length: folds + 1 }, (_, i) => [at(i), (i % 2 ? 0.1 : -0.1) + t] as const);
  const paper = Kit.poly([...line(0), ...line(0.014).toReversed()]);
  p.add('coating', Kit.at(Kit.ext(paper, w * 2 - 0.1, { bevel: 0, curve: 1, crease: 0.2 }).rotateY(Math.PI / 2), x, LID_Y - 0.06, 0)); // prettier-ignore
  const frame = Kit.rect(w * 2 - 0.02, long * 2 - 0.02, 0.12);
  frame.holes.push(Kit.rectPath(w * 2 - 0.12, long * 2 - 0.12, 0.1));
  p.add('orange', Kit.at(Kit.plan(frame, LID_Y - 0.03, LID_Y + 0.03, { bevel: 0.008, curve: 5 }), x, 0, 0));
  p.anchors.push([x, LID_Y, 0]);
}

/** Duct that brings fresh air from behind the grille to the filter. */
export function snorkel(p: Part): void {
  const { x, y, long } = BOX;
  const ring = (z: number, cx: number, cy: number, w: number, h: number) => ({ y: z, w, d: h, r: Math.min(w, h) * 0.3, x: cx, z: -cy }); // prettier-ignore
  const [cx, cy] = [x + 0.24, y - 0.19];
  p.add('plastic', Kit.at(Kit.loft([ring(long + 0.1, cx, cy, 0.4, 0.3), ring(long + 0.16, cx, cy, 0.4, 0.3), ring(long + 0.2, cx, cy, 0.36, 0.26), ring(2.1, cx - 0.02, cy, 0.38, 0.28), ring(2.6, cx - 0.1, cy - 0.06, 0.48, 0.27), ring(3.1, cx - 0.36, cy - 0.04, 0.74, 0.24), ring(3.46, cx - 0.56, cy + 0.06, 1.0, 0.2), ring(3.72, cx - 0.62, cy + 0.1, 1.1, 0.19)], { seg: 6 }), 0, 0, 0, Math.PI / 2)); // prettier-ignore
  p.add('dark', Kit.at(Kit.ext(Kit.rect(1.03, 0.13, 0.05), 0.008, { bevel: 0 }), cx - 0.62, cy + 0.1, 3.722));
  for (let i = 0; i < 5; i++)
    p.add('plastic', Kit.at(Kit.box(0.02, 0.14, 0.03, 0.004), cx - 0.98 + i * 0.18, cy + 0.1, 3.715));
  for (const z of [2.3, 2.45]) p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.47, 0.33, 0.09), 0.03, { bevel: 0.006 }), cx - 0.06, cy - 0.03, z)); // prettier-ignore
  p.anchors.push([cx - 0.5, cy + 0.06, 3.4]);
}

/** Middle of the engine cover, which ends behind the front cover. */
const LID = { x: -0.3, z: -0.1, w: 2.2, long: 2.76, y: 4.4 };

/** Cover of plastic with foam below, which damps the noise of the injectors. It lifts off by hand. */
export function enginecover(p: Part): void {
  const { x, z, w, long, y } = LID;
  const ring = (at: number, grow: number, r = 0.2) => ({ y: at, w: w + grow * 2, d: long + grow * 2, r, x, z });
  p.add('plastic', Kit.loft([ring(4.13, 0.02), ring(4.15, 0.03), ring(4.27, 0.0), ring(4.36, -0.07), ring(y, -0.2)], { seg: 8, capBottom: false })); // prettier-ignore
  const foam = Kit.rect(w - 0.02, long - 0.02, 0.2);
  p.add('rubber', Kit.at(Kit.plan(foam, 4.215, 4.25, { bevel: 0 }), x, 0, z));
  // Raised panel in the middle, with ribs beside it
  const panel = Kit.poly([[-0.34, -1.22], [0.34, -1.22], [0.46, 0.6], [0.3, 1.24], [-0.3, 1.24], [-0.46, 0.6]]); // prettier-ignore
  p.add('gloss', Kit.at(Kit.plan(panel, y - 0.01, y + 0.03, { bevel: 0.014 }), x, 0, z));
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) p.add('plastic', Kit.at(Kit.box(0.34, 0.03, 0.05, 0.01), x + s * 0.7, y + 0.002, z - 0.9 + i * 0.36, 0, s * 0.35)); // prettier-ignore
  }
  p.label(['2.0 TURBO', 'DIRECT INJECTION'], 0.6, 0.2, [x, y + 0.0325, z + 0.72, -Math.PI / 2, 0, 0], { color: '#aeb5bc', metalness: 0.6 }); // prettier-ignore
  p.label('1 – 3 – 4 – 2', 0.46, 0.09, [x, y + 0.0325, z - 0.95, -Math.PI / 2, 0, 0], { color: '#7c838a', metalness: 0.5 }); // prettier-ignore
  // Rubber cups that clip onto the ball studs of the cover below
  for (const [cx, cz] of [
    [0.48, 1.05],
    [0.48, -1.35],
    [-0.62, 1.05],
    [-0.62, -1.35],
  ]) {
    p.add('rubber', Kit.at(Kit.cyl(0.07, 0.12, 'y', 16), cx, 4.16, cz));
    p.add('zinc', Kit.at(Kit.cyl(0.03, 0.26, 'y', 12), cx, 3.98, cz));
  }
  p.anchors.push([x, y + 0.03, z]);
}
