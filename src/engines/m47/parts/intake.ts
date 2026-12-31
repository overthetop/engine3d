import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { LoftRing } from '../../../modeling/kit';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { vacuumHose, vacuumValve } from '../vacuum';
import { HEAD_W, PLENUM, PORT_Y, PORT_Z, runnerPath, swirlPath } from '../shapes';

/** Shaft of the swirl flaps, and the vacuum capsule in front that turns it. */
const SHAFT = { x: 0.86, y: PORT_Y + 0.2 };
const SWIRL_CAN = { x: SHAFT.x + 0.13, y: SHAFT.y + 0.24, z: 1.66 };
/** Vacuum valve of the swirl flaps, on the outside of the plenum. */
export const SWIRL_VALVE: Vec3 = [1.5, 2.72, -0.86];

/** Manifold of black plastic with two ducts for each cylinder: one into the head, and one over it into the cover. */
export function intake(p: Part): void {
  const { x, y, from, to } = PLENUM;
  const section = (z: number, w: number, h: number): LoftRing => ({ y: z, w, d: h, r: Math.min(w, h) * 0.38 });
  const body = Kit.loft([section(from - 0.06, 0.2, 0.22), section(from, 0.32, 0.36), section(from + 0.1, 0.38, 0.42), section(to - 0.2, 0.42, 0.46), section(to, 0.42, 0.46)], { seg: 7 }); // prettier-ignore
  p.add('plastic', Kit.at(body, x, y, 0, Math.PI / 2));
  for (const z of [-0.91, 0, 0.91]) p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.43, 0.47, 0.17), 0.03, { bevel: 0.006 }), x, y, z)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ext(Kit.rect(0.5, 0.54, 0.12), 0.05, { bevel: 0.008 }), x, y, to));
  const flange = Kit.rect(3.62, 0.34, 0.08);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.22, 0.22, 0.06, PORT_Z - z, 0));
  p.add('plastic', Kit.at(Kit.ext(flange, 0.045, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), HEAD_W + 0.066, PORT_Y, 0)); // prettier-ignore
  const seal = Kit.rect(0.3, 0.3, 0.08);
  seal.holes.push(Kit.rectPath(0.24, 0.24, 0.06));
  for (const z of dims.bores) {
    p.add('plastic', duct(z - PORT_Z));
    p.add('rubber', Kit.at(Kit.ext(seal, 0.012, { bevel: 0, curve: 5 }).rotateY(Math.PI / 2), HEAD_W + 0.044, PORT_Y, z - PORT_Z)); // prettier-ignore
    // Upper duct with its flange on the cover
    p.add('plastic', Kit.tube(swirlPath(z + PORT_Z), 0.098, 18, 18));
    p.add('plastic', Kit.at(Kit.ring(0.09, 0.148, 0.05, 'x', 26), 0.85, 3.665, z + PORT_Z, 0, 0, -0.1));
    for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.028, 0.04, 0.88, 3.6, z + PORT_Z + s * 0.17, 0, 0, -Math.PI / 2), Kit.at(Kit.box(0.05, 0.09, 0.09, 0.01), 0.85, 3.6, z + PORT_Z + s * 0.17)); // prettier-ignore
  }
  for (const z of [1.76, 0.91, 0, -0.91, -1.76]) for (const dy of [-0.1, 0.1]) p.add('zinc', Kit.boltAt(0.034, 0.05, HEAD_W + 0.09, PORT_Y + dy, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  // Stays between plenum and flange
  for (const z of [0, -0.91]) p.add('plastic', Kit.at(Kit.box(0.42, 0.3, 0.03, 0.008), 0.99, PORT_Y + 0.12, z, 0, 0, 0.5)); // prettier-ignore
  p.anchors.push([x, y, 1.2], [x, y, -1.2]);
}

/** Lower duct with rounded corners, from the plenum to the head. */
function duct(z: number): BufferGeometry {
  const path = [...runnerPath(z)];
  const across = 0.26;
  const rings = path.map(([px, py]) => ({ px, py }));
  // Lay the duct as a flat bar whose thickness follows the bend
  const outline = [
    ...rings.map(({ px, py }, i) => [px - i * 0.028, py + 0.135] as const),
    ...rings.map(({ px, py }, i) => [px + i * 0.022, py - 0.135] as const).reverse(),
  ];
  return Kit.at(Kit.ext(Kit.poly(outline.toReversed()), across, { bevel: 0.045, round: 3, crease: 0.9 }), 0, 0, z);
}

/** One shaft turns the flaps in the lower ducts together. A vacuum capsule moves it, and an electric valve feeds that. */
export function swirlflaps(p: Part): void {
  const { x, y } = SHAFT;
  p.add('steel', Kit.at(Kit.cyl(0.022, 3.0, 'z', 14), x, y, 0.12));
  const flaps: BufferGeometry[] = [];
  for (const z of dims.bores) {
    const at = z - PORT_Z;
    p.add('nylon', Kit.at(Kit.cyl(0.055, 0.12, 'z', 20), x, y, at));
    p.add('zinc', Kit.at(Kit.box(0.03, 0.1, 0.02, 0.004), x, y + 0.03, at + 0.09));
    // Flap and its pin inside the duct
    flaps.push(Kit.at(Kit.cyl(0.012, 0.26, 'y', 8), x, PORT_Y + 0.05, at), Kit.at(Kit.box(0.16, 0.2, 0.012, 0.003), x, PORT_Y, at, 0, 0.5)); // prettier-ignore
  }
  p.mesh('satin', flaps, p.addHidden());
  // Capsule: vacuum pulls its rod, and a spring pushes it back
  const { x: cx, y: cy, z: cz } = SWIRL_CAN;
  p.add('black', Kit.at(Kit.lathe([[0, -0.08], [0.1, -0.08], [0.125, -0.05], [0.125, -0.01], [0.14, 0], [0.125, 0.01], [0.11, 0.06], [0.03, 0.08], [0.025, 0.14], [0, 0.14]], 30, 'z'), cx, cy, cz)); // prettier-ignore
  p.add('steel', Kit.tube([[cx, cy, cz - 0.08], [cx - 0.02, cy - 0.03, cz - 0.16], [x + 0.03, y + 0.09, cz - 0.24]], 0.014, 12, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.box(0.04, 0.12, 0.02, 0.004), x + 0.01, y + 0.045, cz - 0.24), Kit.at(Kit.box(0.03, 0.2, 0.18, 0.006), cx + 0.03, cy - 0.15, cz - 0.02)); // prettier-ignore
  p.add('satin', Kit.at(Kit.box(0.025, 0.3, 0.24, 0.008), 1.488, 2.76, SWIRL_VALVE[2]));
  vacuumValve(p, SWIRL_VALVE, 1);
  const [vx, vz] = [SWIRL_VALVE[0] + 0.1, SWIRL_VALVE[2]];
  vacuumHose(p, [[vx, 2.89, vz + 0.035], [vx, 3.0, vz + 0.07], [1.55, 3.06, vz + 0.2], [1.53, 3.06, 1.0], [1.53, 3.12, 1.3], [1.42, 3.27, 1.38], [1.2, 3.29, 1.4], [1.06, 3.22, 1.6], [cx + 0.02, cy, 1.76], [cx, cy, 1.79]]); // prettier-ignore
  vacuumHose(p, [[vx, 2.89, vz - 0.035], [vx, 3.0, vz - 0.07], [1.55, 3.06, vz - 0.3], [1.5, 3.04, -1.7], [1.3, 3.0, -1.95], [1.0, 3.1, -2.2]]); // prettier-ignore
  p.anchors.push([x, y, 0], [cx, cy, cz], SWIRL_VALVE);
}
