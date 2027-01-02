import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M47Moving } from '../moving';
import { type BeltWheel, serpentine } from '../../../modeling/serpentine';
import { turning } from '../../../motion/wheels';
import { TENSIONER_SHAFT } from './timingcase';

/** The two ribbed belts: planes, wheels and radii. The wheels of the main belt go around counterclockwise. */
export const BELT = {
  z: 2.74,
  width: 0.2,
  crankR: 0.8,
  pump: [-0.34, 1.62] as Vec2,
  pumpR: 0.46,
  alternator: [1.64, 0.36] as Vec2,
  /** The catalog gives 58.8 mm for the pulley of the alternator, and 70 mm for the roller. */
  alternatorR: 0.294,
  steering: [1.72, 1.62] as Vec2,
  steeringR: 0.6,
  tensioner: [0.86, 0.96] as Vec2,
  idler: [1.24, -0.44] as Vec2,
  rollerR: 0.35,
  /** Belt of the air conditioning, in front of the other one. */
  acZ: 2.93,
  acWidth: 0.14,
  compressor: [-2.2, -0.2] as Vec2,
  compressorR: 0.6,
} as const;

const at = ([x, y]: Vec2, r: number, back = false): BeltWheel => ({ x, y, r, back });
const MAIN_BELT = serpentine([at([0, 0], BELT.crankR), at(BELT.idler, BELT.rollerR, true), at(BELT.alternator, BELT.alternatorR), at(BELT.tensioner, BELT.rollerR, true), at(BELT.steering, BELT.steeringR), at(BELT.pump, BELT.pumpR)], BELT.z, BELT.width - 0.02); // prettier-ignore
const AC_BELT = serpentine([at([0, 0], BELT.crankR), at(BELT.compressor, BELT.compressorR)].toReversed(), BELT.acZ, BELT.acWidth - 0.02); // prettier-ignore

/** Six ribs, from the crankshaft to the alternator, the steering pump and the coolant pump. */
export function ribbedbelt(p: Part): void {
  p.add('rubber', MAIN_BELT.band);
  p.anchors.push([0.7, 2.1, BELT.z], [0, -0.82, BELT.z]);
}

/** Four ribs, for the compressor of the air conditioning only. */
export function acbelt(p: Part): void {
  p.add('rubber', AC_BELT.band);
  p.anchors.push([-1.1, 0.6, BELT.acZ], [-1.1, -0.8, BELT.acZ]);
}

/** Rim of a pulley for a ribbed belt. */
export function grooved(r: number, inner: number, z: number = BELT.z, width: number = BELT.width): BufferGeometry {
  const half = width / 2;
  const ribs = Math.round((width - 0.03) / 0.028);
  const step = (width - 0.03) / ribs;
  const rim: Vec2[] = [[inner, -half], [r + 0.02, -half], [r + 0.02, 0.012 - half]]; // prettier-ignore
  for (let k = 0; k < ribs; k++) rim.push([r, 0.015 - half + k * step], [r - 0.016, 0.015 - half + (k + 0.5) * step]);
  rim.push([r + 0.02, half - 0.012], [r + 0.02, half], [inner, half], [inner, -half]);
  return Kit.at(Kit.lathe(rim, 36, 'z'), 0, 0, z);
}
export const hub = (r: number) => Kit.at(Kit.lathe([[0, -0.05], [r, -0.05], [r, 0.02], [0.08, 0.05], [0.08, 0.09], [0, 0.09]], 32, 'z'), 0, 0, BELT.z); // prettier-ignore
export const rimBolts = (r: number, count: number) => Kit.circle(count, r).map(([x, y]) => Kit.at(Kit.hex(0.028, 0.03, 'z'), x, y, BELT.z + 0.045)); // prettier-ignore

