/* The turbocharger in the pieces a workshop knows, and the catalytic converter. */
import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import type { TsiMoving } from '../moving';
import { BOOST, CATALYST, PORT_OUT, TURBO } from '../shapes';
import { FLANGE_BOLTS, starFlange } from './head';

const { x: X, y: Y, turbine: HOT, compressor: COLD } = TURBO;
/** Middle of the bearing housing. */
const CORE = (HOT + COLD) / 2 + 0.03;
/** Motor that moves the guide vanes. */
export const VANE_MOTOR: Vec3 = [X - 0.34, Y + 0.44, COLD + 0.2];
/** Guide vanes stand on this radius, 11 of them. */
export const VANE = { count: 11, r: 0.27, z: HOT + 0.02 } as const;

const TURBINE: Vec2[] = [[0.06, -0.14], [0.31, -0.13], [0.35, 0], [0.33, 0.09], [0.27, 0.15], [0.235, 0.24], [0.26, 0.25], [0.26, 0.29], [0.2, 0.29], [0.2, 0.1], [0.215, 0.02], [0.06, -0.1], [0.06, -0.14]]; // prettier-ignore
const BEARING: Vec2[] = [[0.04, -0.24], [0.29, -0.24], [0.29, -0.19], [0.18, -0.14], [0.165, 0.02], [0.2, 0.1], [0.3, 0.18], [0.3, 0.22], [0.04, 0.22]]; // prettier-ignore
const COMPRESSOR: Vec2[] = [[0.05, -0.15], [0.29, -0.15], [0.35, -0.1], [0.36, 0.06], [0.32, 0.13], [0.23, 0.16], [0.215, 0.22], [0.215, 0.31], [0.235, 0.32], [0.235, 0.35], [0.19, 0.35], [0.185, 0.2], [0.205, 0.1], [0.22, 0.03], [0.05, -0.1], [0.05, -0.15]]; // prettier-ignore

/** Turbine, bearing and compressor housing, joined as one piece. */
export function turbohousing(p: Part): void {
  const put = (finish: Finish, z: number, ...list: BufferGeometry[]) => p.add(finish, list.map((g) => Kit.at(g, X, Y, z))); // prettier-ignore
  // The exhaust comes up from the flange on the head and runs around the wheel
  put('heat', HOT, Kit.volute(0.31, 0.06, 0.14, 0.02, 46, 14).rotateY(Math.PI / 2).rotateZ(Math.PI / 2 + 0.5)); // prettier-ignore
  put('heat', HOT, Kit.lathe(TURBINE, 48, 'z'));
  const [fx, fy] = PORT_OUT;
  p.add('heat', Kit.tube([[fx + 0.0, fy, 0], [fx - 0.12, fy, 0], [fx - 0.28, fy + 0.03, 0.03], [X + 0.12, Y - 0.38, 0.1], [X - 0.06, Y - 0.38, HOT]], 0.165, 24, 18)); // prettier-ignore
  p.add(
    'heat',
    Kit.at(Kit.ext(starFlange(), 0.07, { bevel: 0.012, curve: 8 }).rotateY(Math.PI / 2), fx - 0.035, fy, 0),
  );
  for (const [dz, dy] of FLANGE_BOLTS) p.add('copper', Kit.at(Kit.hex(0.046, 0.05, 'x'), fx - 0.095, fy + dy, dz));
  put('forged', CORE, Kit.lathe(BEARING, 40, 'z'));
  put('zinc', HOT - 0.19, Kit.ring(0.29, 0.335, 0.05, 'z', 44));
  // Compressor housing, with its outlet upward
  put('alu', COLD, Kit.volute(0.28, 0.05, 0.14, 0.02, 46, 14).rotateY(-Math.PI / 2).rotateZ(-0.35)); // prettier-ignore
  put('alu', COLD, Kit.at(Kit.lathe(COMPRESSOR, 48, 'z'), 0, 0, 0, 0, Math.PI));
  p.add('alu', Kit.tube([[X + 0.32, Y + 0.12, COLD], [X + 0.31, Y + 0.32, COLD], [X + 0.18, Y + 0.56, COLD - 0.01], [BOOST[0], BOOST[1] - 0.06, BOOST[2]], BOOST], 0.155, 22, 20)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ring(0.15, 0.185, 0.07, 'y', 36), BOOST[0], BOOST[1] - 0.02, BOOST[2]));
  put('satin', COLD + 0.17, Kit.ring(0.2, 0.34, 0.035, 'z', 44));
  for (const [dx, dy] of Kit.circle(8, 0.31, 0.2)) p.add('bolt', Kit.at(Kit.hex(0.024, 0.03, 'z'), X + dx, Y + dy, COLD + 0.2)); // prettier-ignore
  p.anchors.push([X, Y, HOT + 0.2], [X, Y, COLD - 0.2]);
}

