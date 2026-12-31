import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { LoftRing } from '../../../modeling/kit';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { vacuumHose, vacuumValve } from '../vacuum';
import { HEAD_W, PLENUM, PORT_Y, PORT_Z, runnerPath } from '../shapes';

/** Shaft of the swirl flaps, and the vacuum capsule in front that turns it. */
const SHAFT = { x: 0.86, y: PORT_Y + 0.2 };
export const SWIRL_CAN = { x: SHAFT.x + 0.13, y: SHAFT.y + 0.24, z: 1.66 };

/** Vacuum valves for the swirl flaps and for the valve of the exhaust gas, on the outside of the plenum. */
export const SWIRL_VALVE: Vec3 = [1.5, 2.72, -1.4];
export const EGR_VALVE: Vec3 = [1.5, 2.72, -1.0];

/** Manifold of black plastic with two ducts for each cylinder. A flap can shut one of them. */
export function intake(p: Part): void {
  const { x, y, from, to } = PLENUM;
  const section = (z: number, w: number, h: number): LoftRing => ({ y: z, w, d: h, r: Math.min(w, h) * 0.38 });
  const body = Kit.loft([section(from - 0.06, 0.2, 0.22), section(from, 0.32, 0.36), section(from + 0.1, 0.38, 0.42), section(to - 0.2, 0.42, 0.46), section(to, 0.42, 0.46)], { seg: 7 }); // prettier-ignore
  p.add('plastic', Kit.at(body, x, y, 0, Math.PI / 2));
  for (const z of [-1.2, -0.68, -0.2, 0.24, 0.7, 1.16]) p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.43, 0.47, 0.17), 0.03, { bevel: 0.006 }), x, y, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.5, 0.54, 0.12), 0.05, { bevel: 0.008 }), x, y, to));
  const flange = Kit.rect(3.62, 0.34, 0.08);
  for (const z of dims.bores) for (const s of [-1, 1]) flange.holes.push(Kit.rectPath(0.17, 0.22, 0.06, -z + s * PORT_Z, 0)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(flange, 0.045, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), HEAD_W + 0.066, PORT_Y, 0)); // prettier-ignore
  for (const z of dims.bores) for (const s of [-1, 1]) p.add('plastic', duct(z + s * PORT_Z));
  for (const z of [1.82, 0.91, 0, -0.91, -1.76]) for (const dy of [-0.1, 0.1]) p.add('zinc', Kit.boltAt(0.034, 0.05, HEAD_W + 0.09, PORT_Y + dy, Math.max(-1.76, Math.min(1.76, z)), 0, 0, -Math.PI / 2)); // prettier-ignore
  flaps(p);
  valves(p);
  // Stays between plenum and flange, and the studs of the mounting above
  for (const z of [0, -0.91]) p.add('plastic', Kit.at(Kit.box(0.42, 0.3, 0.03, 0.008), 0.99, PORT_Y + 0.12, z, 0, 0, 0.5)); // prettier-ignore
  p.anchors.push([x, y, 1.2], [x, y, -1.2]);
}

/** Two vacuum valves on one bracket, with a hose from each to its capsule and one that brings the vacuum. */
function valves(p: Part): void {
  p.add('satin', Kit.at(Kit.box(0.025, 0.3, 0.62, 0.008), 1.488, 2.76, -1.2));
  for (const at of [SWIRL_VALVE, EGR_VALVE]) vacuumValve(p, at, 1);
  const x = SWIRL_VALVE[0] + 0.1;
  const hoses: Vec3[][] = [
    [[x, 2.89, -1.365], [x, 3.0, -1.33], [1.55, 3.06, -1.2], [1.53, 3.06, 1.0], [1.54, 3.1, 1.36], [1.4, 3.3, 1.46], [1.2, 3.33, 1.5], [1.08, 3.22, 1.56], [SWIRL_CAN.x + 0.02, SWIRL_CAN.y, 1.76], [SWIRL_CAN.x, SWIRL_CAN.y, 1.79]],
    [[x, 2.89, -0.965], [x, 2.96, -0.92], [1.55, 3.0, -0.8], [1.53, 3.0, 1.0], [1.58, 3.1, 1.5], [1.6, 3.4, 1.86], [1.52, 3.72, 2.0], [1.4, 3.76, 2.04], [1.32, 3.68, 2.04]],
  ]; // prettier-ignore
  for (const path of hoses) vacuumHose(p, path);
  vacuumHose(p, [
    [x, 2.89, -1.435],
    [x, 2.98, -1.42],
    [x, 3.0, -1.2],
    [x, 2.98, -1.06],
    [x, 2.89, -1.035],
  ]);
}

/** Duct with rounded corners, from the plenum to one port. */
function duct(z: number): BufferGeometry {
  const path = [...runnerPath(z)];
  const across = 0.21;
  const rings = path.map(([px, py]) => ({ px, py }));
  // Lay the duct as a flat bar whose thickness follows the bend
  const outline = [
    ...rings.map(({ px, py }, i) => [px - i * 0.028, py + 0.135] as const),
    ...rings.map(({ px, py }, i) => [px + i * 0.022, py - 0.135] as const).reverse(),
  ];
  return Kit.at(Kit.ext(Kit.poly(outline.toReversed()), across, { bevel: 0.045, round: 3, crease: 0.9 }), 0, 0, z);
}

/** One shaft turns the flaps of all four cylinders together. */
function flaps(p: Part): void {
  const { x, y } = SHAFT;
  p.add('steel', Kit.at(Kit.cyl(0.022, 3.0, 'z', 14), x, y, 0.12));
  for (const z of dims.bores) {
    const at = z - PORT_Z;
    p.add('plastic', Kit.at(Kit.cyl(0.055, 0.12, 'z', 20), x, y, at));
    p.add('zinc', Kit.at(Kit.box(0.03, 0.1, 0.02, 0.004), x, y + 0.03, at + 0.09));
    // Flap and its pin inside the duct
    p.mesh('satin', [Kit.at(Kit.cyl(0.012, 0.26, 'y', 8), x, PORT_Y + 0.05, at), Kit.at(Kit.box(0.16, 0.2, 0.012, 0.003), x, PORT_Y, at, 0, 0.5)], p.addHidden()); // prettier-ignore
  }
  // Capsule: vacuum pulls its rod, and a spring pushes it back
  const { x: cx, y: cy, z: cz } = SWIRL_CAN;
  p.add('black', Kit.at(Kit.lathe([[0, -0.08], [0.1, -0.08], [0.125, -0.05], [0.125, -0.01], [0.14, 0], [0.125, 0.01], [0.11, 0.06], [0.03, 0.08], [0.025, 0.14], [0, 0.14]], 30, 'z'), cx, cy, cz)); // prettier-ignore
  p.add('steel', Kit.tube([[cx, cy, cz - 0.08], [cx - 0.02, cy - 0.03, cz - 0.16], [x + 0.03, y + 0.09, cz - 0.24]], 0.014, 12, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.box(0.04, 0.12, 0.02, 0.004), x + 0.01, y + 0.045, cz - 0.24), Kit.at(Kit.box(0.03, 0.2, 0.18, 0.006), cx + 0.03, cy - 0.15, cz - 0.02)); // prettier-ignore
}
