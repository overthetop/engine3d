import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { M47Moving } from '../moving';
import { SCROLL, TURBO } from '../shapes';
import { vacuumHose, vacuumValve } from '../vacuum';
import { BREATHER } from './cover';
import { FLANGE_Y } from './exhaust';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Vacuum capsule that moves the vanes. */
export const VANE_CAN: Vec3 = [X + 0.02, Y - 0.62, 0.62];
/** Meter in the pipe from the air filter. */
export const AIR_METER: Vec3 = [X + 0.02, Y + 1.42, COLD + 0.36];

/** Valve that sends vacuum to the capsule, on the wall of the block. */
export const VANE_VALVE: Vec3 = [-0.63, 1.72, 1.46];

/** Turbocharger under the manifold. Vanes around its turbine wheel turn to suit the flow of exhaust. */
export function turbo(p: Part, moving: M47Moving): void {
  const put = (finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore
  put('heat', HOT, Kit.volute(0.29, 0.06, 0.155, 0.4, 42, 14).rotateY(-Math.PI / 2).rotateZ(-Math.PI / 2)); // prettier-ignore
  put('heat', HOT, Kit.at(Kit.lathe(TURBINE, 48, 'z'), 0, 0, 0, 0, Math.PI));
  p.add('heat', Kit.at(Kit.box(0.52, 0.06, 0.46, 0.016), X + SCROLL, FLANGE_Y - 0.035, HOT));
  // Bearing housing with oil, and the clamps on both sides
  put('forged', 0.34, Kit.lathe(BEARING, 40, 'z'));
  put('zinc', 0.13, Kit.ring(0.28, 0.325, 0.05, 'z', 44));
  put('alu', COLD, Kit.volute(0.28, 0.05, 0.15, 0.4, 42, 14).rotateY(-Math.PI / 2).rotateZ(Math.PI / 2)); // prettier-ignore
  put('alu', COLD, Kit.lathe(COMPRESSOR, 48, 'z'));
  put('satin', COLD - 0.17, Kit.ring(0.2, 0.35, 0.035, 'z', 44));
  for (const [dx, dy] of Kit.circle(8, 0.32, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, COLD - 0.2)); // prettier-ignore
  vanes(p);
  inlet(p);
  outlet(p);
  downpipe(p);
  lines(p);
  p.label(['TURBO', 'VNT'], 0.26, 0.13, [X - 0.1, Y + 0.3, COLD + 0.105, -0.5, 0, 0.3], { color: '#2b3036', metalness: 0.4 }); // prettier-ignore
  const spin = (moving.turbo = p.addGroup(X, Y));
  wheel(p, spin, 'bronze', HOT, 0.19, -1);
  wheel(p, spin, 'polish', COLD, 0.21, 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.92, 'z', 14), 0, 0, (HOT + COLD) / 2)], spin);
  p.anchors.push([X, Y, COLD + 0.3], [X, Y, HOT - 0.3]);
}

const TURBINE: Vec2[] = [[0.06, -0.14], [0.31, -0.13], [0.35, 0], [0.33, 0.09], [0.27, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.22], [0.28, -0.22], [0.28, -0.17], [0.18, -0.13], [0.165, 0.02], [0.2, 0.08], [0.29, 0.14], [0.29, 0.18], [0.04, 0.18]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.3, -0.15], [0.36, -0.1], [0.37, 0.06], [0.33, 0.13], [0.24, 0.16], [0.22, 0.22], [0.22, 0.33], [0.24, 0.34], [0.24, 0.37], [0.2, 0.37], [0.19, 0.2], [0.215, 0.1], [0.23, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Eleven vanes in a ring around the turbine wheel, and the lever that turns them all together. */
function vanes(p: Part): void {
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
  const [vx, vy, vz] = VANE_VALVE;
  vacuumValve(p, VANE_VALVE, -1);
  p.add('satin', Kit.at(Kit.box(0.06, 0.2, 0.2, 0.01), vx + 0.03, vy - 0.03, vz));
  vacuumHose(p, [[vx - 0.1, vy + 0.17, vz - 0.035], [vx - 0.12, vy + 0.24, vz - 0.12], [vx - 0.3, vy + 0.16, vz - 0.22], [x + 0.1, y + 0.06, z + 0.4], [x - 0.04, y, z + 0.26], [x - 0.05, y, z + 0.17]]); // prettier-ignore
}

/** Pipe of plastic from the air filter. The meter for the air mass and the hose from the cover end in it. */
function inlet(p: Part): void {
  const z = COLD + 0.36;
  p.add('plastic', Kit.tube([[X, Y, z], [X, Y + 0.01, z + 0.13], [X, Y + 0.12, z + 0.27], [X, Y + 0.38, z + 0.2], [X + 0.01, Y + 0.7, z + 0.04], [X + 0.02, Y + 0.95, z], [X + 0.02, Y + 1.2, z]], 0.225, 30, 24)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.226, 0.24, 0.04, 'z', 36, 0), X, Y, z + 0.03));
  const [x, y] = AIR_METER;
  p.add('zinc', Kit.at(Kit.ring(0.226, 0.24, 0.04, 'y', 36, 0), x, y - 0.33, z));
  p.add('black', Kit.at(Kit.ring(0.2, 0.236, 0.46, 'y', 40), x, y, z));
  for (const dy of [-0.2, 0.2]) p.add('black', Kit.at(Kit.ring(0.23, 0.256, 0.04, 'y', 40), x, y + dy, z));
  p.add('black', Kit.at(Kit.box(0.12, 0.26, 0.17, 0.02), x - 0.26, y, z));
  p.add('satin', Kit.at(Kit.cyl(0.2, 0.008, 'y', 32, 0), x, y + 0.14, z));
  for (let i = -4; i <= 4; i++) p.add('dark', Kit.at(Kit.box(0.02, 0.004, Math.sqrt(0.19 ** 2 - (i * 0.042) ** 2) * 2, 0), x + i * 0.042, y + 0.146, z)); // prettier-ignore
  // Hose from the oil separator
  const [bx, by, bz] = BREATHER;
  p.add('rubber', Kit.tube([[bx, by, bz + 0.04], [bx - 0.02, by, bz + 0.2], [bx - 0.14, by - 0.02, bz + 0.5], [bx - 0.42, by - 0.18, bz + 0.9], [X + 0.4, Y + 1.32, 0.72], [X + 0.27, Y + 0.96, z - 0.06], [X + 0.14, Y + 0.94, z]], 0.075, 34, 12)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.076, 0.086, 0.035, 'z', 24, 0), bx - 0.002, by, bz + 0.09));
}

