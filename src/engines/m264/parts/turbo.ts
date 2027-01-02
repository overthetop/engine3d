import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M264Moving } from '../moving';
import { SCROLL, TURBO, boltAt, box } from '../shapes';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** End of the outlet of the compressor, which points down and forward, and its direction. */
export const OUTLET: Vec3 = [X - 0.78, 0.22, COLD + 0.62];
export const OUTWARD: Vec3 = [-0.24, -0.8, 0.55];
/** The bearing housing between the wheels. */
const CORE = 1.86;
/** Middle of the motor that moves the wastegate. It lies on top of the compressor. */
export const WASTEGATE: Vec3 = [X - 0.1, Y + 1.0, COLD + 0.42];
/** Valve that lets the boost circle back when the throttle shuts. */
export const BYPASS: Vec3 = [X + 0.5, Y + 0.3, COLD + 0.3];

const put = (p: Part, finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore

/** Housing of the turbine with two scrolls side by side, and the bearing housing that is cooled by water. */
export function turbohousing(p: Part): void {
  for (const dz of [SCROLL.front, SCROLL.rear]) {
    put(p, 'heat', HOT + dz * 0.9, Kit.volute(0.3, 0.06, 0.12, 0.34, 36, 12).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2)); // prettier-ignore
  }
  put(p, 'heat', HOT, Kit.at(Kit.lathe(TURBINE, 48, 'z'), 0, 0, 0, 0, Math.PI));
  // Flange below the manifold, with a wall between the two ways
  const flange = Kit.rect(0.48, 0.62, 0.08);
  for (const dz of [SCROLL.front, SCROLL.rear]) flange.holes.push(Kit.rectPath(0.22, 0.15, 0.06, 0, -dz * 1.1));
  p.add(
    'heat',
    Kit.at(Kit.plan(flange, SCROLL.y - 0.12, SCROLL.y - 0.05, { bevel: 0.008, curve: 5 }), SCROLL.x, 0, HOT),
  );
  for (const dx of [-0.19, 0.19]) for (const dz of [-0.26, 0.26]) p.add('copper', Kit.at(Kit.hex(0.04, 0.06), SCROLL.x + dx, SCROLL.y - 0.155, HOT + dz)); // prettier-ignore
  // Bearing housing, and the clamp that holds it
  put(p, 'heat', CORE, Kit.lathe(BEARING, 44, 'z'));
  for (const dy of [-0.2, 0.2]) put(p, 'heat', CORE, Kit.at(box(0.24, 0.16, 0.24, 0.03), 0, dy, 0));
  put(p, 'zinc', HOT + 0.27, Kit.ring(0.34, 0.385, 0.06, 'z', 38));
  put(p, 'zinc', HOT + 0.27, Kit.at(Kit.cyl(0.03, 0.2, 'x', 8), 0, -0.4, 0));
  // Flap of the wastegate with its lever
  p.add('heat', Kit.at(Kit.cyl(0.05, 0.16, 'z', 8), X - 0.3, Y + 0.34, HOT + 0.3), Kit.at(box(0.07, 0.26, 0.035, 0.008), X - 0.28, Y + 0.45, HOT + 0.39)); // prettier-ignore
  p.anchors.push([X - 0.3, Y, HOT - 0.1]);
}