/**
 * Guide vanes on their pins, the ring that turns them together, and the lever that moves the ring. They stand still
 * while the engine runs evenly.
 */
export function vanes(p: Part): void {
  const vane = Kit.poly([[-0.075, 0], [-0.04, -0.01], [0.02, -0.008], [0.08, -0.004], [0.02, 0.014], [-0.04, 0.014]]); // prettier-ignore
  for (const [dx, dy] of Kit.circle(VANE.count, VANE.r)) {
    const put = (g: BufferGeometry) => Kit.at(g, X + dx, Y + dy, VANE.z, 0, 0, Math.atan2(dy, dx) + 1.15);
    p.add('nickel', put(Kit.ext(vane, 0.07, { bevel: 0 })));
    p.add('steel', put(Kit.at(Kit.cyl(0.014, 0.14, 'z', 8, 0), 0, 0, -0.06)), put(Kit.at(Kit.box(0.022, 0.07, 0.014, 0.002), 0, 0.03, -0.1))); // prettier-ignore
  }
  const plate = Kit.poly(Kit.circle(66, 0.35).map(([x, y], i) => (i % 6 < 3 ? [x, y] : [x * 0.95, y * 0.95])));
  Kit.hole(plate, 0, 0, 0.2);
  p.add('nickel', Kit.at(Kit.ext(plate, 0.016, { bevel: 0, curve: 16 }), X, Y, VANE.z - 0.05));
  p.add('steel', Kit.at(Kit.ring(0.3, 0.335, 0.02, 'z', 48, 0.003), X, Y, VANE.z - 0.1));
  // Lever and rod to the motor
  const [mx, my] = VANE_MOTOR;
  p.add('steel', Kit.at(Kit.cyl(0.022, 0.2, 'z', 12), X - 0.22, Y + 0.28, VANE.z - 0.18), Kit.tube([[X - 0.22, Y + 0.28, VANE.z - 0.28], [X - 0.3, Y + 0.33, VANE.z - 0.3], [mx + 0.05, my - 0.06, VANE.z - 0.3]], 0.016, 10, 8)); // prettier-ignore
  p.anchors.push([X, Y + VANE.r, VANE.z]);
}

/** Shaft with the turbine wheel at one end and the compressor wheel at the other. */
export function rotor(p: Part, moving: TsiMoving): void {
  const spin = (moving.rotor = p.addGroup(X, Y));
  wheel(p, spin, 'nickel', HOT + 0.02, 0.19, 1);
  wheel(p, spin, 'polish', COLD - 0.02, 0.2, -1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, HOT - COLD + 0.2, 'z', 16), 0, 0, (HOT + COLD) / 2), Kit.at(Kit.hex(0.036, 0.05, 'z'), 0, 0, COLD - 0.17)], spin); // prettier-ignore
  p.anchors.push([X, Y, CORE]);
}

