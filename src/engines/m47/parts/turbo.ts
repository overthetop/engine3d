import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M47Moving } from '../moving';
import { SCROLL, TURBO } from '../shapes';
import { vacuumHose, vacuumValve } from '../vacuum';
import { FLANGE_Y } from './exhaust';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Vacuum capsule that moves the vanes. */
const VANE_CAN: Vec3 = [X + 0.02, Y - 0.62, 0.62];
/** Valve that sends vacuum to the capsule, on the wall of the block, and the vessel that stores some for it. */
export const VANE_VALVE: Vec3 = [-0.63, 1.72, 1.46];
const TANK = { x: -1.12, y: 1.12, z: 1.36, r: 0.19, half: 0.36 } as const;
/** Upper end of the outlet of the compressor. */
export const OUTLET: Vec3 = [X - 0.28 - 0.15 * 0.85, Y + 0.4, COLD];

const put = (p: Part, finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore

const TURBINE: Vec2[] = [[0.06, -0.14], [0.31, -0.13], [0.35, 0], [0.33, 0.09], [0.27, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.22], [0.28, -0.22], [0.28, -0.17], [0.18, -0.13], [0.165, 0.02], [0.2, 0.08], [0.29, 0.14], [0.29, 0.18], [0.04, 0.18]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.3, -0.15], [0.36, -0.1], [0.37, 0.06], [0.33, 0.13], [0.24, 0.16], [0.22, 0.22], [0.22, 0.33], [0.24, 0.34], [0.24, 0.37], [0.2, 0.37], [0.19, 0.2], [0.215, 0.1], [0.23, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Cast snail around the turbine wheel, bolted below the manifold. */
export function turbohousing(p: Part): void {
  put(p, 'heat', HOT, Kit.volute(0.29, 0.06, 0.155, 0.4, 34, 11).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2)); // prettier-ignore
  put(p, 'heat', HOT, Kit.at(Kit.lathe(TURBINE, 48, 'z'), 0, 0, 0, 0, Math.PI));
  p.add('heat', Kit.at(Kit.box(0.52, 0.06, 0.46, 0.016), X + SCROLL, FLANGE_Y - 0.035, HOT));
  p.add('satin', Kit.at(Kit.box(0.5, 0.006, 0.44, 0), X + SCROLL, FLANGE_Y - 0.002, HOT));
  put(p, 'zinc', 0.13, Kit.ring(0.28, 0.325, 0.05, 'z', 44));
  p.anchors.push([X - 0.3, Y, HOT], [X, Y, HOT - 0.25]);
}

/** Aluminum snail around the compressor wheel. Fresh air enters from the front and leaves at the top. */
export function compressorhousing(p: Part): void {
  put(p, 'alu', COLD, Kit.volute(0.28, 0.05, 0.15, 0.4, 34, 11).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2).rotateX(Math.PI)); // prettier-ignore
  put(p, 'alu', COLD, Kit.lathe(COMPRESSOR, 48, 'z'));
  put(p, 'satin', COLD - 0.17, Kit.ring(0.2, 0.35, 0.035, 'z', 44));
  for (const [dx, dy] of Kit.circle(8, 0.32, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, COLD - 0.2)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ring(0.12, 0.2, 0.06, 'y', 32), OUTLET[0], OUTLET[1] - 0.03, COLD));
  p.anchors.push([X - 0.3, Y, COLD], [X, Y, COLD + 0.3]);
}

/** Shaft with both wheels, in the bearing housing that holds it between the two snails. */
export function rotor(p: Part, moving: M47Moving): void {
  put(p, 'forged', 0.34, Kit.lathe(BEARING, 40, 'z'));
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'nickel', HOT, 0.19, -1);
  wheel(p, spin, 'polish', COLD, 0.21, 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.92, 'z', 14), 0, 0, (HOT + COLD) / 2)], spin);
  p.anchors.push([X, Y, 0.34]);
}

/** Eleven vanes in a ring around the turbine wheel, the lever that turns them together, and its vacuum capsule. */
export function vanes(p: Part): void {
  const inside = p.addHidden();
  p.mesh('nickel', Kit.circle(11, 0.255).map(([dx, dy]) => Kit.at(Kit.box(0.1, 0.018, 0.08, 0.005), X + dx, Y + dy, HOT - 0.02, 0, 0, Math.atan2(dy, dx) + 1.15)), inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.21, 0.31, 0.02, 'z', 44, 0), X, Y, HOT + 0.04)], inside);
  const [x, y, z] = VANE_CAN;
  // Capsule: a diaphragm between two pressed shells
  p.add('zinc', Kit.at(Kit.lathe([[0, -0.13], [0.12, -0.13], [0.15, -0.1], [0.155, -0.02], [0.18, -0.01], [0.18, 0.015], [0.155, 0.02], [0.14, 0.08], [0.05, 0.1], [0, 0.1]], 38, 'z'), x, y, z)); // prettier-ignore
  p.add('brass', Kit.at(Kit.cyl(0.02, 0.1, 'z', 10), x - 0.05, y, z + 0.14));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.44, 'z', 12), x, y, z - 0.33), Kit.at(Kit.cyl(0.035, 0.06, 'x', 14), x, y, z - 0.54)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.03, 0.4, 0.07, 0.01), x + 0.04, y + 0.18, z - 0.54), Kit.at(Kit.cyl(0.045, 0.14, 'x', 16), x + 0.04, y + 0.36, z - 0.54)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.24, 0.34, 0.03, 0.01), x, y + 0.13, z - 0.145));
  p.anchors.push([x, y, z], [X, Y, HOT]);
}

