import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { FILLER } from './cover';
import { PLENUM, PORT_IN, runnerPath, THROTTLE, boltAt, box } from '../shapes';

const LONG = PLENUM.front - PLENUM.rear;
const MIDDLE = (PLENUM.front + PLENUM.rear) / 2;

/** Manifold of plastic shells. Its runners rise over the joint of the head and turn down into the plenum beside it. */
export function manifold(p: Part): void {
  const [x, y] = PORT_IN;
  const flange = Kit.rect(3.5, 0.42, 0.1);
  p.add('plastic', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.01, curve: 4 }).rotateY(Math.PI / 2), x + 0.075, y, 0));
  for (const z of dims.bores) {
    const path = runnerPath(z);
    p.add('plastic', Kit.tube(path, 0.2, 18, 16));
    for (const s of [-1, 1]) p.add('plastic', Kit.tube(path.slice(0, -1).map(([px, py]) => [px, py, z + s * 0.202] as const), 0.022, 14, 4)); // prettier-ignore
    // Hoops around the runner, and the orange seal of its port
    for (const k of [1, 2, 3]) p.add('plastic', Kit.aim(Kit.torus(0.2, 0.014, 'y', 18, 5), path[k], [path[k + 1][0] - path[k - 1][0], path[k + 1][1] - path[k - 1][1], 0])); // prettier-ignore
    p.add('orange', Kit.at(Kit.ring(0.2, 0.222, 0.03, 'x', 22, 0), x + 0.045, y, z));
    for (const s of [-0.24, 0.24]) p.add('zinc', boltAt(0.034, 0.05, x + 0.1, y + 0.14, z + s, 0, 0, -Math.PI / 2));
  }
  // Bars that tie the runners together, and the two eyes on top
  for (const [bx, by] of [[1.42, 3.1], [1.74, 3.2], [2.02, 3.13]]) p.add('plastic', Kit.at(box(0.03, 0.05, LONG - 0.3, 0.008), bx, by, 0)); // prettier-ignore
  for (const z of [0.9, -0.9]) p.add('plastic', Kit.at(Kit.torus(0.1, 0.026, 'z', 12, 6), 1.58, 3.27, z), Kit.at(box(0.1, 0.16, 0.06, 0.01), 1.58, 3.1, z)); // prettier-ignore
  plenum(p);
  // Elbow from the throttle into the front of the plenum
  const [tx, ty, tz] = THROTTLE;
  p.add('plastic', Kit.tube([[tx, ty, tz - 0.16], [tx - 0.02, ty, tz - 0.34], [tx - 0.16, ty, 2.2], [PLENUM.x + 0.08, PLENUM.y, 1.86], [PLENUM.x, PLENUM.y, 1.5]], 0.275, 20, 20)); // prettier-ignore
  const plate = Kit.rect(0.7, 0.7, 0.14);
  Kit.hole(plate, 0, 0, 0.26);
  p.add('plastic', Kit.at(Kit.ext(plate, 0.06), tx, ty, tz - 0.2));
  p.add('orange', Kit.at(Kit.ring(0.262, 0.29, 0.02, 'z', 24, 0), tx, ty, tz - 0.165));
  p.anchors.push(...dims.bores.map((z) => [1.84, 3.2, z] as const));
}