/** Hub and curved blades. dir points toward the nose of the wheel. */
function wheel(p: Part, spin: Group, finish: Finish, z: number, r: number, dir: 1 | -1): void {
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.42, -0.02], [r * 0.24, 0.09], [r * 0.15, 0.13], [0, 0.13]], 28); // prettier-ignore
  const blade: Vec2[] = [[r * 0.2, -0.075], [r * 0.95, -0.075], [r * 0.9, -0.03], [r * 0.74, 0.08], [r * 0.2, 0.08]]; // prettier-ignore
  const blades = Array.from({ length: 11 }, (_, i) => Kit.ext(Kit.poly(blade), 0.009, { bevel: 0 }).rotateX(0.4).rotateY((i / 11) * Math.PI * 2)); // prettier-ignore
  p.mesh(finish, [hub, ...blades].map((g) => Kit.at(g, 0, 0, z, (dir * Math.PI) / 2)), spin); // prettier-ignore
}

/** Electric motor with gears that sets the vanes, and tells the control unit where they stand. */
export function vaneactuator(p: Part): void {
  const [x, y, z] = VANE_MOTOR;
  const put = (g: BufferGeometry) => Kit.at(g, x, y, z);
  p.add('diecast', put(Kit.box(0.2, 0.42, 0.3, 0.03)), put(Kit.at(Kit.cyl(0.13, 0.36, 'z', 28), -0.02, 0.1, -0.06)));
  p.add('black', put(Kit.at(Kit.box(0.09, 0.46, 0.34, 0.03), -0.14, 0, 0)), put(Kit.at(Kit.box(0.12, 0.12, 0.14, 0.015), -0.14, 0.26, -0.06))); // prettier-ignore
  for (const dy of [-0.18, 0.18]) for (const dz of [-0.12, 0.12]) p.add('zinc', Kit.boltAt(0.022, 0.03, x - 0.185, y + dy, z + dz, 0, 0, Math.PI / 2)); // prettier-ignore
  // Bracket to the compressor housing, and the crank that pushes the rod
  p.add('forged', put(Kit.at(Kit.box(0.2, 0.05, 0.2, 0.012), 0.12, -0.18, -0.02)));
  p.add('steel', put(Kit.at(Kit.cyl(0.03, 0.12, 'z', 14), 0.04, -0.12, 0.18)), put(Kit.at(Kit.box(0.04, 0.12, 0.02, 0.004), 0.04, -0.08, 0.24))); // prettier-ignore
  p.anchors.push([x, y, z]);
}

/** Pipes for oil and coolant to the bearing housing. */
export function turbolines(p: Part): void {
  const z = CORE;
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.07), X, Y + 0.2, z), Kit.at(Kit.hex(0.05, 0.07, 'x'), X + 0.2, Y + 0.02, z), Kit.at(Kit.hex(0.05, 0.07, 'x'), X - 0.2, Y + 0.02, z)); // prettier-ignore
  p.add('satin', Kit.tube([[X, Y + 0.22, z], [X + 0.02, Y + 0.34, z], [X + 0.16, Y + 0.4, z], [X + 0.38, Y + 0.3, z - 0.02], [X + 0.54, Y + 0.14, z - 0.06], [-1.06, 3.1, z - 0.08], [-0.99, 3.08, z - 0.08]], 0.024, 40, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.045, 0.06, 'x'), -1.02, 3.08, z - 0.08));
  // Wide pipe for the oil that runs back into the block
  p.add('forged', Kit.at(Kit.box(0.2, 0.03, 0.16, 0.01), X, Y - 0.2, z));
  p.add('satin', Kit.tube([[X, Y - 0.2, z], [X, Y - 0.44, z], [X + 0.06, Y - 0.8, z - 0.02], [X + 0.4, Y - 1.3, z - 0.06], [-1.0, 1.0, z - 0.1], [-0.92, 0.72, z - 0.1], [-0.79, 0.6, z - 0.1]], 0.055, 40, 14)); // prettier-ignore
  p.add('forged', Kit.at(Kit.box(0.03, 0.2, 0.24, 0.01), -0.82, 0.58, z - 0.1));
  // Coolant, there and back
  p.add('satin', Kit.tube([[X + 0.22, Y + 0.02, z], [X + 0.34, Y - 0.02, z], [-1.2, 2.96, z - 0.12], [-1.16, 2.9, -1.1], [-1.14, 2.84, -1.5], [-1.0, 2.8, -1.86], [-0.96, 2.78, -2.02]], 0.036, 44, 10)); // prettier-ignore
  p.add('satin', Kit.tube([[X - 0.22, Y + 0.02, z], [X - 0.36, Y - 0.04, z - 0.01], [X - 0.38, Y - 0.24, z - 0.06], [X - 0.24, Y - 0.62, z - 0.2], [-1.4, 2.32, -1.1], [-1.24, 2.34, -1.6], [-1.06, 2.42, -1.9], [-0.98, 2.44, -2.02]], 0.036, 52, 10)); // prettier-ignore
  p.anchors.push([X, Y + 0.3, z], [-1.0, 1.0, z - 0.1]);
}

