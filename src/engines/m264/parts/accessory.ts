import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type BeltWheel, serpentine } from '../../../modeling/serpentine';
import type { Vec2 } from '../../../types';
import { type M264Moving, turning } from '../moving';

/** Radius of each pulley on which the belt runs. */
const R = { crank: 0.68, compressor: 0.5, alternator: 0.26, guide: 0.28, pump: 0.31, tensioner: 0.28 };
/** Plane of the ribbed belt. */
export const BELT_Z = 2.72;
const WIDTH = 0.2;
export const ALTERNATOR: Vec2 = [1.97, 1.36];
export const COMPRESSOR: Vec2 = [1.81, -0.22];
export const COOLANT_PUMP: Vec2 = [-0.94, 1.5];
export const GUIDE: Vec2 = [1.27, 1.26];
export const TENSIONER: Vec2 = [1.15, 0.55];

/** The way of the belt. The guide pulley and the tensioner press on its smooth back. */
export const BELT: BeltWheel[] = (
  [
    [[0, 0], R.crank],
    [COMPRESSOR, R.compressor],
    [ALTERNATOR, R.alternator],
    [GUIDE, R.guide, true],
    [COOLANT_PUMP, R.pump],
    [TENSIONER, R.tensioner, true],
  ] as const
).map(([[x, y], r, back]) => ({ x, y, r, back }));
export const PUMP_RATIO = R.crank / R.pump;

/** One ribbed belt drives the compressor, the alternator and the coolant pump. */
export function ribbedbelt(p: Part): void {
  p.add('rubber', serpentine(BELT, BELT_Z, WIDTH - 0.02).band);
  p.anchors.push([0.95, 0.36, BELT_Z], [0, 1.45, BELT_Z]);
}

/** Smooth roller for the back of the belt, on ball bearings. */
function roller(p: Part, moving: M264Moving, [x, y]: Vec2, r: number): void {
  const spin = turning(moving, p.addGroup(x, y), -R.crank / r);
  p.mesh('plastic', [Kit.at(Kit.lathe([[r - 0.04, -0.105], [r, -0.105], [r, 0.105], [r - 0.04, 0.105], [r - 0.04, 0.015], [0.12, 0.015], [0.12, -0.015], [r - 0.04, -0.015], [r - 0.04, -0.105]], 32, 'z'), 0, 0, BELT_Z), ...Kit.circle(8, (r + 0.08) / 2).map(([dx, dy]) => Kit.at(Kit.box(r - 0.15, 0.02, 0.11, 0.004), dx, dy, BELT_Z + 0.03, 0, 0, Math.atan2(dy, dx)))], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.05, 0.122, 0.1, 'z', 22), 0, 0, BELT_Z)], spin);
  p.add('bolt', Kit.at(Kit.hex(0.065, 0.06, 'z'), x, y, BELT_Z + 0.075), Kit.at(Kit.cyl(0.05, 0.22, 'z', 12), x, y, BELT_Z - 0.06)); // prettier-ignore
  p.anchors.push([x, y, BELT_Z]);
}

/** Spring housing with an arm, and the roller that keeps the belt tight. */
export function tensioner(p: Part, moving: M264Moving): void {
  const [x, y] = TENSIONER;
  roller(p, moving, TENSIONER, R.tensioner);
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.16, 0], [0.16, 0.03], [0.145, 0.04], [0.145, 0.11], [0, 0.11]], 24, 'z'), x - 0.02, y, 2.49)); // prettier-ignore
}

/** Roller that leads the belt from the alternator around to the coolant pump. */
export function guidepulley(p: Part, moving: M264Moving): void {
  roller(p, moving, GUIDE, R.guide);
  p.add('diecast', Kit.at(Kit.cyl(0.09, 0.14, 'z', 18), ...GUIDE, 2.55));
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

/** Pulley and damper of the crankshaft in one: hub, a band of rubber and a heavy rim with the grooves. */
export function damper(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const disc = Kit.poly(Kit.circle(48, 0.52));
  for (const [x, y] of Kit.circle(6, 0.35, 0.3)) Kit.hole(disc, x, y, 0.085);
  Kit.hole(disc, 0, 0, 0.1);
  p.mesh('satin', [grooved(R.crank, 0.55)], spin);
  p.mesh('rubber', [Kit.at(Kit.ring(0.515, 0.555, 0.18, 'z', 38, 0), 0, 0, BELT_Z)], spin);
  p.mesh('forged', [Kit.at(Kit.ext(disc, 0.05, { bevel: 0.01, curve: 8 }), 0, 0, BELT_Z + 0.02), Kit.at(Kit.ring(0.49, 0.518, 0.17, 'z', 38), 0, 0, BELT_Z), Kit.at(Kit.lathe([[0.1, -0.35], [0.155, -0.35], [0.16, -0.1], [0.17, 0], [0.2, 0.02], [0.2, 0.07], [0.1, 0.07], [0.1, -0.35]], 24, 'z'), 0, 0, BELT_Z)], spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.cyl(0.15, 0.03, 'z', 22), 0, 0, BELT_Z + 0.08), Kit.at(Kit.hex(0.11, 0.1, 'z'), 0, 0, BELT_Z + 0.13)], spin); // prettier-ignore
  p.anchors.push([0, 0, BELT_Z + 0.1]);
}