/** Pulley on the crankshaft for both belts: hub, a band of rubber and a heavy rim. */
export function damper(p: Part, moving: M47Moving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const put = (g: BufferGeometry, z = 0) => Kit.at(g, 0, 0, BELT.z + z);
  p.mesh('satin', [grooved(BELT.crankR, 0.66), grooved(BELT.crankR, 0.66, BELT.acZ, BELT.acWidth)], spin);
  p.mesh('rubber', [put(Kit.ring(0.62, 0.665, 0.32, 'z', 48, 0), 0.08)], spin);
  // Hub with six claws, which a holding tool fits into
  const disc = Kit.poly(Kit.circle(48, 0.6));
  const cut: Vec2[] = Array.from({ length: 72 }, (_, i) => {
    const r = Math.floor(i / 6) % 2 ? 0.3 : 0.36;
    return [Math.cos((i / 36) * Math.PI) * r, Math.sin((i / 36) * Math.PI) * r];
  });
  disc.holes.push(Kit.holeOf(cut));
  p.mesh('forged', [put(Kit.ext(disc, 0.05, { bevel: 0.01, curve: 10 }), 0.1), put(Kit.ring(0.585, 0.625, 0.3, 'z', 48), 0.08), put(Kit.lathe([[0.1, -0.23], [0.23, -0.23], [0.24, -0.1], [0.4, -0.06], [0.4, 0.1], [0.3, 0.1], [0.28, 0], [0.1, 0], [0.1, -0.23]], 36, 'z'))], spin); // prettier-ignore
  // Central bolt with its thick washer
  p.mesh('bolt', [put(Kit.cyl(0.19, 0.05, 'z', 30), 0.03), put(Kit.hex(0.13, 0.16, 'z'), 0.13), put(Kit.cyl(0.088, 0.5, 'z', 18), -0.2)], spin); // prettier-ignore
  p.anchors.push([0, 0, BELT.acZ + 0.1]);
}

/** Roller on an arm, which a coiled spring in a round housing presses on the belt, and a second roller that only guides. */
export function tensioner(p: Part, moving: M47Moving): void {
  for (const [x, y] of [BELT.tensioner, BELT.idler]) {
    const spin = turning(moving, p.addGroup(x, y), -BELT.crankR / BELT.rollerR);
    const put = (g: BufferGeometry) => Kit.at(g, 0, 0, BELT.z);
    p.mesh('plastic', [put(Kit.ring(0.33, BELT.rollerR, 0.2, 'z', 38)), put(Kit.ring(0.12, 0.33, 0.05, 'z', 38)), ...Kit.circle(10, 0.22).map(([dx, dy]) => put(Kit.at(Kit.box(0.2, 0.016, 0.16, 0), dx, dy, 0, 0, 0, Math.atan2(dy, dx))))], spin); // prettier-ignore
    p.mesh('steel', [put(Kit.ring(0.05, 0.13, 0.2, 'z', 24))], spin);
    p.add('bolt', Kit.at(Kit.hex(0.06, 0.05, 'z'), x, y, BELT.z + 0.12), Kit.at(Kit.cyl(0.05, 0.24, 'z', 14), x, y, BELT.z - 0.02)); // prettier-ignore
  }
  // Arm of the tensioner, and the round housing of its spring on the case
  const [tx, ty] = BELT.tensioner;
  const [sx, sy] = TENSIONER_SHAFT;
  const long = Math.hypot(tx - sx, ty - sy);
  p.add('forged', Kit.at(Kit.box(long + 0.12, 0.13, 0.05, 0.016), (tx + sx) / 2, (ty + sy) / 2, 2.605, 0, 0, Math.atan2(ty - sy, tx - sx))); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.05], [0.16, -0.05], [0.17, -0.04], [0.17, 0.02], [0.15, 0.035], [0, 0.035]], 32, 'z'), sx, sy, 2.55)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.05, 0.03, 'z'), sx, sy, 2.645));
  // Foot of the guide roller on the case
  const [ix, iy] = BELT.idler;
  p.add('diecast', Kit.at(Kit.cyl(0.11, 0.16, 'z', 24), ix, iy, 2.55), Kit.at(Kit.box(0.34, 0.16, 0.1, 0.02), ix - 0.16, iy + 0.02, 2.52)); // prettier-ignore
  p.anchors.push([tx, ty, BELT.z], [ix, iy, BELT.z]);
}

