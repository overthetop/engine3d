import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BALANCER } from '../chain';
import { HALF } from '../shapes';
import { SKIRT_Y } from './block';
import { CASE_Z } from './timingcase';

const BACK = -HALF + 0.03;
const FRONT = CASE_Z + 0.02;
const MIDDLE = (BACK + FRONT) / 2;
const LENGTH = FRONT - BACK;
const JOINT = SKIRT_Y - 0.005;
/** Floor of the shallow front, and of the deep rear with its middle and length. */
const SHALLOW = -1.5;
export const DEEP = { y: -2.02, z: -1.1, long: 1.6 };
/** Drain plug at the front of the deep end, and the oil level sensor at its rear. */
const DRAIN: Vec3 = [-0.3, DEEP.y, -0.62];
export const LEVEL: Vec3 = [0.6, -1.78, -1.5];

const open = { capTop: false, seg: 5 };

/** Inside of the walls, seen from above. */
function lining(p: Part, [w, d]: Vec2, [y0, y1]: Vec2, z: number): void {
  const ring = Kit.rect(w, d, 0.2);
  ring.holes.push(Kit.rectPath(w - 0.05, d - 0.05, 0.18));
  p.add('diecast', Kit.at(Kit.plan(ring, y0, y1, { bevel: 0, curve: 5 }), 0, 0, z));
}

/** Pan of die-cast aluminum: shallow below the oil pump and the balance shafts, and deep at the rear. */
export function oilpan(p: Part): void {
  const rim = Kit.rect(2.14, LENGTH, 0.12);
  rim.holes.push(Kit.rectPath(1.78, LENGTH - 0.14, 0.12));
  p.add('diecast', Kit.at(Kit.plan(rim, JOINT - 0.06, JOINT - 0.006, { bevel: 0.01 }), 0, 0, MIDDLE));
  p.add('rubber', Kit.at(Kit.plan(rim, JOINT - 0.006, JOINT, { bevel: 0 }), 0, 0, MIDDLE));
  const layer = (y: number, w: number, d: number, r = 0.2) => ({ y, w, d, r, z: MIDDLE });
  p.add('diecast', Kit.loft([layer(SHALLOW, 1.5, LENGTH - 0.24, 0.22), layer(SHALLOW + 0.05, 1.62, LENGTH - 0.12, 0.22), layer(SHALLOW + 0.16, 1.68, LENGTH - 0.07), layer(JOINT - 0.05, 1.9, LENGTH - 0.03, 0.16)], { ...open, capBottom: false })); // prettier-ignore
  const { y, z, long } = DEEP;
  p.add('diecast', Kit.loft([{ y, w: 1.08, d: long - 0.14, r: 0.18, z }, { y: y + 0.04, w: 1.2, d: long, r: 0.2, z }, { y: y + 0.14, w: 1.26, d: long + 0.04, r: 0.2, z }, { y: SHALLOW - 0.12, w: 1.38, d: long + 0.06, r: 0.2, z: z + 0.02 }, { y: SHALLOW + 0.06, w: 1.5, d: long + 0.3, r: 0.2, z: z + 0.13 }], open)); // prettier-ignore
  lining(p, [1.6, LENGTH - 0.14], [SHALLOW + 0.03, JOINT - 0.06], MIDDLE);
  lining(p, [1.22, long], [y + 0.05, SHALLOW + 0.03], z);
  const floor = Kit.rect(1.58, LENGTH - 0.16, 0.2);
  floor.holes.push(Kit.rectPath(1.2, long - 0.02, 0.2, 0, MIDDLE - z));
  p.add('diecast', Kit.at(Kit.plan(floor, SHALLOW + 0.01, SHALLOW + 0.035, { bevel: 0 }), 0, 0, MIDDLE), Kit.at(Kit.plan(Kit.rect(1.2, long - 0.02, 0.2), y + 0.02, y + 0.045, { bevel: 0 }), 0, 0, z)); // prettier-ignore
  // Ribs that keep the walls from humming
  for (const x of [-1, 1]) {
    for (let i = 0; i < 9; i++) p.add('diecast', Kit.at(Kit.box(0.055, 0.82, 0.035, 0.01), x * 0.9, -1.02, BACK + 0.26 + i * 0.48, 0, 0, x * -0.115)); // prettier-ignore
    for (let i = 0; i < 4; i++) p.add('diecast', Kit.at(Kit.box(0.045, 0.34, 0.035, 0.01), x * 0.655, -1.76, z - 0.57 + i * 0.38, 0, 0, x * -0.1)); // prettier-ignore
    for (let i = 0; i < 10; i++) p.add('satin', Kit.boltAt(0.032, 0.045, x * 1.0, JOINT - 0.062, BACK + 0.18 + i * 0.44, Math.PI)); // prettier-ignore
  }
  for (let i = 0; i < 5; i++)
    p.add('diecast', Kit.at(Kit.box(0.03, 0.03, long - 0.3, 0.008), -0.4 + i * 0.2, y - 0.008, z));
  for (let i = 0; i < 3; i++)
    p.add('diecast', Kit.at(Kit.box(1.3, 0.03, 0.03, 0.008), 0, SHALLOW - 0.008, 0.2 + i * 0.7));
  // Seats of the drain plug and of the level sensor
  p.add('diecast', Kit.at(Kit.cyl(0.13, 0.07, 'y', 18), DRAIN[0], y - 0.01, DRAIN[2]));
  p.add('diecast', Kit.at(Kit.cyl(0.15, 0.1, 'x', 18), LEVEL[0] + 0.03, LEVEL[1], LEVEL[2]));
  p.anchors.push([-1.0, JOINT, 2.1], [1.0, JOINT, 2.1], [0, y, z]);
}

