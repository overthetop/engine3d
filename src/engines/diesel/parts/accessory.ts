/* The ribbed belt with everything it drives, and the tensioner and brackets that belong to it. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type BeltWheel, serpentine } from '../../../modeling/serpentine';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import type { DieselMoving } from '../moving';
import { SKIRT_W } from './block';

/** Plane of the belt, its wheels and radii. The wheels go around counterclockwise. */
export const BELT = {
  z: 2.68,
  width: 0.2,
  crankR: 0.72,
  compressor: [1.72, -0.72] as Vec2,
  compressorR: 0.5,
  alternator: [1.86, 0.56] as Vec2,
  alternatorR: 0.27,
  tensioner: [1.18, 0.3] as Vec2,
  rollerR: 0.3,
} as const;

const at = ([x, y]: Vec2, r: number, back = false): BeltWheel => ({ x, y, r, back });
const LOOP = serpentine([at([0, 0], BELT.crankR), at(BELT.compressor, BELT.compressorR), at(BELT.alternator, BELT.alternatorR), at(BELT.tensioner, BELT.rollerR, true)], BELT.z, BELT.width - 0.02); // prettier-ignore

/** Six ribs, from the crankshaft to the compressor and the alternator. */
export function ribbedbelt(p: Part): void {
  p.add('rubber', LOOP.band);
  p.anchors.push([0.9, 0.3, BELT.z], [0.9, -0.95, BELT.z]);
}

/** Rim of a pulley for a ribbed belt. */
function grooved(r: number, inner: number): BufferGeometry {
  const half = BELT.width / 2;
  const ribs = Math.round((BELT.width - 0.03) / 0.028);
  const step = (BELT.width - 0.03) / ribs;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < ribs; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 40, 'z'), 0, 0, BELT.z);
}

/** Pulley on the crankshaft: a hub, a band of rubber, and a heavy rim that damps the twisting of the shaft. */
export function damper(p: Part, moving: DieselMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const put = (g: BufferGeometry, z = 0) => Kit.at(g, 0, 0, BELT.z + z);
  p.mesh('satin', [grooved(BELT.crankR, 0.6)], spin);
  p.mesh('rubber', [put(Kit.ring(0.57, 0.605, 0.19, 'z', 48, 0))], spin);
  const disc = Kit.poly(Kit.circle(48, 0.56));
  Kit.hole(disc, 0, 0, 0.1);
  for (const [x, y] of Kit.circle(6, 0.4, 0.5)) Kit.hole(disc, x, y, 0.075);
  p.mesh('forged', [put(Kit.ext(disc, 0.05, { bevel: 0.01, curve: 12 }), -0.04), put(Kit.ring(0.535, 0.575, 0.18, 'z', 48)), put(Kit.ring(0.1, 0.25, 0.1, 'z', 36), -0.06)], spin); // prettier-ignore
  // Central bolt, and four small ones on the toothed wheel
  p.mesh('bolt', [put(Kit.cyl(0.1, 0.03, 'z', 26), 0.0), put(Kit.hex(0.085, 0.09, 'z'), 0.05), ...Kit.circle(4, 0.185, 0.6).map(([x, y]) => Kit.at(Kit.hex(0.038, 0.05, 'z'), x, y, BELT.z + 0.01))], spin); // prettier-ignore
  p.anchors.push([0, 0, BELT.z + 0.1]);
}

/** Roller on an arm, which a coiled spring in a round housing presses on the back of the belt. */
export function ribbedtensioner(p: Part, moving: DieselMoving): void {
  const [x, y] = BELT.tensioner;
  const spin = turning(moving, p.addGroup(x, y), -BELT.crankR / BELT.rollerR);
  const put = (g: BufferGeometry) => Kit.at(g, 0, 0, BELT.z);
  p.mesh('plastic', [put(Kit.ring(0.27, BELT.rollerR, 0.2, 'z', 38)), put(Kit.ring(0.12, 0.28, 0.05, 'z', 38)), ...Kit.circle(10, 0.2).map(([dx, dy]) => put(Kit.at(Kit.box(0.15, 0.016, 0.16, 0), dx, dy, 0, 0, 0, Math.atan2(dy, dx))))], spin); // prettier-ignore
  p.mesh('steel', [put(Kit.ring(0.05, 0.13, 0.2, 'z', 24))], spin);
  p.add('bolt', Kit.at(Kit.hex(0.06, 0.05, 'z'), x, y, BELT.z + 0.12), Kit.at(Kit.cyl(0.05, 0.26, 'z', 14), x, y, BELT.z - 0.03)); // prettier-ignore
  const [sx, sy] = [x + 0.0, y + 0.47];
  p.add('diecast', Kit.at(Kit.box(0.6, 0.15, 0.05, 0.016), (x + sx) / 2, (y + sy) / 2, BELT.z - 0.14, 0, 0, Math.atan2(sy - y, sx - x))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.3], [0.18, -0.3], [0.19, -0.28], [0.19, -0.06], [0.16, -0.03], [0, -0.03]], 34, 'z'), sx, sy, BELT.z - 0.1)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.055, 0.04, 'z'), sx, sy, BELT.z - 0.1));
  p.anchors.push([x, y, BELT.z]);
}