/** Alternator with its rectifier and regulator at the rear. */
export function alternator(p: Part, moving: M264Moving): void {
  const [x, y] = ALTERNATOR;
  const spin = turning(moving, p.addGroup(x, y), R.crank / R.alternator);
  p.mesh('satin', [grooved(R.alternator, 0.09)], spin);
  p.mesh('black', [Kit.at(Kit.cyl(0.12, 0.03, 'z', 18), 0, 0, BELT_Z + 0.11)], spin);
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.33, -0.14], [0.375, -0.1], [0.375, 0.09], [0.31, 0.14], [0.08, 0.14], [0.08, -0.14]], 32, 'z'), 2.42), put(Kit.lathe([[0, -0.14], [0.3, -0.14], [0.37, -0.08], [0.37, 0.12], [0, 0.12]], 32, 'z'), 2.02)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.26, 0.365, 0.2, 'z', 32), 2.22));
  p.add('copper', put(Kit.torus(0.29, 0.03, 'z', 24, 7), 2.565));
  p.add('steel', put(Kit.cyl(0.045, 0.2, 'z', 12), 2.64));
  for (const [dx, dy] of Kit.circle(18, 0.375)) {
    const a = Math.atan2(dy, dx);
    for (const z of [2.42, 2.02]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, a));
  }
  for (const [dx, dy] of Kit.circle(4, 0.39, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.56, 'z', 8), x + dx, y + dy, 2.23)); // prettier-ignore
  p.add('plastic', put(Kit.lathe([[0, -0.07], [0.24, -0.07], [0.28, -0.03], [0.28, 0.03], [0, 0.03]], 24, 'z'), 1.86)); // prettier-ignore
  // Lugs on the crankcase
  for (const [dy, dz] of [[0.3, 2.3], [-0.3, 2.3], [-0.26, 2.02]]) p.add('alu', Kit.at(Kit.box(0.5, 0.1, 0.1, 0.02), x - 0.42, y + dy, dz)); // prettier-ignore
  p.label('14 V', 0.24, 0.13, [x + 0.3665, y, 2.22, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, 2.2]);
}

/** Compressor of the air conditioning, with pistons and a plate that tilts to change the flow. */
export function compressor(p: Part, moving: M264Moving): void {
  const [x, y] = COMPRESSOR;
  const spin = turning(moving, p.addGroup(x, y), R.crank / R.compressor);
  p.mesh('satin', [grooved(R.compressor, 0.42)], spin);
  p.mesh('black', [Kit.at(Kit.ring(0.06, 0.43, 0.035, 'z', 32), 0, 0, BELT_Z - 0.02)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.09, 0.12, 'z', 16), 0, 0, BELT_Z + 0.03)], spin);
  p.mesh('bolt', Kit.circle(3, 0.17).map(([dx, dy]) => Kit.at(Kit.cyl(0.03, 0.03, 'z', 10), dx, dy, BELT_Z + 0.01)), spin); // prettier-ignore
  p.add('alu', Kit.at(Kit.lathe([[0, -0.5], [0.24, -0.5], [0.29, -0.45], [0.29, -0.16], [0.31, -0.14], [0.31, 0.2], [0.28, 0.26], [0.15, 0.32], [0.15, 0.44], [0, 0.44]], 28, 'z'), x, y, 2.17)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.29, 0.5)) {
    p.add('alu', Kit.at(Kit.cyl(0.045, 0.66, 'z', 12), x + dx, y + dy, 2.04));
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx, y + dy, 1.7));
  }
  for (const dz of [-0.08, 0.1]) p.add('brass', Kit.at(Kit.cyl(0.05, 0.1, 'x', 12), x + 0.32, y + 0.06, 1.86 + dz));
  p.add('alu', Kit.at(Kit.box(0.12, 0.17, 0.36, 0.02), x + 0.25, y + 0.06, 1.86));
  // Legs to the block
  for (const dy of [-0.19, 0.19]) for (const z of [1.78, 2.28]) p.add('alu', Kit.at(Kit.box(0.72, 0.09, 0.09, 0.02), x - 0.5, y + dy, z)); // prettier-ignore
  p.anchors.push([x, y, 2]);
}
