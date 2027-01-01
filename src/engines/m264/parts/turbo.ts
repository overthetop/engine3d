import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M264Moving } from '../moving';
import { SCROLL, TURBO } from '../shapes';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Middle of the compressor's outlet, which points down. */
export const OUTLET = X - 0.29 - 0.16 * 0.85;
/** The bearing housing between the wheels. */
const CORE = 1.42;
/** Middle of the motor that moves the wastegate. */
export const WASTEGATE: Vec3 = [X + 0.02, Y + 0.72, COLD - 0.12];
/** Valve that lets the boost circle back when the throttle shuts. */
export const BYPASS: Vec3 = [X + 0.42, Y + 0.02, COLD + 0.16];

const put = (p: Part, finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore

/** Housing of the turbine with two scrolls side by side, and the bearing housing that is cooled by water. */
export function turbohousing(p: Part): void {
  for (const dz of [SCROLL.front, SCROLL.rear]) {
    put(p, 'heat', HOT + dz * 0.9, Kit.volute(0.27, 0.05, 0.105, 0.34, 44, 14).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2)); // prettier-ignore
  }
  put(p, 'heat', HOT, Kit.at(Kit.lathe(TURBINE, 48, 'z'), 0, 0, 0, 0, Math.PI));
  // Flange below the manifold, with a wall between the two ways
  const flange = Kit.rect(0.44, 0.56, 0.08);
  for (const dz of [SCROLL.front, SCROLL.rear]) flange.holes.push(Kit.rectPath(0.2, 0.13, 0.06, 0, -dz * 1.15));
  p.add(
    'heat',
    Kit.at(Kit.plan(flange, SCROLL.y - 0.12, SCROLL.y - 0.06, { bevel: 0.008, curve: 5 }), SCROLL.x, 0, HOT),
  );
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.23, 0.23]) p.add('copper', Kit.at(Kit.hex(0.036, 0.05), SCROLL.x + dx, SCROLL.y - 0.145, HOT + dz)); // prettier-ignore
  // Bearing housing, and the clamp that holds it
  put(p, 'forged', CORE, Kit.lathe(BEARING, 40, 'z'));
  put(p, 'zinc', HOT + 0.19, Kit.ring(0.27, 0.315, 0.05, 'z', 34));
  // Flap of the wastegate with its lever, in the outlet
  p.add('heat', Kit.at(Kit.cyl(0.04, 0.16, 'x', 14), X - 0.3, Y + 0.14, HOT - 0.2), Kit.at(Kit.box(0.03, 0.22, 0.06, 0.008), X - 0.385, Y + 0.22, HOT - 0.2)); // prettier-ignore
  p.anchors.push([X, Y, HOT - 0.3]);
}

/** Compressor housing of aluminum, with a noise damper on its outlet. */
export function compressorhousing(p: Part): void {
  put(p, 'alu', COLD, Kit.volute(0.29, 0.05, 0.16, 0.42, 48, 16).rotateY(-Math.PI / 2).rotateZ(Math.PI / 2)); // prettier-ignore
  put(p, 'alu', COLD, Kit.lathe(COMPRESSOR, 48, 'z'));
  put(p, 'satin', COLD - 0.17, Kit.ring(0.2, 0.36, 0.035, 'z', 34));
  for (const [dx, dy] of Kit.circle(8, 0.33, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, COLD - 0.2)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ring(0.15, 0.2, 0.05, 'y', 24), OUTLET, Y - 0.42, COLD));
  p.add('black', Kit.at(Kit.lathe([[0.14, -0.3], [0.17, -0.3], [0.17, -0.24], [0.22, -0.23], [0.235, -0.2], [0.235, -0.06], [0.22, -0.03], [0.14, -0.02]], 32), OUTLET, Y - 0.42, COLD)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.2, 0.215, 0.04, 'y', 26, 0), OUTLET, Y - 0.425, COLD));
  // Seat of the bypass valve
  const [x, y, z] = BYPASS;
  p.add('alu', Kit.at(Kit.cyl(0.15, 0.16, 'x', 22), x - 0.1, y, z - 0.04), Kit.at(Kit.box(0.2, 0.24, 0.2, 0.03), x - 0.2, y, z - 0.06)); // prettier-ignore
  p.label('TWIN SCROLL', 0.34, 0.07, [X - 0.02, Y - 0.24, COLD + 0.142, 0, 0, 0], { color: '#2b3036', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([X, Y, COLD + 0.3]);
}

/** Shaft with both wheels. */
export function rotor(p: Part, moving: M264Moving): void {
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'bronze', HOT, 0.2, -1);
  wheel(p, spin, 'polish', COLD, 0.2, 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, COLD - HOT, 'z', 12), 0, 0, (COLD + HOT) / 2)], spin);
  p.anchors.push([X, Y, COLD], [X, Y, HOT]);
}

