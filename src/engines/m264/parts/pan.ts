import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BALANCER } from '../chain';
import { HALF, boltAt, box } from '../shapes';
import { SKIRT_Y } from './block';
import { CASE_Z } from './timingcase';

const BACK = -HALF + 0.03;
const FRONT = CASE_Z + 0.02;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
const JOINT = SKIRT_Y - 0.005;
/** Floor of the shallow front, joint of the deep rear with the lower pan, and its floor. */
const SHALLOW = -1.5;
export const DEEP = { y: -2.0, floor: -2.34, z: -0.98, long: 1.7, w: 1.34 };
/** Drain plug on the exhaust side of the lower pan, and the oil level sensor on the intake side above it. */
const DRAIN: Vec3 = [-DEEP.w / 2 - 0.015, -2.2, -0.72];
export const LEVEL: Vec3 = [0.68, -1.78, -1.3];

const open = { capTop: false, seg: 5 };

/** Inside of the walls, seen from above. */
function lining(p: Part, [w, d]: Vec2, [y0, y1]: Vec2, z: number): void {
  const ring = Kit.rect(w, d, 0.2);
  ring.holes.push(Kit.rectPath(w - 0.05, d - 0.05, 0.18));
  p.add('diecast', Kit.at(Kit.plan(ring, y0, y1, { bevel: 0, curve: 5 }), 0, 0, z));
}

/** Upper pan of die-cast aluminum: shallow below the oil pump and the balance shafts, and open below at the deep rear. */
export function oilpan(p: Part): void {
  const rim = Kit.rect(2.14, LENGTH, 0.12);
  rim.holes.push(Kit.rectPath(1.78, LENGTH - 0.14, 0.12));
  p.add('diecast', Kit.at(Kit.plan(rim, JOINT - 0.06, JOINT - 0.006, { bevel: 0.01 }), 0, 0, MIDDLE));
  p.add('rubber', Kit.at(Kit.plan(rim, JOINT - 0.006, JOINT, { bevel: 0 }), 0, 0, MIDDLE));
  const layer = (y: number, w: number, d: number, r = 0.2) => ({ y, w, d, r, z: MIDDLE });
  p.add('diecast', Kit.loft([layer(SHALLOW, 1.5, LENGTH - 0.24, 0.22), layer(SHALLOW + 0.05, 1.62, LENGTH - 0.12, 0.22), layer(SHALLOW + 0.16, 1.68, LENGTH - 0.07), layer(JOINT - 0.05, 1.9, LENGTH - 0.03, 0.16)], { ...open, capBottom: false })); // prettier-ignore
  const { y, z, long, w } = DEEP;
  p.add('diecast', Kit.loft([{ y, w, d: long, r: 0.18, z }, { y: y + 0.2, w: w + 0.02, d: long + 0.02, r: 0.2, z }, { y: SHALLOW - 0.1, w: w + 0.08, d: long + 0.1, r: 0.2, z: z + 0.04 }, { y: SHALLOW + 0.06, w: 1.52, d: long + 0.5, r: 0.2, z: z + 0.2 }], { ...open, capBottom: false })); // prettier-ignore
  lining(p, [1.6, LENGTH - 0.14], [SHALLOW + 0.03, JOINT - 0.06], MIDDLE);
  lining(p, [w - 0.06, long - 0.06], [y, SHALLOW + 0.03], z);
  const floor = Kit.rect(1.58, LENGTH - 0.16, 0.2);
  floor.holes.push(Kit.rectPath(w - 0.08, long - 0.08, 0.2, 0, MIDDLE - z));
  p.add('diecast', Kit.at(Kit.plan(floor, SHALLOW + 0.005, SHALLOW + 0.035, { bevel: 0 }), 0, 0, MIDDLE));
  // Flange for the lower pan
  const flange = Kit.rect(w + 0.18, long + 0.18, 0.2);
  flange.holes.push(Kit.rectPath(w - 0.08, long - 0.08, 0.16));
  p.add('diecast', Kit.at(Kit.plan(flange, y, y + 0.07, { bevel: 0.01, curve: 6 }), 0, 0, z));
  for (const [x, dz] of LOWER_BOLTS) p.add('diecast', Kit.at(Kit.cyl(0.055, 0.2, 'y', 10), x, y + 0.1, z + dz));
  // Ribs that keep the walls from humming
  for (const x of [-1, 1]) {
    for (let i = 0; i < 9; i++) p.add('diecast', Kit.at(box(0.055, 0.6, 0.035, 0.01), x * 0.885, -1.16, BACK + 0.26 + i * 0.48, 0, 0, x * -0.16)); // prettier-ignore
    for (let i = 0; i < 4; i++) p.add('diecast', Kit.at(box(0.045, 0.4, 0.035, 0.01), x * 0.7, -1.72, z - 0.57 + i * 0.38, 0, 0, x * -0.06)); // prettier-ignore
    for (let i = 0; i < 10; i++) p.add('satin', boltAt(0.032, 0.045, x * 1.0, JOINT - 0.062, BACK + 0.18 + i * 0.44, Math.PI)); // prettier-ignore
  }
  for (let i = 0; i < 3; i++) p.add('diecast', Kit.at(box(1.3, 0.03, 0.03, 0.008), 0, SHALLOW - 0.008, 0.4 + i * 0.7));
  // Corner that is bolted to the gearbox, and the seat of the level sensor
  p.add('diecast', Kit.at(box(1.5, 0.5, 0.06, 0.014), 0, -1.18, BACK - 0.02));
  p.add('diecast', Kit.at(Kit.cyl(0.15, 0.1, 'x', 18), LEVEL[0] + 0.02, LEVEL[1], LEVEL[2]));
  p.anchors.push([-1.0, JOINT, 2.1], [1.0, JOINT, 2.1], [0.7, -1.7, z]);
}