/** Large compressor housing of cast aluminum. Its outlet leaves downward and ends in a quick coupling with a seal. */
export function compressorhousing(p: Part): void {
  put(p, 'alu', COLD, Kit.volute(0.36, 0.06, 0.2, 0.3, 44, 14).rotateY(-Math.PI / 2).rotateZ(Math.PI / 2)); // prettier-ignore
  put(p, 'alu', COLD, Kit.lathe(COMPRESSOR, 52, 'z'));
  put(p, 'satin', COLD - 0.2, Kit.ring(0.24, 0.44, 0.04, 'z', 38));
  for (const [dx, dy] of Kit.circle(8, 0.4, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.028, 0.035, 'z'), X + dx, Y + dy, COLD - 0.235)); // prettier-ignore
  const start = X - 0.36 - 0.2 * 0.85;
  p.add('alu', Kit.tube([[start, Y - 0.28, COLD], [start, Y - 0.5, COLD], [start - 0.03, Y - 0.86, COLD + 0.12], [start - 0.12, Y - 1.2, COLD + 0.35], OUTLET], 0.2, 22, 20)); // prettier-ignore
  const end = (g: BufferGeometry, along: number) => Kit.aim(g, OUTLET.map((v, i) => v + OUTWARD[i] * along) as unknown as Vec3, OUTWARD); // prettier-ignore
  p.add('alu', end(Kit.ring(0.19, 0.245, 0.14, 'y', 24), -0.02), end(Kit.ring(0.19, 0.265, 0.03, 'y', 24), 0.05));
  p.add('anod', end(Kit.torus(0.235, 0.018, 'y', 24, 6), 0.075));
  // Plate for the motor of the wastegate
  const plate = Kit.poly([[-0.3, 0.3], [0.26, 0.3], [0.3, 0.86], [0.16, 1.2], [-0.34, 1.2], [-0.42, 0.8]]); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(plate, 0.07, { bevel: 0.016, curve: 3 }), X, Y, COLD + 0.06));
  for (const dx of [-0.2, 0.12]) p.add('alu', Kit.at(box(0.04, 0.6, 0.1, 0.012), X + dx, Y + 0.64, COLD));
  // Seat of the bypass valve
  const [x, y, z] = BYPASS;
  p.add('alu', Kit.at(Kit.cyl(0.16, 0.2, 'x', 24), x - 0.1, y, z - 0.04), Kit.at(box(0.26, 0.26, 0.22, 0.03), x - 0.24, y - 0.04, z - 0.06)); // prettier-ignore
  p.label('TWIN SCROLL', 0.34, 0.07, [X - 0.02, Y - 0.32, COLD + 0.172, 0, 0, 0], { color: '#2b3036', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([X - 0.3, Y, COLD + 0.3]);
}

/** Shaft with both wheels. */
export function rotor(p: Part, moving: M264Moving): void {
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'bronze', HOT, 0.22, -1);
  wheel(p, spin, 'polish', COLD, 0.25, 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.035, COLD - HOT, 'z', 8), 0, 0, (COLD + HOT) / 2)], spin);
  p.mesh('copper', [Kit.at(Kit.hex(0.04, 0.05, 'z'), 0, 0, COLD + 0.18)], spin);
  p.anchors.push([X, Y, COLD], [X, Y, HOT]);
}

const TURBINE: Vec2[] = [[0.06, -0.24], [0.32, -0.23], [0.37, -0.1], [0.38, 0], [0.36, 0.12], [0.31, 0.2], [0.3, 0.5], [0.31, 0.72], [0.4, 0.75], [0.41, 0.8], [0.26, 0.8], [0.25, 0.22], [0.235, 0.06], [0.06, -0.16], [0.06, -0.24]]; // prettier-ignore
const BEARING: Vec2[] = [[0.05, -0.45], [0.33, -0.45], [0.33, -0.39], [0.2, -0.35], [0.17, -0.16], [0.2, -0.12], [0.2, 0.14], [0.17, 0.2], [0.24, 0.3], [0.38, 0.36], [0.38, 0.42], [0.05, 0.42]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.06, -0.19], [0.36, -0.19], [0.46, -0.12], [0.47, 0.08], [0.41, 0.17], [0.32, 0.22], [0.3, 0.32], [0.3, 0.44], [0.31, 0.46], [0.31, 0.82], [0.325, 0.83], [0.325, 0.88], [0.285, 0.88], [0.25, 0.4], [0.255, 0.14], [0.27, 0.04], [0.06, -0.12], [0.06, -0.19]]; // prettier-ignore

/** Electromagnet with a flat valve on the housing of the compressor. */
export function bypassvalve(p: Part): void {
  const [x, y, z] = [BYPASS[0], BYPASS[1], BYPASS[2] - 0.04];
  p.add('rubber', Kit.at(Kit.torus(0.13, 0.012, 'x', 18, 6), x - 0.015, y, z));
  p.add('black', Kit.at(Kit.lathe([[0, 0], [0.155, 0], [0.155, 0.03], [0.12, 0.05], [0.115, 0.16], [0.1, 0.18], [0, 0.18]], 20, 'x'), x - 0.01, y, z)); // prettier-ignore
  for (const [dy, dz] of Kit.circle(3, 0.145, 0.6)) p.add('zinc', Kit.at(Kit.hex(0.022, 0.03, 'x'), x + 0.03, y + dy, z + dz)); // prettier-ignore
  p.anchors.push([x + 0.1, y, z]);
}