function plenum(p: Part): void {
  const { x, y } = PLENUM;
  const slice = (at: number, w: number, h: number) => ({ y: at, w, d: h, r: Math.min(w, h) * 0.34 });
  const half = LONG / 2;
  p.add('plastic', Kit.at(Kit.loft([slice(-half, 0.36, 0.5), slice(0.05 - half, 0.48, 0.66), slice(0.12 - half, 0.54, 0.74), slice(half - 0.3, 0.54, 0.74), slice(half - 0.1, 0.52, 0.64), slice(half, 0.48, 0.52)], { seg: 7 }), x, y, MIDDLE, Math.PI / 2)); // prettier-ignore
  // Ribs around the box and along its outer face
  const hoop = Kit.rect(0.595, 0.8, 0.2);
  for (let i = 0; i < 9; i++) p.add('plastic', Kit.at(Kit.ext(hoop, 0.025, { bevel: 0.005, curve: 3 }), x, y, PLENUM.rear + 0.24 + i * 0.35)); // prettier-ignore
  for (const dy of [-0.18, 0, 0.18]) p.add('plastic', Kit.at(box(0.03, 0.024, LONG - 0.42, 0.005), x + 0.28, y + dy, MIDDLE - 0.06)); // prettier-ignore
  // Seam where the shells are welded
  p.add('plastic', Kit.at(box(0.06, 0.05, LONG - 0.1, 0.01), x + 0.27, y + 0.3, MIDDLE), Kit.at(box(0.045, 0.035, LONG - 0.34, 0.008), x - 0.02, y - 0.395, MIDDLE - 0.05)); // prettier-ignore
  // Feet down to the block
  for (const z of [0.52, -0.95]) {
    p.add('forged', Kit.at(box(1.2, 0.05, 0.1, 0.012), x - 0.78, 1.98, z, 0, 0, 0.24), Kit.at(box(0.05, 0.26, 0.14, 0.012), 0.84, 1.8, z)); // prettier-ignore
    p.add('zinc', boltAt(0.042, 0.055, x - 0.28, 2.08, z, Math.PI), boltAt(0.042, 0.055, 0.87, 1.74, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  }
}

/** Aluminum housing with a round plate, turned by an electric motor. */
export function throttle(p: Part): void {
  const [x, y, z] = THROTTLE;
  const plate = Kit.rect(0.7, 0.7, 0.14);
  Kit.hole(plate, 0, 0, 0.26);
  p.add('diecast', Kit.at(Kit.ext(plate, 0.06), x, y, z - 0.13), Kit.at(Kit.ring(0.255, 0.305, 0.34, 'z', 36), x, y, z), Kit.at(Kit.ring(0.255, 0.33, 0.06, 'z', 36), x, y, z + 0.16)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.258, 0.01, 'z', 26, 0), x, y, z - 0.15));
  p.add('brass', Kit.at(Kit.cyl(0.253, 0.012, 'z', 30, 0.003), x, y, z + 0.02, 0.16));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.68, 'x', 8), x, y, z + 0.02));
  // Motor above the bore, and the gears beside it under a plastic lid
  p.add('diecast', Kit.at(Kit.cyl(0.14, 0.44, 'x', 14), x - 0.02, y + 0.42, z + 0.01), Kit.at(box(0.44, 0.24, 0.24, 0.03), x - 0.02, y + 0.31, z + 0.01)); // prettier-ignore
  p.add('black', Kit.at(box(0.1, 0.84, 0.34, 0.03), x + 0.36, y + 0.14, z + 0.01), Kit.at(box(0.05, 0.6, 0.2, 0.02), x + 0.42, y + 0.14, z + 0.01)); // prettier-ignore
  for (let i = 0; i < 5; i++) p.add('diecast', Kit.at(box(0.03, 0.3, 0.2, 0.006), x - 0.19 + i * 0.085, y + 0.42, z + 0.01)); // prettier-ignore
  for (const dx of [-0.28, 0.28])
    for (const dy of [-0.28, 0.28]) {
      p.add('diecast', Kit.at(Kit.cyl(0.055, 0.1, 'z', 10), x + dx, y + dy, z - 0.07));
      p.add('zinc', boltAt(0.034, 0.045, x + dx, y + dy, z - 0.02, Math.PI / 2));
    }
  p.anchors.push([x, y, z]);
}

/** The air filter stands beside the cover: the middle of its box and half of its size. */
const BOX = { x: 1.95, y: 4.0, w: 0.46, h: 0.44, long: 1.5 };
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
    p.add('plastic', Kit.at(box(0.62, 0.03, 0.03, 0.006), x, y + h + 0.004, z));
    if (Math.abs(z - COMPUTER[2]) > 0.55)
      p.add('plastic', Kit.at(box(0.03, 0.4, 0.03, 0.006), x + w + 0.005, y - 0.16, z));
  }
  for (const s of [-1, 1])
    for (const z of [-1.25, -0.42, 0.42, 1.25]) {
      p.add('plastic', Kit.at(Kit.cyl(0.05, 0.14, 'y', 8), x + s * (w + 0.03), LID_Y, z));
      p.add('zinc', boltAt(0.024, 0.03, x + s * (w + 0.03), LID_Y + 0.07, z));
    }
  // Necks: clean air leaves the lid at the front, fresh air enters the lower half
  p.add('plastic', Kit.at(Kit.ring(0.2, 0.235, 0.22, 'z', 24), x - 0.16, y + 0.2, long + 0.06));
  p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.36, 0.26, 0.08), 0.16), x + 0.24, y - 0.19, long + 0.05));
  // Feet on the manifold
  for (const z of [-1.1, 0.2, 1.2]) p.add('rubber', Kit.at(Kit.cyl(0.06, 0.16, 'y', 10), x, y - h - 0.07, z));
  for (const z of [-1.1, 0.2, 1.2]) p.add('plastic', Kit.at(box(0.16, 0.24, 0.16, 0.01), x, y - h - 0.26, z));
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
    p.add('plastic', Kit.at(box(0.02, 0.14, 0.03, 0.004), cx - 0.98 + i * 0.18, cy + 0.1, 3.715));
  for (const z of [2.3, 2.45]) p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.47, 0.33, 0.09), 0.03, { bevel: 0.006 }), cx - 0.06, cy - 0.03, z)); // prettier-ignore
  p.anchors.push([cx - 0.5, cy + 0.06, 3.4]);
}