/** 14 V and 150 A, with a pulley of 58.8 mm. */
export function alternator(p: Part, moving: M47Moving): void {
  const [x, y] = BELT.alternator;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('alu', put(Kit.lathe([[0.08, -0.14], [0.3, -0.14], [0.345, -0.1], [0.345, 0.09], [0.29, 0.14], [0.08, 0.14], [0.08, -0.14]], 40, 'z'), 2.42), put(Kit.lathe([[0, -0.14], [0.27, -0.14], [0.34, -0.08], [0.34, 0.12], [0, 0.12]], 40, 'z'), 2.04)); // prettier-ignore
  p.add('forged', put(Kit.ring(0.24, 0.335, 0.18, 'z', 40), 2.23));
  p.add('copper', put(Kit.torus(0.268, 0.03, 'z', 32, 7), 2.555));
  for (const [dx, dy] of Kit.circle(16, 0.345)) for (const z of [2.42, 2.04]) p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.14, 0), x + dx, y + dy, z, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.36, 0.8)) p.add('zinc', Kit.at(Kit.cyl(0.02, 0.54, 'z', 8), x + dx, y + dy, 2.24)); // prettier-ignore
  p.add('plastic', put(Kit.lathe([[0, -0.07], [0.22, -0.07], [0.26, -0.03], [0.26, 0.03], [0, 0.03]], 32, 'z'), 1.88)); // prettier-ignore
  p.label(['14 V', '150 A'], 0.24, 0.13, [x + 0.3365, y, 2.23, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  // Two eyes, bolted to the case
  for (const [dx, dy] of [
    [-0.3, 0.3],
    [-0.26, -0.32],
  ]) {
    p.add('diecast', Kit.at(Kit.cyl(0.085, 0.4, 'z', 20), x + dx, y + dy, 2.3), Kit.at(Kit.box(0.3, 0.1, 0.2, 0.02), x + dx - 0.18, y + dy, 2.3)); // prettier-ignore
    p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], 2.5, 1, 0.05));
  }
  const spin = turning(moving, p.addGroup(x, y), BELT.crankR / BELT.alternatorR);
  p.mesh('satin', [grooved(BELT.alternatorR, 0.1)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.09, 0.24, 'z', 14), 0, 0, 2.7)], spin);
  p.mesh('black', [Kit.at(Kit.cyl(0.2, 0.02, 'z', 24), 0, 0, 2.85)], spin);
  p.anchors.push([x, y, 2.3]);
}

/** Vane pump that helps to turn the steering wheel, with the tank for its oil on top. */
export function steeringpump(p: Part, moving: M47Moving): void {
  const [x, y] = BELT.steering;
  p.add('diecast', Kit.at(Kit.lathe([[0, -0.34], [0.16, -0.34], [0.2, -0.3], [0.2, 0.04], [0.23, 0.06], [0.23, 0.14], [0.1, 0.2], [0.08, 0.3], [0, 0.3]], 38, 'z'), x, y, 2.3)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(4, 0.17, 0.4)) p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx, y + dy, 1.95)); // prettier-ignore
  // Tank with its screw cap
  p.add('plastic', Kit.loft([{ y: y + 0.12, w: 0.3, d: 0.3, r: 0.08, x, z: 2.2 }, { y: y + 0.24, w: 0.46, d: 0.5, r: 0.1, x, z: 2.2 }, { y: y + 0.52, w: 0.5, d: 0.54, r: 0.1, x, z: 2.2 }, { y: y + 0.56, w: 0.52, d: 0.56, r: 0.1, x, z: 2.2 }, { y: y + 0.6, w: 0.5, d: 0.54, r: 0.1, x, z: 2.2 }])); // prettier-ignore
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.17, 0], [0.2, 0.02], [0.2, 0.1], [0.17, 0.13], [0, 0.13]], 30), x, y + 0.6, 2.2)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(9, 0.2)) p.add('black', Kit.at(Kit.cyl(0.03, 0.08, 'y', 8, 0), x + dx, y + 0.66, 2.2 + dz)); // prettier-ignore
  // Pressure line and return hose, cut off outside of the engine
  const lines: [Vec3[], number][] = [
    [[[x + 0.2, y - 0.04, 2.16], [x + 0.32, y - 0.08, 2.1], [x + 0.36, y - 0.3, 1.9], [x + 0.34, y - 0.56, 1.66]], 0.035],
    [[[x + 0.2, y + 0.3, 2.06], [x + 0.36, y + 0.28, 1.98], [x + 0.44, y + 0.06, 1.8], [x + 0.44, y - 0.24, 1.6]], 0.06],
  ]; // prettier-ignore
  for (const [path, r] of lines) p.add(r > 0.05 ? 'rubber' : 'satin', Kit.tube(path, r, 18, 10));
  // Bracket to the case
  p.add('diecast', Kit.at(Kit.box(0.4, 0.1, 0.34, 0.02), x - 0.3, y - 0.12, 2.24), Kit.at(Kit.box(0.34, 0.09, 0.2, 0.02), x - 0.32, y + 0.1, 2.24)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), BELT.crankR / BELT.steeringR);
  p.mesh('black', [grooved(BELT.steeringR, 0.54), hub(0.55)], spin);
  p.mesh('zinc', rimBolts(0.16, 3), spin);
  p.anchors.push([x, y, 2.3]);
}