/** Hose for the hot compressed air, on its way to the cooler. */
function outlet(p: Part): void {
  const x = X - 0.28 - 0.15 * 0.85;
  p.add('alu', Kit.at(Kit.ring(0.13, 0.18, 0.05, 'y', 32), x, Y - 0.4, COLD));
  p.add('rubber', Kit.tube([[x, Y - 0.42, COLD], [x, Y - 0.62, COLD], [x + 0.01, Y - 0.86, COLD + 0.06], [x + 0.03, Y - 1.1, COLD + 0.24], [x + 0.05, Y - 1.24, COLD + 0.5]], 0.185, 18, 24)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.186, 0.198, 0.045, 'y', 32, 0), x, Y - 0.49, COLD));
  p.add('dark', Kit.aim(Kit.cyl(0.155, 0.008, 'y', 24, 0), [x + 0.0505, Y - 1.242, COLD + 0.503], [0.07, -0.46, 0.89]));
}

/** Exhaust pipe down to the rear, with its clamp on the turbine and a piece that can bend. */
function downpipe(p: Part): void {
  const from = HOT - 0.3;
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 40), X, Y, from + 0.02), Kit.at(Kit.cyl(0.02, 0.14, 'x', 8), X, Y + 0.31, from + 0.02)); // prettier-ignore
  p.add('heat', Kit.tube([[X, Y, from], [X, Y, from - 0.16], [X, Y - 0.04, from - 0.42], [X, Y - 0.24, from - 0.66], [X, Y - 0.56, from - 0.78], [X, Y - 0.86, from - 0.8]], 0.235, 24, 24)); // prettier-ignore
  const y = Y - 0.88;
  for (let i = 0; i < 8; i++) p.add('heat', Kit.at(Kit.torus(0.215, 0.026, 'y', 28, 6), X, y - i * 0.045, from - 0.8));
  p.add('heat', Kit.at(Kit.ring(0.2, 0.225, 0.3, 'y', 36), X, y - 0.48, from - 0.8));
  p.add('heat', Kit.at(Kit.ring(0.2, 0.32, 0.04, 'y', 36), X, y - 0.63, from - 0.8));
  p.add('dark', Kit.at(Kit.cyl(0.2, 0.01, 'y', 28, 0), X, y - 0.6, from - 0.8));
  for (const [dx, dz] of Kit.circle(3, 0.275, 0.4)) p.add('zinc', Kit.at(Kit.hex(0.034, 0.05), X + dx, y - 0.59, from - 0.8 + dz)); // prettier-ignore
}

/** Oil for the bearings: pressed in through a thin pipe from above, and back to the pan through a wide one. */
function lines(p: Part): void {
  const z = 0.36;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.19, z));
  p.add('satin', Kit.tube([[X, Y + 0.22, z], [X, Y + 0.3, z], [X + 0.12, Y + 0.38, z + 0.02], [X + 0.36, Y + 0.34, z + 0.06], [X + 0.56, Y + 0.1, z + 0.08], [X + 0.68, Y - 0.3, z + 0.06], [X + 0.87, Y - 0.44, z + 0.06]], 0.022, 40, 8)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.06, 'x'), X + 0.88, Y - 0.44, z + 0.06));
  p.add('forged', Kit.at(Kit.box(0.2, 0.03, 0.14, 0.01), X, Y - 0.19, z));
  p.add('satin', Kit.tube([[X, Y - 0.17, z], [X + 0.02, Y - 0.36, z], [X + 0.24, Y - 0.62, z - 0.04], [X + 0.38, Y - 1.1, z - 0.04], [X + 0.36, Y - 2.1, z - 0.04], [X + 0.42, Y - 2.46, z - 0.04]], 0.055, 34, 12)); // prettier-ignore
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 28); // prettier-ignore
  const blade: Vec2[] = [[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]; // prettier-ignore
  const blades = Array.from({ length: 12 }, (_, i) => Kit.ext(Kit.poly(blade), 0.009, { bevel: 0 }).rotateX(0.4).rotateY((i / 12) * Math.PI * 2)); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}