const TURBINE: Vec2[] = [[0.06, -0.14], [0.3, -0.13], [0.34, 0], [0.32, 0.09], [0.26, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.22], [0.27, -0.22], [0.27, -0.17], [0.18, -0.13], [0.165, 0.02], [0.2, 0.08], [0.3, 0.16], [0.3, 0.22], [0.04, 0.22]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.3, -0.15], [0.37, -0.1], [0.38, 0.06], [0.33, 0.13], [0.24, 0.16], [0.22, 0.22], [0.22, 0.33], [0.24, 0.34], [0.24, 0.37], [0.2, 0.37], [0.19, 0.2], [0.205, 0.1], [0.22, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Electromagnet with a flat valve on the housing of the compressor. */
export function bypassvalve(p: Part): void {
  const [x, y, z] = [BYPASS[0], BYPASS[1], BYPASS[2] - 0.04];
  p.add('rubber', Kit.at(Kit.torus(0.13, 0.012, 'x', 22, 6), x - 0.015, y, z));
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.155, 0], [0.155, 0.03], [0.12, 0.05], [0.115, 0.16], [0.1, 0.18], [0, 0.18]], 20, 'x'), x - 0.01, y, z)); // prettier-ignore
  for (const [dy, dz] of Kit.circle(3, 0.145, 0.6)) p.add('zinc', Kit.at(Kit.hex(0.022, 0.03, 'x'), x + 0.03, y + dy, z + dz)); // prettier-ignore
  p.anchors.push([x + 0.1, y, z]);
}

/** Electric motor with gears. Its rod opens a flap that leads exhaust past the turbine wheel. */
export function wastegate(p: Part): void {
  const [x, y, z] = WASTEGATE;
  p.add('diecast', Kit.at(Kit.box(0.44, 0.2, 0.32, 0.03), x, y - 0.03, z), Kit.at(Kit.cyl(0.115, 0.34, 'x', 20), x, y + 0.02, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.44, 0.07, 0.32, 0.02), x, y + 0.12, z));
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.11, 0.11]) p.add('zinc', Kit.boltAt(0.022, 0.03, x + dx, y + 0.15, z + dz)); // prettier-ignore
  // Bracket to the compressor housing
  p.add('forged', Kit.at(Kit.box(0.3, 0.32, 0.045, 0.012), x, y - 0.24, z + 0.1));
  p.add('steel', Kit.at(Kit.cyl(0.05, 0.06, 'x', 14), x - 0.25, y, z), Kit.at(Kit.box(0.025, 0.2, 0.06, 0.006), x - 0.28, y - 0.07, z)); // prettier-ignore
  p.add('steel', Kit.tube([[x - 0.3, y - 0.14, z], [x - 0.36, y - 0.18, z - 0.2], [X - 0.52, Y + 0.44, HOT + 0.3], [X - 0.52, Y + 0.34, HOT - 0.08], [X - 0.41, Y + 0.3, HOT - 0.2]], 0.02, 26, 10)); // prettier-ignore
  p.anchors.push([x, y, z]);
}