/** Electric motor with gears under a black lid. Its rod opens a flap that leads exhaust past the turbine wheel. */
export function wastegate(p: Part): void {
  const [x, y, z] = WASTEGATE;
  const at = (g: BufferGeometry, dz: number, dx = 0, dy = 0) => Kit.at(g, x + dx, y + dy, z + dz);
  p.add('diecast', at(Kit.ext(Kit.rect(0.62, 0.5, 0.16), 0.1, { bevel: 0.014 }), -0.27), at(Kit.cyl(0.25, 0.14, 'z', 32), -0.18)); // prettier-ignore
  p.add('black', at(Kit.lathe([[0, -0.1], [0.27, -0.1], [0.28, -0.08], [0.28, 0.12], [0.2, 0.2], [0.11, 0.24], [0.1, 0.46], [0.07, 0.48], [0, 0.48]], 28, 'z'), -0.04)); // prettier-ignore
  p.add('black', at(box(0.2, 0.26, 0.2, 0.02), 0, 0, 0.33));
  for (const [dx, dy] of [[-0.25, 0.18], [0.25, 0.18], [0.25, -0.18], [-0.25, -0.18]]) p.add('zinc', Kit.at(Kit.hex(0.036, 0.05, 'z'), x + dx, y + dy, z - 0.2)); // prettier-ignore
  // Lever and rod to the flap
  p.add('steel', at(Kit.cyl(0.05, 0.1, 'z', 8), -0.36, -0.06, -0.06), at(box(0.06, 0.22, 0.025, 0.006), -0.42, -0.1, -0.13)); // prettier-ignore
  p.add('steel', Kit.tube([[x - 0.14, y - 0.22, z - 0.44], [x - 0.16, y - 0.25, z - 0.6], [X - 0.28, Y + 0.64, HOT + 0.9], [X - 0.28, Y + 0.58, HOT + 0.44]], 0.024, 19, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.1, 'z'), X - 0.28, Y + 0.6, HOT + 0.62));
  p.anchors.push([x, y, z + 0.2]);
}

/** Thin steel pipe with fresh oil for the bearings, from the block over the top. */
export function oilfeed(p: Part): void {
  const z = CORE;
  p.add('zinc', Kit.at(Kit.hex(0.055, 0.09), X, Y + 0.32, z));
  p.add('satin', Kit.tube([[X, Y + 0.34, z], [X, Y + 0.46, z], [X + 0.14, Y + 0.56, z + 0.04], [X + 0.4, Y + 0.48, z + 0.1], [X + 0.72, Y + 0.16, z + 0.1], [X + 1.0, Y - 0.2, z + 0.04], [X + 1.5, Y - 0.24, z - 0.06]], 0.028, 40, 8)); // prettier-ignore
  // Sleeve of braided wire where the pipe may bend
  p.add('steel', Kit.tube([[X + 0.4, Y + 0.48, z + 0.1], [X + 0.72, Y + 0.16, z + 0.1], [X + 1.0, Y - 0.2, z + 0.04]], 0.044, 18, 8)); // prettier-ignore
  p.add('forged', Kit.at(box(0.03, 0.16, 0.22, 0.008), X + 1.56, Y - 0.24, z - 0.08));
  p.add('zinc', boltAt(0.03, 0.04, X + 1.54, Y - 0.24, z - 0.15, 0, 0, Math.PI / 2));
  p.anchors.push([X + 0.72, Y + 0.16, z + 0.1]);
}