/** Alternator, and the cast bracket that carries it and the compressor on the side of the block. */
export function alternator(p: Part, moving: DieselMoving): void {
  const [x, y] = BELT.alternator;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.3, -0.14], [0.345, -0.1], [0.345, 0.09], [0.29, 0.14], [0.08, 0.14], [0.08, -0.14]], 40, 'z'), 2.38), put(Kit.lathe([[0, -0.14], [0.27, -0.14], [0.34, -0.08], [0.34, 0.12], [0, 0.12]], 40, 'z'), 1.98)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.24, 0.335, 0.2, 'z', 40), 2.18));
  p.add('copper', put(Kit.torus(0.268, 0.03, 'z', 32, 7), 2.515));
  for (const [dx, dy] of Kit.circle(11, 0.345)) for (const z of [2.38, 1.98]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.36, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.56, 'z', 8), x + dx, y + dy, 2.19)); // prettier-ignore
  p.add('plastic', put(Kit.lathe([[0, -0.07], [0.22, -0.07], [0.26, -0.03], [0.26, 0.03], [0, 0.03]], 32, 'z'), 1.82)); // prettier-ignore
  p.label('14 V', 0.2, 0.12, [x + 0.3365, y, 2.18, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  // Bracket: a wall on the block with arms to both machines
  p.add('diecast', Kit.at(Kit.box(0.1, 0.86, 0.5, 0.03), SKIRT_W + 0.2, -0.02, 1.62));
  for (const [dy, z] of [
    [-0.36, 1.45],
    [0.3, 1.45],
    [-0.36, 1.8],
    [0.3, 1.8],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.26, 'x', 16), SKIRT_W + 0.12, dy, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.045, 0.055, SKIRT_W + 0.25, dy, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  }
  for (const [dx, dy] of [
    [-0.3, 0.3],
    [-0.28, -0.32],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.085, 0.5, 'z', 20), x + dx, y + dy, 2.2), Kit.at(Kit.box(0.46, 0.09, 0.2, 0.02), x + dx - 0.2, y + dy * 0.9, 1.86)); // prettier-ignore
    p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], 2.45, 1, 0.05));
  }
  for (const [dy, z] of [[-0.42, 1.78], [-0.42, 2.3], [-0.92, 2.3]]) p.add('diecast', Kit.at(Kit.box(0.34, 0.1, 0.1, 0.02), SKIRT_W + 0.34, dy, z - 0.1)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.09, 0.66, 0.6, 0.03), SKIRT_W + 0.21, -0.68, 2.02));
  const spin = turning(moving, p.addGroup(x, y), BELT.crankR / BELT.alternatorR);
  p.mesh('satin', [grooved(BELT.alternatorR, 0.1)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.09, 0.24, 'z', 14), 0, 0, 2.64)], spin);
  p.mesh('black', [Kit.at(Kit.cyl(0.24, 0.02, 'z', 28), 0, 0, 2.79)], spin);
  p.anchors.push([x, y, 2.2]);
}

/** Compressor of the air conditioning, below the alternator. */
export function compressor(p: Part, moving: DieselMoving): void {
  const [x, y] = BELT.compressor;
  p.add('alu', Kit.at(Kit.lathe([[0, -0.56], [0.26, -0.56], [0.32, -0.5], [0.32, -0.16], [0.35, -0.14], [0.35, 0.2], [0.31, 0.26], [0.18, 0.3], [0.18, 0.42], [0, 0.42]], 38, 'z'), x, y, 2.16)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.32, 0.5)) p.add('alu', Kit.at(Kit.cyl(0.05, 0.66, 'z', 12), x + dx, y + dy, 2.02)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.2, 0.14, 0.4, 0.02), x + 0.1, y + 0.34, 1.82));
  for (const dz of [-0.1, 0.12]) p.add('brass', Kit.at(Kit.cyl(0.06, 0.1, 'y', 16), x + 0.1, y + 0.44, 1.82 + dz));
  // Three eyes toward the bracket
  for (const [dy, z] of [
    [0.3, 1.78],
    [0.3, 2.3],
    [-0.2, 2.3],
  ]) {
    p.add('alu', Kit.at(Kit.cyl(0.07, 0.14, 'z', 16), x - 0.34, y + dy, z)); // prettier-ignore
    p.add('zinc', Kit.boltsOn([[x - 0.34, y + dy]], z + 0.07, 1, 0.04)); // prettier-ignore
  }
  const put = (g: BufferGeometry, z = 0) => Kit.at(g, 0, 0, BELT.z + z);
  const spin = turning(moving, p.addGroup(x, y), BELT.crankR / BELT.compressorR);
  p.mesh('satin', [grooved(BELT.compressorR, 0.4), put(Kit.ring(0.2, 0.41, 0.09, 'z', 40))], spin);
  p.mesh('black', [put(Kit.ring(0.08, 0.38, 0.03, 'z', 36), 0.07)], spin);
  p.mesh('steel', [put(Kit.cyl(0.09, 0.14, 'z', 20), 0.03)], spin);
  p.mesh('bolt', Kit.circle(5, 0.26).map(([dx, dy]) => Kit.at(Kit.hex(0.03, 0.03, 'z'), dx, dy, BELT.z + 0.095)), spin); // prettier-ignore
  p.anchors.push([x, y, 2.2]);
}
