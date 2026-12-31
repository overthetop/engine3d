import type { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { CASE_Z, caseBetween, caseJoint } from '../case';
import { dims } from '../dims';
import {
  CAM_BEARINGS,
  camCenter,
  COVER_Y,
  FLOOR_Y,
  HALF,
  HEAD_W,
  PORT_Y,
  PORT_Z,
  type Side,
  SIDES,
  valveFrame,
} from '../shapes';
import { FRONT_BOLTS, JOINT_W } from './gasket';

/** Studs of the exhaust manifold, above and below each port. */
export const STUDS = dims.bores.flatMap((z, i) => [-0.2, 0.2].map((dy) => [PORT_Y + dy, z + (i < 2 ? 0.17 : -0.17)] as const)); // prettier-ignore
/** Size of the opening of an intake port. */
export const PORT = { w: 0.24, h: 0.24 };

/** Aluminum head: upright valves, a flat roof over the pistons, and a housing for the chain in front. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(JOINT_W * 2, HALF * 2, 0.08);
  for (const z of dims.bores) {
    Kit.hole(slab, 0, z, 0.036);
    for (const x of [-1, 1]) for (const s of [-1, 1]) Kit.hole(slab, x * dims.valveX, z + s * dims.valveZ, dims.valveR + 0.004); // prettier-ignore
  }
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 18 }));
  p.add('alu', Kit.loft([{ y: y0 + 0.02, w: JOINT_W * 2, d: HALF * 2, r: 0.08 }, { y: y0 + 0.14, w: JOINT_W * 2 + 0.02, d: HALF * 2, r: 0.08 }, { y: y0 + 0.22, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }], { capBottom: false })); // prettier-ignore
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, COVER_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, COVER_Y - 0.02, COVER_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    // Sleeve that keeps the oil away from the injector
    p.add('satin', Kit.at(Kit.ring(0.09, 0.106, 0.16, 'y', 20), 0, FLOOR_Y + 0.07, z));
    for (const side of SIDES) seats(p, inside, side, z);
  }
  p.mesh(
    'alu',
    SIDES.flatMap((side) => CAM_BEARINGS.map((z) => saddle(side, z))),
    inside,
  );
  intakeSide(p);
  exhaustSide(p);
  chainHousing(p);
  ends(p);
  p.anchors.push(...dims.bores.map((z) => [0, y0, z] as const));
}

/** Steel seats, and the guides and spring seats above them. */
function seats(p: Part, inside: Group, side: Side, z: number): void {
  const r = dims.valveR;
  for (const s of [-1, 1]) {
    const frame = valveFrame(side, z + s * dims.valveZ);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('satin', [put(Kit.at(Kit.ring(r - 0.028, r + 0.005, 0.05, 'y', 20, 0), 0, 0.034, 0)), put(Kit.at(Kit.ring(0.034, 0.115, 0.012, 'y', 18, 0), 0, FLOOR_Y - dims.headY + 0.006, 0))], inside); // prettier-ignore
    p.mesh('bronze', [put(Kit.at(Kit.ring(0.031, 0.05, 0.16, 'y', 12), 0, 0.58, 0))], inside);
  }
}

/** Lower half of a camshaft bearing, on a pillar that stands on the floor. */
function saddle(side: Side, z: number) {
  const [x, y] = camCenter(side);
  const pillar = Kit.poly([[-0.17, FLOOR_Y - y], [0.17, FLOOR_Y - y], [0.17, -0.002], [0.122, -0.002]]); // prettier-ignore
  pillar.absarc(0, 0, 0.122, 0, -Math.PI, true);
  pillar.lineTo(-0.17, -0.002);
  return Kit.at(Kit.ext(pillar, 0.11, { bevel: 0, curve: 8 }), x, y, z);
}

function intakeSide(p: Part): void {
  const flange = Kit.rect(3.66, 0.36, 0.08);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(PORT.w, PORT.h, 0.07, PORT_Z - z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), HEAD_W + 0.015, PORT_Y, 0)); // prettier-ignore
  for (const z of dims.bores) {
    p.add('dark', Kit.at(Kit.box(0.008, PORT.h, PORT.w, 0), HEAD_W + 0.004, PORT_Y, z - PORT_Z));
    // Thread of the glow plug, below the ports
    p.add('alu', Kit.aim(Kit.cyl(0.085, 0.2, 'y', 18), [0.7, 2.44, z], [0.95, 0.32, 0]));
  }
  for (const y of [3.08, 3.24]) p.add('alu', Kit.at(Kit.box(0.035, 0.04, HALF * 2 - 0.14), HEAD_W + 0.004, y, 0));
}