/** Oil for the bearings: pressed in through a thin line from above, and back into the block through a wide pipe. */
export function turbolines(p: Part): void {
  const z = 0.36;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.23, z), Kit.at(Kit.hex(0.045, 0.06, 'x'), X + 0.88, Y - 0.44, z + 0.06)); // prettier-ignore
  p.add('copper', Kit.at(Kit.ring(0.03, 0.05, 0.012, 'y', 18, 0), X, Y + 0.2, z));
  p.add('satin', Kit.tube([[X, Y + 0.26, z], [X, Y + 0.31, z], [X + 0.12, Y + 0.38, z + 0.02], [X + 0.36, Y + 0.34, z + 0.06], [X + 0.56, Y + 0.1, z + 0.08], [X + 0.68, Y - 0.3, z + 0.06], [X + 0.87, Y - 0.44, z + 0.06]], 0.024, 40, 8)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.24, 0.03, 0.14, 0.01), X, Y - 0.2, z));
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.03), X + s * 0.09, Y - 0.23, z));
  p.add('satin', Kit.tube([[X, Y - 0.2, z], [X + 0.02, Y - 0.38, z], [X + 0.18, Y - 0.62, z - 0.04], [X + 0.3, Y - 0.84, z - 0.06]], 0.055, 22, 12)); // prettier-ignore
  p.add('rubber', Kit.tube([[X + 0.28, Y - 0.8, z - 0.055], [X + 0.32, Y - 0.98, z - 0.07], [X + 0.4, Y - 1.2, z - 0.08], [-0.93, 0.66, z - 0.08]], 0.068, 16, 13)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.069, 0.08, 0.035, 'y', 20, 0), X + 0.31, Y - 0.9, z - 0.065));
  p.anchors.push([X + 0.4, Y + 0.3, z], [X + 0.3, Y - 0.9, z]);
}

/** Electric valve that doses the vacuum for the vanes, and a ribbed vessel that keeps some in store. */
export function boostcontrol(p: Part): void {
  const [vx, vy, vz] = VANE_VALVE;
  vacuumValve(p, VANE_VALVE, -1);
  p.add('satin', Kit.at(Kit.box(0.06, 0.2, 0.2, 0.01), vx + 0.03, vy - 0.03, vz));
  const { x, y, z, r, half } = TANK;
  p.add('plastic', Kit.at(Kit.lathe([[0, -half], [r - 0.06, -half], [r, 0.07 - half], [r, half - 0.07], [r - 0.06, half], [0, half]], 34, 'z'), x, y, z)); // prettier-ignore
  for (let i = 0; i < 6; i++) p.add('plastic', Kit.at(Kit.ring(r - 0.01, r + 0.018, 0.018, 'z', 34, 0), x, y, z - 0.25 + i * 0.1)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.02, 0.08, 'z', 10), x, y, z + half + 0.03));
  // Bracket from the block to the vessel
  for (const dz of [-0.18, 0.18]) p.add('satin', Kit.bar([[-0.655, 1.25, z + dz], [-0.8, 1.26, z + dz], [x + 0.16, y + 0.12, z + dz]], 0.07, 0.016, () => [0, 1, 0]), Kit.at(Kit.hex(0.032, 0.04, 'x'), -0.68, 1.2, z + dz)); // prettier-ignore
  const [cx, cy, cz] = VANE_CAN;
  vacuumHose(p, [[vx - 0.1, vy + 0.17, vz - 0.035], [vx - 0.12, vy + 0.24, vz - 0.12], [vx - 0.3, vy + 0.1, vz - 0.3], [cx + 0.14, cy + 0.12, cz + 0.36], [cx - 0.02, cy + 0.02, cz + 0.3], [cx - 0.05, cy, cz + 0.17]]); // prettier-ignore
  vacuumHose(p, [[vx - 0.1, vy + 0.17, vz + 0.035], [vx - 0.16, vy + 0.22, vz + 0.12], [vx - 0.42, vy, vz + 0.36], [x - 0.04, y + 0.1, z + half + 0.16], [x, y, z + half + 0.06]]); // prettier-ignore
  p.anchors.push([x, y, z], VANE_VALVE);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 28); // prettier-ignore
  const blade: Vec2[] = [[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]; // prettier-ignore
  const blades = Array.from({ length: 12 }, (_, i) => Kit.ext(Kit.poly(blade), 0.009, { bevel: 0 }).rotateX(0.4).rotateY((i / 12) * Math.PI * 2)); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}