/** Bolts of the lower pan around its edge, from the middle. */
const LOWER_BOLTS: readonly Vec2[] = [-0.78, -0.26, 0.26, 0.78].flatMap((dz): Vec2[] => [[-DEEP.w / 2 - 0.045, dz], [DEEP.w / 2 + 0.045, dz]]).concat([-0.36, 0.12].flatMap((x): Vec2[] => [[x, -DEEP.long / 2 - 0.045], [x + 0.24, DEEP.long / 2 + 0.045]])); // prettier-ignore

/** Shallow dish that closes the deep end from below. It comes off alone, without lifting the engine. */
export function lowerpan(p: Part): void {
  const { y, floor, z, long, w } = DEEP;
  const flange = Kit.rect(w + 0.18, long + 0.18, 0.2);
  flange.holes.push(Kit.rectPath(w - 0.1, long - 0.1, 0.16));
  p.add('diecast', Kit.at(Kit.plan(flange, y - 0.07, y - 0.008, { bevel: 0.01, curve: 6 }), 0, 0, z));
  p.add('rubber', Kit.at(Kit.plan(flange, y - 0.008, y, { bevel: 0, curve: 4 }), 0, 0, z));
  const ring = (at: number, inset: number, r = 0.18) => ({ y: at, w: w - inset * 2, d: long - inset * 2, r, z });
  p.add('diecast', Kit.loft([ring(floor, 0.12), ring(floor + 0.03, 0.05), ring(floor + 0.14, 0.015), ring(y - 0.05, 0)], open)); // prettier-ignore
  p.add('diecast', Kit.loft([ring(floor + 0.035, 0.14), ring(floor + 0.04, 0.14)], open));
  lining(p, [w - 0.1, long - 0.1], [floor + 0.04, y - 0.06], z);
  // Ribs below, around a round pocket under the sieve
  for (const x of [-0.42, 0.42]) p.add('diecast', Kit.at(box(0.04, 0.035, long - 0.4, 0.01), x, floor - 0.008, z));
  for (const dz of [-0.55, 0, 0.55]) p.add('diecast', Kit.at(box(w - 0.36, 0.035, 0.04, 0.01), 0, floor - 0.008, z + dz)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ring(0.24, 0.28, 0.05, 'y', 24), 0.1, floor + 0.05, z - 0.02));
  for (const [x, dz] of LOWER_BOLTS) {
    p.add('diecast', Kit.at(Kit.cyl(0.065, 0.07, 'y', 10), x, y - 0.045, z + dz));
    p.add('zinc', boltAt(0.038, 0.05, x, y - 0.08, z + dz, Math.PI));
  }
  p.add('diecast', Kit.at(Kit.cyl(0.14, 0.16, 'x', 14), DRAIN[0] + 0.07, DRAIN[1], DRAIN[2]));
  p.anchors.push([0.3, floor, z + 0.3]);
}

/** Screw of steel with a sealing ring, low in the side of the lower pan. The ring is renewed at every oil change. */
export function drainplug(p: Part): void {
  const [x, y, z] = DRAIN;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('zinc', put(Kit.lathe([[0, -0.13], [0.08, -0.13], [0.095, -0.115], [0.095, -0.03], [0.13, -0.025], [0.13, 0.0], [0, 0.0]], 26, 'x')), put(Kit.at(Kit.hex(0.095, 0.1, 'x'), -0.1, 0, 0)), put(Kit.at(Kit.cyl(0.07, 0.2, 'x', 10), 0.1, 0, 0))); // prettier-ignore
  for (let i = 0; i < 6; i++) p.add('zinc', put(Kit.at(Kit.torus(0.07, 0.01, 'x', 12, 5), 0.04 + i * 0.03, 0, 0)));
  p.add('copper', put(Kit.at(Kit.ring(0.075, 0.118, 0.016, 'x', 18, 0.003), 0.006, 0, 0)));
  p.anchors.push([x - 0.1, y, z]);
}

/** Two plates that keep the crankshaft from whipping the oil into foam. */
export function baffle(p: Part): void {
  const y = BALANCER.driven[1] + 0.02;
  const rear = Kit.rect(1.5, 0.66, 0.08);
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) rear.holes.push(Kit.rectPath(0.17, 0.22, 0.04, -0.6 + i * 0.24, -0.16 + k * 0.32)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.plan(rear, y, y + 0.02, { bevel: 0, curve: 2 }), 0, 0, -1.4));
  // Turned-up lips that scrape the oil off
  for (const z of [-1.6, -1.24]) p.add('zinc', Kit.at(box(1.5, 0.045, 0.014, 0.003), 0, y + 0.035, z, 0.6));
  for (const x of [-0.74, 0.74]) {
    const side = Kit.rect(0.1, 1.64, 0.03);
    for (let i = 0; i < 6; i++) side.holes.push(Kit.rectPath(0.045, 0.18, 0.02, 0, -0.68 + i * 0.27));
    p.add('zinc', Kit.at(Kit.plan(side, y, y + 0.02, { bevel: 0, curve: 3 }), x * 0.965, 0, -0.23));
    for (const z of [-0.8, -0.1, 0.5]) p.add('bolt', Kit.at(Kit.hex(0.03, 0.03), x, y + 0.03, z));
  }
  p.anchors.push([0.4, y, -1.5], [0.76, y, 0.3]);
}