function exhaustSide(p: Part): void {
  for (const z of dims.bores) {
    p.add('deck', Kit.at(Kit.ext(Kit.rect(0.5, 0.56, 0.12), 0.05, { bevel: 0.008, curve: 5 }).rotateY(Math.PI / 2), -HEAD_W - 0.015, PORT_Y, z)); // prettier-ignore
    p.add('dark', Kit.at(Kit.box(0.008, 0.26, 0.34, 0), -HEAD_W - 0.041, PORT_Y, z));
  }
  for (const [y, z] of STUDS) p.add('zinc', Kit.at(Kit.cyl(0.026, 0.2, 'x', 10), -HEAD_W - 0.1, y, z));
  for (const z of [-1.6, -0.91, 0, 0.91, 1.6]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.1, 0], [0.1, 0.03], [0.08, 0.03], [0.065, 0.01], [0, 0.01]], 20, 'x'), -HEAD_W + 0.002, 3.2, z, 0, Math.PI)); // prettier-ignore
  p.add('alu', Kit.at(Kit.box(0.035, 0.05, HALF * 2 - 0.14), -HEAD_W - 0.004, 3.38, 0));
}

/** The upper chain runs through the front of the head, which stands on the timing case. */
function chainHousing(p: Part): void {
  const { front, walls, bolts } = caseBetween(dims.headY, COVER_Y);
  p.add('alu', walls);
  p.add('zinc', bolts);
  p.add('alu', caseJoint(dims.headY, dims.headY + 0.07));
  for (const [x, z] of FRONT_BOLTS) p.add('alu', Kit.at(Kit.cyl(0.075, 0.08, 'y', 16), x, dims.headY + 0.04, z));
  const [cx, cy] = camCenter(-1);
  // Round opening over the end of the exhaust camshaft, for the vacuum pump
  const cut = Array.from({ length: 25 }, (_, i): Vec2 => {
    const a = Math.PI + (i / 24) * Math.PI;
    return [cx + Math.cos(a) * 0.27, cy + Math.sin(a) * 0.27];
  });
  const at = front.findIndex(([x]) => x < 0);
  const opened = Kit.poly([...front.slice(0, at), ...cut.toReversed(), ...front.slice(at)]);
  p.add('alu', Kit.at(Kit.ext(opened, 0.045, { bevel: 0, curve: 18 }), 0, 0, CASE_Z - 0.022));
  p.add('alu', Kit.at(Kit.cyl(0.4, 0.05, 'z', 40, 0.018), 0.6, 2.86, CASE_Z - 0.02));
  for (const [x, y, length, turn] of [
    [0, 2.62, 1.45, 0],
    [0.1, 3.12, 1.4, 0],
    [0.64, 2.55, 0.46, 1.87],
    [-0.4, 2.62, 0.5, 1.4],
  ])
    p.add('alu', Kit.at(Kit.box(length, 0.045, 0.05, 0.014), x, y, CASE_Z + 0.01, 0, 0, turn));
}

function ends(p: Part): void {
  // Round plugs of the casting at the rear
  for (const [x, y] of [[-0.36, 2.62], [0.3, 2.62], [0, 3.1]]) p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.12, 0], [0.12, 0.03], [0.1, 0.03], [0.08, 0.01], [0, 0.01]], 22, 'z'), x, y, -HALF, 0, Math.PI)); // prettier-ignore
  // Lifting eyes, front right and rear left
  for (const [side, z] of [
    [1, 1.72],
    [-1, -1.76],
  ]) {
    const eye = Kit.rect(0.22, 0.44, 0.1);
    Kit.hole(eye, 0, 0.12, 0.055);
    p.add('zinc', Kit.at(Kit.ext(eye, 0.04).rotateY(Math.PI / 2), side * (HEAD_W + 0.03), 3.5, z));
    p.add('bolt', Kit.boltAt(0.035, 0.05, side * (HEAD_W + 0.05), 3.36, z, 0, 0, (-side * Math.PI) / 2));
  }
}