/** Wide pipe through which the oil runs down into the crankcase. It only has its own weight to push it. */
export function oilreturn(p: Part): void {
  const z = CORE;
  p.add('satin', Kit.tube([[X, Y - 0.26, z], [X, Y - 0.5, z], [X + 0.1, Y - 0.78, z], [X + 0.5, Y - 0.98, z], [X + 1.0, Y - 1.1, z], [X + 1.38, Y - 1.16, z]], 0.064, 32, 12)); // prettier-ignore
  p.add('forged', Kit.at(box(0.28, 0.035, 0.16, 0.01), X, Y - 0.295, z), Kit.at(box(0.035, 0.28, 0.16, 0.01), X + 1.37, Y - 1.16, z)); // prettier-ignore
  for (const s of [-0.1, 0.1]) p.add('zinc', boltAt(0.028, 0.035, X + s, Y - 0.31, z, Math.PI), boltAt(0.028, 0.035, X + 1.35, Y - 1.16 + s, z, 0, 0, Math.PI / 2)); // prettier-ignore
  for (let i = 0; i < 5; i++) p.add('satin', Kit.aim(Kit.torus(0.064, 0.014, 'y', 12, 6), [X + 0.62 + i * 0.06, Y - 1.015 - i * 0.014, z], [1, -0.24, 0])); // prettier-ignore
  p.anchors.push([X + 0.5, Y - 0.98, z]);
}

/** Two pipes that lead coolant through the bearing housing. One wears a sleeve of foil against the heat. */
export function turbocoolant(p: Part): void {
  const z = CORE;
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.06, 0.08, 'x'), X + s * 0.24, Y, z + s * 0.02));
  p.add('satin', Kit.tube([[X - 0.27, Y, z - 0.02], [X - 0.46, Y - 0.02, z - 0.02], [X - 0.54, Y - 0.2, z], [X - 0.48, Y - 0.6, z + 0.04], [X - 0.2, Y - 1.1, z + 0.12], [X + 0.1, Y - 1.5, z + 0.34], [X + 0.14, Y - 1.72, z + 0.6]], 0.04, 36, 8)); // prettier-ignore
  p.add('skin', Kit.conduit([[X - 0.54, Y - 0.24, z], [X - 0.48, Y - 0.6, z + 0.04], [X - 0.2, Y - 1.1, z + 0.12], [X + 0.08, Y - 1.46, z + 0.32]], 0.1, 0.07, 14)); // prettier-ignore
  p.add('satin', Kit.tube([[X + 0.27, Y, z + 0.02], [X + 0.46, Y + 0.02, z + 0.04], [X + 0.62, Y + 0.16, z + 0.2], [X + 0.8, Y + 0.28, z + 0.2], [X + 1.1, Y + 0.26, z + 0.02], [X + 1.56, Y + 0.18, z - 0.1]], 0.04, 32, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.07, 'x'), X + 1.52, Y + 0.18, z - 0.09));
  p.anchors.push([X - 0.48, Y - 0.6, z + 0.04]);
}

/** Forged arm from the bearing housing to the block. Without it the manifold would have to carry the turbocharger. */
export function turbobracket(p: Part): void {
  const z = CORE - 0.02;
  p.add('forged', Kit.bar([[X + 0.1, Y - 0.34, z + 0.2], [X + 0.3, Y - 0.56, z + 0.24], [X + 0.7, Y - 0.78, z + 0.1], [X + 1.1, Y - 0.84, z - 0.05], [X + 1.4, Y - 0.84, z - 0.09]], 0.2, 0.045, () => [0.3, 1, 0])); // prettier-ignore
  p.add('forged', Kit.at(box(0.045, 0.34, 0.26, 0.012), X + 1.41, Y - 0.84, z - 0.09), Kit.at(box(0.34, 0.045, 0.2, 0.012), X + 0.06, Y - 0.33, z + 0.2)); // prettier-ignore
  for (const s of [-0.11, 0.11]) p.add('zinc', boltAt(0.042, 0.055, X + 1.385, Y - 0.84 + s, z - 0.09, 0, 0, Math.PI / 2)); // prettier-ignore
  p.add('zinc', boltAt(0.042, 0.055, X + 0.1, Y - 0.355, z + 0.2, Math.PI));
  p.anchors.push([X + 0.8, Y - 0.79, z + 0.06]);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 22); // prettier-ignore
  const outline = Kit.poly([[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]); // prettier-ignore
  const blades = Kit.circle(12, 1).map(([c, s]) => Kit.ext(outline, 0.009, { bevel: 0 }).rotateX(0.4).rotateY(Math.atan2(s, c))); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}
