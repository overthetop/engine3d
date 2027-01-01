import type { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { FLOOR_Y, FRAME_Y, HALF, HEAD_W, KINDS, PORT_Y, PORT_Z, type Side, SIDES, valveAt } from '../shapes';
import { JOINT_W } from './gasket';

/** Studs of the exhaust manifold, above and below each port. */
export const STUDS = dims.bores.flatMap((z) => [-0.19, 0.19].map((dy) => [PORT_Y + dy, z - PORT_Z + (dy > 0 ? 0.16 : -0.16)] as const)); // prettier-ignore
/** Duct that leads hot exhaust through the head to the valve on the intake side. */
export const EGR_DUCT = { y: 3.18, z: -1.72 } as const;

/** Aluminum head: upright valves, a flat roof over the pistons, and ports on both sides. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(JOINT_W * 2, HALF * 2, 0.08);
  for (const z of dims.bores) {
    Kit.hole(slab, 0, z, 0.036);
    for (const side of SIDES) for (const kind of KINDS) Kit.hole(slab, side * dims.valveX, z + kind * dims.valveZ, dims.valveR + 0.004); // prettier-ignore
  }
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 10 }));
  p.add('alu', Kit.loft([{ y: y0 + 0.02, w: JOINT_W * 2, d: HALF * 2, r: 0.08 }, { y: y0 + 0.14, w: JOINT_W * 2 + 0.02, d: HALF * 2, r: 0.08 }, { y: y0 + 0.22, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }], { capBottom: false })); // prettier-ignore
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, FRAME_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, FRAME_Y - 0.02, FRAME_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    // Sleeve that keeps the oil away from the injector
    p.add('satin', Kit.at(Kit.ring(0.09, 0.106, 0.16, 'y', 20), 0, FLOOR_Y + 0.07, z));
    for (const side of SIDES) seats(p, inside, side, z);
  }
  intakeSide(p);
  exhaustSide(p);
  ends(p);
  p.anchors.push(...dims.bores.map((z) => [0, y0, z] as const));
}

/** Steel seats, and the guides and spring seats above them. */
function seats(p: Part, inside: Group, side: Side, z: number): void {
  const r = dims.valveR;
  for (const kind of KINDS) {
    const frame = valveAt(side, z, kind);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('satin', [put(Kit.at(Kit.ring(r - 0.028, r + 0.005, 0.05, 'y', 14, 0), 0, 0.034, 0)), put(Kit.at(Kit.ring(0.034, 0.115, 0.012, 'y', 12, 0), 0, FLOOR_Y - dims.headY + 0.006, 0))], inside); // prettier-ignore
    p.mesh('bronze', [put(Kit.at(Kit.ring(0.031, 0.05, 0.16, 'y', 8), 0, 0.58, 0))], inside);
  }
}

function intakeSide(p: Part): void {
  const flange = Kit.rect(3.6, 0.42, 0.08);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.34, 0.26, 0.08, -z - PORT_Z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), HEAD_W + 0.015, PORT_Y, 0)); // prettier-ignore
  for (const z of dims.bores) {
    p.add('dark', Kit.at(Kit.box(0.008, 0.26, 0.34, 0), HEAD_W + 0.004, PORT_Y, z + PORT_Z));
    // Thread of the glow plug, below the ports
    p.add('alu', Kit.aim(Kit.cyl(0.085, 0.16, 'y', 18), [0.66, 2.456, z - 0.02], [0.99, 0.141, 0]));
  }
  p.add('alu', Kit.at(Kit.box(0.035, 0.04, HALF * 2 - 0.14), HEAD_W + 0.004, 3.32, 0));
  // Mouth of the duct for the exhaust that goes back
  p.add('alu', Kit.at(Kit.cyl(0.16, 0.06, 'x', 30), HEAD_W + 0.02, EGR_DUCT.y, EGR_DUCT.z));
  p.add('dark', Kit.at(Kit.cyl(0.085, 0.01, 'x', 24, 0), HEAD_W + 0.051, EGR_DUCT.y, EGR_DUCT.z));
}

function exhaustSide(p: Part): void {
  for (const z of dims.bores) {
    p.add('deck', Kit.at(Kit.ext(Kit.rect(0.52, 0.56, 0.12), 0.05, { bevel: 0.008, curve: 5 }).rotateY(Math.PI / 2), -HEAD_W - 0.015, PORT_Y, z - PORT_Z)); // prettier-ignore
    p.add('dark', Kit.at(Kit.box(0.008, 0.26, 0.32, 0), -HEAD_W - 0.041, PORT_Y, z - PORT_Z));
  }
  for (const [y, z] of STUDS) p.add('zinc', Kit.at(Kit.cyl(0.026, 0.2, 'x', 10), -HEAD_W - 0.1, y, z));
  p.add('alu', Kit.at(Kit.box(0.035, 0.05, HALF * 2 - 0.14), -HEAD_W - 0.004, 3.34, 0));
  // The duct for the exhaust that goes back, cast into the rear end
  p.add('alu', Kit.at(Kit.cyl(0.14, HEAD_W * 2 + 0.06, 'x', 28), 0, EGR_DUCT.y, EGR_DUCT.z - 0.11));
  p.add('alu', Kit.at(Kit.cyl(0.16, 0.08, 'x', 28), -HEAD_W - 0.03, EGR_DUCT.y, EGR_DUCT.z));
}

function ends(p: Part): void {
  const plug = () => Kit.lathe([[0, 0], [0.12, 0], [0.12, 0.03], [0.1, 0.03], [0.08, 0.01], [0, 0.01]], 22, 'z'); // prettier-ignore
  p.add('satin', Kit.at(plug(), 0.3, 2.68, HALF), Kit.at(plug(), -0.42, 3.1, HALF));
  // Lifting eyes, front right and rear left
  for (const [side, z] of [
    [1, 1.72],
    [-1, 1.66],
  ]) {
    const eye = Kit.rect(0.22, 0.44, 0.1);
    Kit.hole(eye, 0, 0.12, 0.055);
    p.add('zinc', Kit.at(Kit.ext(eye, 0.04).rotateY(Math.PI / 2), side * (HEAD_W + 0.03), 3.36, z));
    p.add('bolt', Kit.boltAt(0.035, 0.05, side * (HEAD_W + 0.05), 3.22, z, 0, 0, (-side * Math.PI) / 2));
  }
}