/** Thin steel pipe with fresh oil for the bearings, from the block over the top. */
export function oilfeed(p: Part): void {
  const z = CORE;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.2, z));
  p.add('satin', Kit.tube([[X, Y + 0.22, z], [X, Y + 0.33, z], [X + 0.12, Y + 0.42, z + 0.02], [X + 0.34, Y + 0.38, z + 0.05], [X + 0.56, Y + 0.1, z + 0.06], [X + 0.68, Y - 0.1, z + 0.02], [X + 0.98, Y - 0.14, z - 0.04]], 0.024, 50, 10)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.03, 0.14, 0.2, 0.008), X + 1.03, Y - 0.14, z - 0.06));
  p.add('zinc', Kit.boltAt(0.026, 0.035, X + 1.015, Y - 0.14, z - 0.12, 0, 0, Math.PI / 2));
  p.anchors.push([X + 0.56, Y + 0.1, z + 0.06]);
}

/** Wide pipe through which the oil runs down into the oil pan. It only has its own weight to push it. */
export function oilreturn(p: Part): void {
  const z = CORE;
  p.add('satin', Kit.tube([[X, Y - 0.17, z], [X, Y - 0.42, z], [X + 0.04, Y - 0.85, z + 0.02], [X + 0.2, Y - 1.35, z + 0.04], [X + 0.5, Y - 1.85, z + 0.04], [X + 0.72, Y - 2.16, z + 0.02], [X + 0.86, Y - 2.3, z]], 0.058, 44, 14)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.22, 0.03, 0.14, 0.01), X, Y - 0.19, z), Kit.aim(Kit.box(0.22, 0.03, 0.16, 0.01), [X + 0.85, Y - 2.29, z], [0.75, -0.65, 0])); // prettier-ignore
  for (const s of [-0.08, 0.08]) p.add('zinc', Kit.boltAt(0.024, 0.03, X + s, Y - 0.205, z, Math.PI));
  for (const y of [-0.62, -0.68, -0.74]) p.add('satin', Kit.at(Kit.torus(0.058, 0.012, 'y', 16, 6), X + 0.018, Y + y, z + 0.01)); // prettier-ignore
  p.anchors.push([X + 0.04, Y - 0.85, z]);
}

/** Two pipes that lead coolant through the bearing housing. */
export function turbocoolant(p: Part): void {
  const z = CORE - 0.02;
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.05, 0.07, 'x'), X + s * 0.2, Y + 0.04, z));
  p.add('satin', Kit.tube([[X - 0.23, Y + 0.04, z], [X - 0.38, Y + 0.02, z], [X - 0.42, Y - 0.12, z - 0.02], [X - 0.3, Y - 0.56, z - 0.06], [X + 0.1, Y - 0.84, z - 0.16], [X + 0.6, Y - 0.86, z - 0.3], [X + 0.9, Y - 0.84, z - 0.34]], 0.036, 50, 10)); // prettier-ignore
  p.add('satin', Kit.tube([[X + 0.23, Y + 0.04, z], [X + 0.38, Y + 0.02, z], [X + 0.46, Y - 0.12, z], [X + 0.56, Y - 0.36, z - 0.06], [X + 0.76, Y - 0.44, z - 0.12], [X + 1.02, Y - 0.44, z - 0.14]], 0.036, 40, 10)); // prettier-ignore
  for (const [dx, dy, dz] of [[0.88, -0.84, -0.34], [0.99, -0.44, -0.14]]) p.add('zinc', Kit.at(Kit.hex(0.055, 0.06, 'x'), X + dx, Y + dy, z + dz)); // prettier-ignore
  p.anchors.push([X - 0.3, Y - 0.56, z - 0.06]);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 22); // prettier-ignore
  const outline = Kit.poly([[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]); // prettier-ignore
  const blades = Kit.circle(12, 1).map(([c, s]) => Kit.ext(outline, 0.009, { bevel: 0 }).rotateX(0.4).rotateY(Math.atan2(s, c))); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}