/** Converter close to the engine, in a can with flanges, and the first piece of the exhaust pipe. */
export function catalyst(p: Part): void {
  const { x, z, top, bottom, r } = CATALYST;
  const from = HOT + 0.32;
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 40), X, Y, from - 0.02), Kit.at(Kit.cyl(0.02, 0.14, 'x', 8), X, Y + 0.31, from - 0.02)); // prettier-ignore
  p.add('heat', Kit.tube([[X, Y, from - 0.02], [X, Y, from + 0.12], [X - 0.02, Y - 0.02, from + 0.36], [x, Y - 0.16, z - 0.06], [x, Y - 0.4, z], [x, top - 0.02, z]], 0.24, 26, 26)); // prettier-ignore
  const put = (g: BufferGeometry) => Kit.at(g, x, 0, z);
  p.add('heat', put(Kit.lathe([[0.2, bottom - 0.2], [0.2, bottom - 0.12], [r - 0.02, bottom + 0.14], [r, bottom + 0.2], [r, top - 0.2], [r - 0.02, top - 0.14], [0.24, top + 0.08], [0.24, top + 0.12]], 52))); // prettier-ignore
  for (const y of [top - 0.2, bottom + 0.2])
    p.add('heat', put(Kit.at(Kit.torus(r + 0.004, 0.02, 'y', 48, 7), 0, y, 0)));
  for (const y of [1.78, 1.98]) p.add('satin', put(Kit.at(Kit.ring(r, r + 0.014, 0.05, 'y', 48), 0, y, 0)));
  p.add('forged', Kit.at(Kit.box(0.5, 0.05, 0.12, 0.012), x + 0.62, 1.88, z), Kit.at(Kit.box(0.05, 0.3, 0.2, 0.012), -0.76, 1.8, z)); // prettier-ignore
  // Flexible piece and the flange toward the rear of the car
  const foot = bottom - 0.2;
  for (let i = 0; i < 9; i++)
    p.add('satin', put(Kit.at(Kit.torus(0.2, 0.026, 'y', 30, 6), 0, foot - 0.03 - i * 0.045, 0)));
  p.add('heat', put(Kit.at(Kit.ring(0.17, 0.2, 0.62, 'y', 36), 0, foot - 0.34, 0)), put(Kit.at(Kit.ring(0.17, 0.32, 0.04, 'y', 36), 0, foot - 0.66, 0))); // prettier-ignore
  p.add('dark', put(Kit.at(Kit.cyl(0.17, 0.01, 'y', 28, 0), 0, foot - 0.66, 0)));
  for (const [dx, dz] of Kit.circle(3, 0.265, 0.4))
    p.add('zinc', put(Kit.at(Kit.hex(0.034, 0.05), dx, foot - 0.62, dz)));
  p.anchors.push([x, 1.9, z]);
}
