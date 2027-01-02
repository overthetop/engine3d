import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type BeltWheel, serpentine } from '../../../modeling/serpentine';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import type { M264Moving } from '../moving';
import { boltAt, box } from '../shapes';

/** Radius of each pulley on which the belt runs. */
const R = { crank: 0.8, compressor: 0.6, alternator: 0.28, tensioner: 0.32, guide: 0.32 };
/** Plane of the ribbed belt. */
const BELT_Z = 2.72;
const WIDTH = 0.2;
export const ALTERNATOR: Vec2 = [2.08, 1.68];
export const COMPRESSOR: Vec2 = [2.02, -0.33];
const TENSIONER: Vec2 = [1.6, 1.08];
const GUIDE: Vec2 = [1.2, 0.46];

/** The way of the belt. The tensioner and the guide pulley press on its smooth back. */
export const BELT: BeltWheel[] = (
  [
    [[0, 0], R.crank],
    [COMPRESSOR, R.compressor],
    [ALTERNATOR, R.alternator],
    [TENSIONER, R.tensioner, true],
    [GUIDE, R.guide, true],
  ] as const
).map(([[x, y], r, back]) => ({ x, y, r, back }));

/** One ribbed belt drives the compressor and the alternator. The coolant pump has a motor of its own. */
export function ribbedbelt(p: Part): void {
  p.add('rubber', serpentine(BELT, BELT_Z, WIDTH - 0.02).band);
  p.anchors.push([1.0, -0.86, BELT_Z], [2.4, 0.9, BELT_Z]);
}

/** Smooth roller for the back of the belt, on ball bearings. */
function roller(p: Part, moving: M264Moving, [x, y]: Vec2, r: number): void {
  const spin = turning(moving, p.addGroup(x, y), -R.crank / r);
  p.mesh('plastic', [Kit.at(Kit.lathe([[r - 0.04, -0.105], [r, -0.105], [r, 0.105], [r - 0.04, 0.105], [r - 0.04, 0.015], [0.12, 0.015], [0.12, -0.015], [r - 0.04, -0.015], [r - 0.04, -0.105]], 25, 'z'), 0, 0, BELT_Z), ...Kit.circle(8, (r + 0.08) / 2).map(([dx, dy]) => Kit.at(box(r - 0.15, 0.02, 0.11, 0.004), dx, dy, BELT_Z + 0.03, 0, 0, Math.atan2(dy, dx)))], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.05, 0.122, 0.1, 'z', 18), 0, 0, BELT_Z)], spin);
  p.add('bolt', Kit.at(Kit.hex(0.065, 0.06, 'z'), x, y, BELT_Z + 0.075), Kit.at(Kit.cyl(0.05, 0.22, 'z', 8), x, y, BELT_Z - 0.06)); // prettier-ignore
  p.anchors.push([x, y, BELT_Z]);
}

/** Spring housing with an arm, and the roller that keeps the belt tight. */
export function tensioner(p: Part, moving: M264Moving): void {
  const [x, y] = TENSIONER;
  roller(p, moving, TENSIONER, R.tensioner);
  const [px, py] = [x + 0.14, y - 0.48];
  const arm = Kit.hull([[x, y, 0.1], [px, py, 0.14]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(Kit.poly(arm), 0.07, { bevel: 0.012, curve: 1 }), 0, 0, 2.55));
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.1], [0.17, -0.1], [0.175, -0.08], [0.175, 0.06], [0.15, 0.08], [0, 0.08]], 26, 'z'), px, py, 2.48)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.05, 0.05, 'z'), px, py, 2.6));
}

/** Roller that leads the belt from the tensioner down to the crankshaft. */
export function guidepulley(p: Part, moving: M264Moving): void {
  roller(p, moving, GUIDE, R.guide);
  p.add('diecast', Kit.at(Kit.cyl(0.1, 0.14, 'z', 14), ...GUIDE, 2.55));
}