/** Middle of the engine cover, which ends behind the front cover. */
const LID = { x: -0.14, z: 0.02, w: 2.16, long: 2.96, y: 4.42 };

/** Cover of plastic with foam below, which damps the noise of the injectors. It lifts off by hand, around the oil cap. */
export function enginecover(p: Part): void {
  const { x, z, w, long, y } = LID;
  const [cx, , cz] = FILLER;
  // Seen from above, with one corner cut off for the high-pressure pump. Here y points to the rear
  const outline: Vec2[] = [[x - w / 2, -z - long / 2], [x + w / 2 - 0.2, -z - long / 2], [x + w / 2, -z - long / 2 + 0.3], [x + w / 2, -z + 0.86], [x + w / 2 - 0.5, -z + long / 2], [x - w / 2 + 0.16, -z + long / 2], [x - w / 2, -z + long / 2 - 0.2]]; // prettier-ignore
  const panels: readonly (readonly number[])[] = [[-0.62, 0.72, 0.8, 1.2], [0.26, 0.96, 0.66, 0.72], [-0.62, -0.72, 0.8, 1.2], [0.24, -0.5, 0.7, 1.1]]; // prettier-ignore
  const top = Kit.poly(outline);
  for (const [dx, dz, pw, ph] of panels) top.holes.push(Kit.rectPath(pw, ph, 0.12, x + dx, -z - dz));
  Kit.hole(top, cx, -cz, 0.25);
  p.add('plastic', Kit.plan(top, y - 0.09, y, { bevel: 0.03, curve: 6, round: 3 }));
  const floor = Kit.poly(Kit.inset(outline, 0.05));
  Kit.hole(floor, cx, -cz, 0.25);
  p.add('plastic', Kit.plan(floor, y - 0.1, y - 0.05, { bevel: 0, curve: 12 }));
  const skirt = Kit.poly(Kit.inset(outline, 0.01));
  skirt.holes.push(Kit.holeOf(Kit.inset(outline, 0.045)));
  p.add('plastic', Kit.plan(skirt, y - 0.28, y - 0.07, { bevel: 0.008 }), Kit.at(Kit.ring(0.235, 0.265, 0.12, 'y', 24), cx, y - 0.04, cz)); // prettier-ignore
  const foam = Kit.poly(Kit.inset(outline, 0.06));
  Kit.hole(foam, cx, -cz, 0.28);
  p.add('rubber', Kit.plan(foam, y - 0.16, y - 0.1, { bevel: 0 }));
  // Ribs in the four recessed panels
  for (const [dx, dz, pw, ph] of panels) for (let i = 1; i < 4; i++) p.add('plastic', Kit.at(box(pw - 0.12, 0.02, 0.03, 0.006), x + dx, y - 0.045, z + dz - ph / 2 + (ph * i) / 4)); // prettier-ignore
  p.label(['2.0 TURBO', 'DIRECT INJECTION'], 0.6, 0.2, [x - 0.62, y - 0.047, z + 0.72, -Math.PI / 2, 0, 0], { color: '#aeb5bc', metalness: 0.6 }); // prettier-ignore
  p.label('1 – 3 – 4 – 2', 0.46, 0.09, [x - 0.62, y - 0.047, z - 0.87, -Math.PI / 2, 0, 0], { color: '#7c838a', metalness: 0.5 }); // prettier-ignore
  // Rubber cups that clip onto the ball studs below
  for (const [sx, sz] of [
    [0.34, 1.2],
    [0.36, -1.0],
    [-0.66, 1.2],
    [-0.66, -1.16],
  ]) {
    p.add('rubber', Kit.at(Kit.cyl(0.07, 0.12, 'y', 10), sx, 4.2, sz));
    p.add('zinc', Kit.at(Kit.cyl(0.03, 0.3, 'y', 8), sx, 4.0, sz));
  }
  p.anchors.push([x, y, z]);
}