/** Compressor of the air conditioning, low on the exhaust side, with a belt of its own. */
export function compressor(p: Part, moving: M47Moving): void {
  const [x, y] = BELT.compressor;
  p.add('alu', Kit.at(Kit.lathe([[0, -0.52], [0.26, -0.52], [0.32, -0.46], [0.32, -0.16], [0.35, -0.14], [0.35, 0.2], [0.31, 0.26], [0.18, 0.3], [0.18, 0.44], [0, 0.44]], 38, 'z'), x, y, 2.34)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(6, 0.32, 0.5)) p.add('alu', Kit.at(Kit.cyl(0.05, 0.66, 'z', 12), x + dx, y + dy, 2.2)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.2, 0.14, 0.4, 0.02), x + 0.06, y + 0.36, 2.06));
  for (const dz of [-0.1, 0.12]) p.add('brass', Kit.at(Kit.cyl(0.06, 0.12, 'y', 16), x + 0.06, y + 0.48, 2.06 + dz));
  // Four eyes, on a bracket at the block
  for (const dy of [-0.26, 0.26]) for (const z of [1.92, 2.4]) p.add('alu', Kit.at(Kit.cyl(0.07, 0.12, 'z', 16), x + 0.34, y + dy, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.14, 0.76, 0.1, 0.02), x + 0.4, y, 2.02), Kit.at(Kit.box(0.14, 0.76, 0.1, 0.02), x + 0.4, y, 2.3)); // prettier-ignore
  for (const dy of [-0.2, 0.22]) p.add('diecast', Kit.at(Kit.box(0.84, 0.1, 0.4, 0.02), x + 0.8, y + dy, 2.14));
  const put = (g: BufferGeometry) => Kit.at(g, 0, 0, BELT.acZ);
  const spin = turning(moving, p.addGroup(x, y), BELT.crankR / BELT.compressorR);
  p.mesh('satin', [grooved(BELT.compressorR, 0.5, BELT.acZ, BELT.acWidth), put(Kit.ring(0.2, 0.51, 0.09, 'z', 40))], spin); // prettier-ignore
  p.mesh('black', [Kit.at(Kit.ring(0.08, 0.44, 0.03, 'z', 36), 0, 0, BELT.acZ + 0.07)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.09, 0.14, 'z', 20), 0, 0, BELT.acZ + 0.03)], spin);
  p.mesh(
    'bolt',
    Kit.circle(5, 0.28).map(([dx, dy]) => Kit.at(Kit.hex(0.03, 0.03, 'z'), dx, dy, BELT.acZ + 0.095)),
    spin,
  );
  p.anchors.push([x, y, 2.3]);
}