/** Console of die-cast aluminum on the front corner of the block. It carries all three. */
export function accessorybracket(p: Part): void {
  const [cx, cy] = COMPRESSOR;
  const [ax, ay] = ALTERNATOR;
  const plate = Kit.poly([[1.1, -0.62], [1.34, -0.7], [cx - 0.36, cy - 0.3], [cx - 0.46, cy + 0.3], [1.66, 0.4], [1.86, 0.82], [ax - 0.06, ay - 0.58], [ax - 0.34, ay - 0.36], [ax - 0.47, ay - 0.1], [ax - 0.48, ay + 0.06], [1.4, 1.68], [1.2, 1.56]]); // prettier-ignore
  for (const [x, y, r] of [[1.42, 1.36, 0.08], [1.28, 0.84, 0.07], [1.5, 0.16, 0.08], [1.32, 0.02, 0.07]]) Kit.hole(plate, x, y, r); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(plate, 0.06, { bevel: 0.014, curve: 8 }), 0, 0, 2.3));
  // Webs behind it, and the wall on the block
  for (const [x, y, long, turn] of [[1.42, 1.26, 0.44, 0.1], [1.48, 1.0, 0.56, 0.3], [1.44, 0.62, 0.5, 0.1], [1.34, 0.1, 0.38, -0.35], [1.28, -0.56, 0.3, 0.1]]) p.add('diecast', Kit.at(box(long, 0.05, 0.28, 0.012), x, y, 2.16, 0, 0, turn)); // prettier-ignore
  p.add('diecast', Kit.at(box(0.05, 2.1, 0.26, 0.014), 1.185, 0.48, 2.17, 0, 0, -0.061));
  for (const [x, y] of [GUIDE, [TENSIONER[0] + 0.14, TENSIONER[1] - 0.48]]) p.add('diecast', Kit.at(Kit.cyl(0.08, 0.2, 'z', 10), x, y, 2.32)); // prettier-ignore
  // Long bolts through two posts into the block
  for (const [x, y, root] of [
    [1.29, 1.46, 0.74],
    [1.24, -0.44, 0.94],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.085, 0.56, 'z', 10), x, y, 2.1), Kit.at(box(x - root, 0.15, 0.1, 0.012), (x + root) / 2, y, 1.87)); // prettier-ignore
    p.add('zinc', boltAt(0.045, 0.06, x, y, 2.38, Math.PI / 2));
  }
  p.anchors.push([1.34, 1.2, 2.33], [1.34, -0.5, 2.33]);
}

/** Rim of a pulley for a belt with six ribs. */
function grooved(r: number, inner: number): BufferGeometry {
  const half = WIDTH / 2;
  const step = (WIDTH - 0.03) / 6;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < 6; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 40, 'z'), 0, 0, BELT_Z);
}

/** Pulley and damper of the crankshaft in one: a hub, a band of rubber and a heavy disc that turns the belt. */
export function damper(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const disc = Kit.poly(Kit.circle(64, 0.74));
  for (const s of [-1, 1]) disc.holes.push(Kit.rectPath(0.13, 0.12, 0.02, 0, s * 0.6));
  Kit.hole(disc, 0, 0, 0.325);
  p.mesh('satin', [grooved(R.crank, 0.6), Kit.at(Kit.ext(disc, 0.05, { bevel: 0.008, curve: 10 }), 0, 0, BELT_Z + 0.085)], spin); // prettier-ignore
  // Turned grooves in the face
  p.mesh(
    'satin',
    [0.4, 0.68].map((r) => Kit.at(Kit.torus(r, 0.01, 'z', 48, 5), 0, 0, BELT_Z + 0.11)),
    spin,
  );
  p.mesh(
    'dark',
    [-1, 1].map((s) => Kit.at(box(0.14, 0.13, 0.01, 0), 0, s * 0.6, BELT_Z + 0.055)),
    spin,
  );
  p.mesh('rubber', [Kit.at(Kit.ring(0.29, 0.33, 0.16, 'z', 38, 0), 0, 0, BELT_Z + 0.03)], spin);
  p.mesh('forged', [Kit.at(Kit.lathe([[0.1, -0.35], [0.155, -0.35], [0.16, -0.1], [0.2, -0.04], [0.295, -0.03], [0.295, 0.1], [0.27, 0.11], [0.25, 0.04], [0.1, 0.04], [0.1, -0.35]], 27, 'z'), 0, 0, BELT_Z)], spin); // prettier-ignore
  p.anchors.push([0, 0.5, BELT_Z + 0.1]);
}

/** Bolt with a wide washer. It clamps the damper and the chain wheel to the crankshaft. */
export function crankbolt(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('zinc', [
    Kit.at(Kit.lathe([[0, 0.04], [0.235, 0.04], [0.24, 0.05], [0.235, 0.075], [0.16, 0.09], [0, 0.09]], 23, 'z'), 0, 0, BELT_Z), // prettier-ignore
    Kit.at(Kit.hex(0.125, 0.13, 'z'), 0, 0, BELT_Z + 0.15),
    Kit.at(Kit.cyl(0.075, 0.62, 'z', 10), 0, 0, BELT_Z - 0.27),
  ], spin); // prettier-ignore
  p.anchors.push([0, 0, BELT_Z + 0.2]);
}