/** Plug of plastic that turns in by part of a turn, up to its stop. A new one goes in at every oil change. */
export function drainplug(p: Part): void {
  const [x, y, z] = DRAIN;
  p.add('black', Kit.at(Kit.lathe([[0, -0.07], [0.085, -0.07], [0.1, -0.06], [0.1, -0.02], [0.07, -0.015], [0.065, 0.1], [0, 0.1]], 22), x, y - 0.045, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.15, 0.04, 0.045, 0.008), x, y - 0.13, z));
  for (const s of [-1, 1]) p.add('black', Kit.at(Kit.box(0.03, 0.03, 0.05, 0.005), x + s * 0.075, y + 0.03, z));
  p.add('rubber', Kit.at(Kit.torus(0.07, 0.01, 'y', 18, 6), x, y - 0.052, z));
  p.anchors.push([x, y - 0.12, z]);
}

/** Two plates that keep the crankshaft from whipping the oil into foam. */
export function baffle(p: Part): void {
  const y = BALANCER.driven[1] + 0.02;
  const rear = Kit.rect(1.5, 0.66, 0.08);
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) rear.holes.push(Kit.rectPath(0.17, 0.22, 0.04, -0.6 + i * 0.24, -0.16 + k * 0.32)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.plan(rear, y, y + 0.02, { bevel: 0, curve: 2 }), 0, 0, -1.4));
  // Turned-up lips that scrape the oil off
  for (const z of [-1.6, -1.24]) p.add('zinc', Kit.at(Kit.box(1.5, 0.045, 0.014, 0.003), 0, y + 0.035, z, 0.6));
  for (const x of [-0.74, 0.74]) {
    const side = Kit.rect(0.1, 1.64, 0.03);
    for (let i = 0; i < 6; i++) side.holes.push(Kit.rectPath(0.045, 0.18, 0.02, 0, -0.68 + i * 0.27));
    p.add('zinc', Kit.at(Kit.plan(side, y, y + 0.02, { bevel: 0, curve: 3 }), x * 0.965, 0, -0.23));
    for (const z of [-0.8, -0.1, 0.5]) p.add('bolt', Kit.at(Kit.hex(0.03, 0.03), x, y + 0.03, z));
  }
  p.anchors.push([0.4, y, -1.5], [0.76, y, 0.3]);
}