/** Alternator with its rectifier and regulator at the rear. */
export function alternator(p: Part, moving: M264Moving): void {
  const [x, y] = ALTERNATOR;
  const spin = turning(moving, p.addGroup(x, y), R.crank / R.alternator);
  p.mesh('black', [grooved(R.alternator, 0.09)], spin);
  p.mesh('black', [Kit.at(Kit.cyl(0.12, 0.03, 'z', 14), 0, 0, BELT_Z + 0.11)], spin);
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.33, -0.14], [0.375, -0.1], [0.375, 0.09], [0.31, 0.14], [0.08, 0.14], [0.08, -0.14]], 25, 'z'), 2.42), put(Kit.lathe([[0, -0.14], [0.3, -0.14], [0.37, -0.08], [0.37, 0.12], [0, 0.12]], 25, 'z'), 2.02)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.26, 0.365, 0.2, 'z', 32), 2.22));
  p.add('copper', put(Kit.torus(0.29, 0.03, 'z', 24, 7), 2.565));
  p.add('steel', put(Kit.cyl(0.045, 0.2, 'z', 8), 2.64));
  for (const [dx, dy] of Kit.circle(18, 0.375)) {
    const a = Math.atan2(dy, dx);
    for (const z of [2.42, 2.02]) p.add('dark', Kit.at(box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, a));
  }
  for (const [dx, dy] of Kit.circle(4, 0.39, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.56, 'z', 8), x + dx, y + dy, 2.23)); // prettier-ignore
  p.add('plastic', put(Kit.lathe([[0, -0.07], [0.24, -0.07], [0.28, -0.03], [0.28, 0.03], [0, 0.03]], 24, 'z'), 1.86)); // prettier-ignore
  // Ears on the console
  for (const [dx, dy] of [
    [-0.42, 0.1],
    [-0.02, -0.44],
  ]) {
    p.add(
      'alu',
      Kit.at(Kit.cyl(0.075, 0.2, 'z', 10), x + dx, y + dy, 2.42),
      Kit.at(box(0.14, 0.14, 0.14, 0.02), x + dx * 0.86, y + dy * 0.86, 2.42),
    );
    p.add('zinc', boltAt(0.042, 0.06, x + dx, y + dy, 2.52, Math.PI / 2));
  }
  p.label('14 V', 0.24, 0.13, [x + 0.3665, y, 2.22, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, 2.2]);
}

/** Compressor of the air conditioning, with pistons and a plate that tilts to change the flow. */
export function compressor(p: Part, moving: M264Moving): void {
  const [x, y] = COMPRESSOR;
  const spin = turning(moving, p.addGroup(x, y), R.crank / R.compressor);
  p.mesh('black', [grooved(R.compressor, 0.42)], spin);
  p.mesh('black', [Kit.at(Kit.ring(0.06, 0.43, 0.035, 'z', 32), 0, 0, BELT_Z - 0.02)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.09, 0.12, 'z', 10), 0, 0, BELT_Z + 0.03)], spin);
  p.mesh('bolt', Kit.circle(3, 0.17).map(([dx, dy]) => Kit.at(Kit.cyl(0.03, 0.03, 'z', 8), dx, dy, BELT_Z + 0.01)), spin); // prettier-ignore
  p.add('alu', Kit.at(Kit.lathe([[0, -0.5], [0.24, -0.5], [0.29, -0.45], [0.29, -0.16], [0.31, -0.14], [0.31, 0.2], [0.28, 0.26], [0.15, 0.32], [0.15, 0.44], [0, 0.44]], 28, 'z'), x, y, 2.17)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.29, 0.5)) {
    p.add('alu', Kit.at(Kit.cyl(0.045, 0.66, 'z', 8), x + dx, y + dy, 2.04));
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx, y + dy, 1.7));
  }
  for (const dz of [-0.08, 0.1]) p.add('brass', Kit.at(Kit.cyl(0.05, 0.1, 'x', 8), x + 0.32, y + 0.06, 1.86 + dz));
  p.add('alu', Kit.at(box(0.12, 0.17, 0.36, 0.02), x + 0.25, y + 0.06, 1.86));
  // Ears on the console
  for (const dy of [-0.24, 0.24]) {
    p.add('alu', Kit.at(box(0.24, 0.1, 0.2, 0.02), x - 0.3, y + dy, 2.16));
    p.add('zinc', Kit.at(Kit.hex(0.04, 0.05, 'z'), x - 0.35, y + dy, 2.03));
  }
  p.anchors.push([x, y, 2]);
}
