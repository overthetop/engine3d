/* The way of the air: from the filter in the car to the turbocharger, and on through the cooler into the head. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { COOLER, HEAD_W, PORT_Y, PORT_Z, RAIL_X, THROTTLE, TURBO } from '../shapes';
import { EGR_DUCT } from './head';
import { OUTLET } from './turbo';

/** Sockets in the intake: temperature behind the cooler, temperature and pressure in front of it. */
export const MANIFOLD_TEMP: Vec3 = [0.94, 3.0, 0.55];
export const CHARGE_TEMP: Vec3 = [2.13, 2.82, -1.5];
export const BOOST: Vec3 = [1.72, 3.09, -1.58];
/** Housing of the flap, its motor, and the one of the valve for hot exhaust. */
export const THROTTLE_PLUG: Vec3 = [THROTTLE[0] + 0.5, THROTTLE[1] - 0.02, THROTTLE[2] + 0.06];
const EGR_BODY: Vec3 = [1.04, EGR_DUCT.y, EGR_DUCT.z];
export const EGR_PLUG: Vec3 = [1.5, 3.3, EGR_DUCT.z + 0.16];
/** Hot-film meter at the start of the pipe. */
export const METER: Vec3 = [-1.1, 4.5, -2.62];

/** Rail that shares the air out to the four ports, bolted to the head. */
export function intake(p: Part): void {
  const { from, to } = RAIL_X;
  const x = (from + to) / 2;
  const flange = Kit.rect(3.6, 0.42, 0.08);
  for (const z of dims.bores) flange.holes.push(Kit.rectPath(0.34, 0.26, 0.08, -z - PORT_Z, 0));
  p.add('alu', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), HEAD_W + 0.072, PORT_Y, 0)); // prettier-ignore
  const seal = Kit.rect(0.42, 0.34, 0.1);
  seal.holes.push(Kit.rectPath(0.36, 0.28, 0.08));
  for (const z of dims.bores) p.add('rubber', Kit.at(Kit.ext(seal, 0.012, { bevel: 0, curve: 5 }).rotateY(Math.PI / 2), HEAD_W + 0.044, PORT_Y, z + PORT_Z)); // prettier-ignore
  const section = (y: number, wide: number, high: number) => ({ y, w: wide, d: high, r: 0.07 });
  p.add('alu', Kit.at(Kit.loft([section(-1.86, to - from, 0.3), section(-1.8, to - from, 0.38), section(1.5, to - from, 0.38), section(1.64, to - from - 0.06, 0.28)], { seg: 5 }), x, PORT_Y + 0.045, 0, Math.PI / 2)); // prettier-ignore
  for (const z of [-0.44, 0.88, 1.2]) p.add('alu', Kit.at(Kit.box(to - from + 0.02, 0.41, 0.035, 0.01), x, PORT_Y + 0.045, z)); // prettier-ignore
  // Frame for the cooler, and the bolts on the head
  p.add('alu', Kit.at(Kit.ext(Kit.rect(2.1, 0.5, 0.06), 0.04, { bevel: 0.008 }).rotateY(Math.PI / 2), to + 0.005, COOLER.y, (COOLER.from + COOLER.to) / 2)); // prettier-ignore
  for (const z of [-1.7, -0.72, 0.16, 1.04, 1.74])
    for (const dy of [-0.16, 0.16]) {
      // prettier-ignore
      p.add('alu', Kit.at(Kit.cyl(0.055, 0.12, 'x', 16), HEAD_W + 0.12, PORT_Y + dy * 1.5, z)); // prettier-ignore
      p.add('zinc', Kit.boltAt(0.034, 0.05, HEAD_W + 0.18, PORT_Y + dy * 1.5, z, 0, 0, -Math.PI / 2)); // prettier-ignore
    }
  p.add('alu', Kit.at(Kit.cyl(0.08, 0.05, 'y', 20), MANIFOLD_TEMP[0], MANIFOLD_TEMP[1] - 0.02, MANIFOLD_TEMP[2]));
  p.anchors.push([x, PORT_Y + 0.2, 1.2], [x, PORT_Y + 0.2, -1.2]);
}

/** Cooler through which coolant of a circuit of its own flows, in a housing beside the head. */
export function aircooler(p: Part): void {
  const { x, y, w, h, from, to } = COOLER;
  const long = to - from;
  const z = (from + to) / 2;
  // Plates with fins between them: the air passes across, toward the head
  for (let i = 0; i < 9; i++) p.add('satin', Kit.at(Kit.box(w, 0.018, long - 0.1, 0), x, y - h / 2 + 0.05 + i * 0.05, z)); // prettier-ignore
  for (let i = 0; i < 26; i++)
    p.add('alu', Kit.at(Kit.box(w - 0.04, h - 0.08, 0.008, 0), x, y, from + 0.1 + i * 0.073));
  for (const s of [-1, 1]) p.add('satin', Kit.at(Kit.box(w + 0.04, 0.03, long, 0.008), x, y + (s * h) / 2, z), Kit.at(Kit.box(w + 0.02, h, 0.05, 0.01), x, y, z + (s * long) / 2)); // prettier-ignore
  for (let i = 0; i < 4; i++) p.add('satin', Kit.at(Kit.box(w - 0.14, 0.014, 0.05, 0.004), x, y + h / 2 + 0.018, from + 0.3 + i * 0.3)); // prettier-ignore
  // Two pipes for the coolant on top, with hoses
  for (const [at, out] of [
    [0.52, 0.16],
    [0.28, 0.02],
  ]) {
    // prettier-ignore
    const top = y + h / 2;
    p.add('satin', Kit.tube([[x - 0.2, top, at], [x - 0.2, top + 0.12, at], [x - 0.12, top + 0.19, at], [x, top + 0.2, at]], 0.055, 16, 14)); // prettier-ignore
    p.add('rubber', Kit.tube([[x - 0.06, top + 0.2, at], [x + 0.14, top + 0.2, at], [x + 0.36, top + 0.16, at - 0.02], [x + 0.56, top - 0.02, at - 0.04], [x + 0.6, top - 0.34, at - 0.05], [x + 0.6, top - 0.8 - out, at - 0.05]], 0.07, 30, 14)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.ring(0.071, 0.082, 0.035, 'x', 22, 0), x + 0.02, top + 0.2, at));
    p.add('dark', Kit.at(Kit.cyl(0.054, 0.006, 'y', 16, 0), x + 0.6, top - 0.802 - out, at - 0.05));
  }
  // Duct on the outside that leads the air in, and the end housing above the flap
  const outside = x + w / 2;
  p.add('alu', Kit.at(Kit.loft([{ y: from - 0.5, w: 0.2, d: h + 0.06, r: 0.06 }, { y: from, w: 0.2, d: h + 0.06, r: 0.06 }, { y: to, w: 0.08, d: h + 0.04, r: 0.03, x: -0.06 }], { seg: 5 }), outside + 0.11, y, 0, Math.PI / 2)); // prettier-ignore
  p.add('alu', Kit.loft([{ y: THROTTLE[1] + 0.19, w: 0.46, d: 0.44, r: 0.2, x: THROTTLE[0], z: THROTTLE[2] }, { y: y - h / 2, w: w - 0.02, d: 0.5, r: 0.1, x, z: from - 0.28 }, { y: y + h / 2 - 0.07, w: w - 0.02, d: 0.5, r: 0.1, x, z: from - 0.28 }])); // prettier-ignore
  for (const at of [-1.1, -0.6, -0.1, 0.4]) p.add('alu', Kit.at(Kit.box(0.03, h + 0.1, 0.04, 0.008), outside + 0.2, y, at)); // prettier-ignore
  for (const at of [-1.2, -0.7, -0.2, 0.3, 0.64]) for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.028, 0.04, outside + 0.03, y + s * (h / 2 + 0.035), at, s > 0 ? 0 : Math.PI)); // prettier-ignore
  p.add('alu', Kit.at(Kit.cyl(0.07, 0.06, 'x', 18), CHARGE_TEMP[0] - 0.01, CHARGE_TEMP[1], CHARGE_TEMP[2]), Kit.at(Kit.cyl(0.07, 0.05, 'y', 18), BOOST[0], BOOST[1] - 0.02, BOOST[2])); // prettier-ignore
  p.anchors.push([x, y + 0.3, 0], [outside + 0.2, y, -0.3]);
}

/** Flap with its motor and gears in front of the cooler. */
export function throttle(p: Part): void {
  const [x, y, z] = THROTTLE;
  const put = (g: BufferGeometry, dx = 0, dy = 0, dz = 0) => Kit.at(g, x + dx, y + dy, z + dz);
  p.add('diecast', put(Kit.lathe([[0.17, -0.16], [0.2, -0.16], [0.2, -0.1], [0.225, -0.08], [0.225, 0.1], [0.24, 0.12], [0.24, 0.2], [0.17, 0.2], [0.17, -0.16]], 44))); // prettier-ignore
  for (const [dx, dz] of Kit.circle(4, 0.25, Math.PI / 4)) {
    p.add('diecast', put(Kit.cyl(0.045, 0.1, 'y', 14), dx, 0.14, dz)); // prettier-ignore
    p.add('zinc', put(Kit.hex(0.032, 0.03), dx, 0.07, dz)); // prettier-ignore
  }
  // Gear case beside it, with the motor below its lid
  p.add('black', put(Kit.box(0.09, 0.3, 0.5, 0.03), 0.34, 0.02, 0.06), put(Kit.box(0.1, 0.13, 0.16, 0.015), 0.42, -0.02, 0.06)); // prettier-ignore
  p.add('diecast', put(Kit.box(0.14, 0.28, 0.48, 0.03), 0.24, 0.02, 0.06), put(Kit.cyl(0.1, 0.34, 'x', 26), 0.08, 0.0, 0.3)); // prettier-ignore
  for (const dy of [-0.11, 0.14]) for (const dz of [-0.16, 0.27]) p.add('zinc', put(Kit.hex(0.022, 0.02, 'x'), 0.39, dy, dz)); // prettier-ignore
  p.add('steel', put(Kit.cyl(0.02, 0.44, 'x', 12)));
  p.add(
    'brass',
    put(Kit.cyl(0.166, 0.012, 'y', 40, 0))
      .translate(-x, -y, -z)
      .rotateX(1.25)
      .translate(x, y, z),
  );
  p.anchors.push([x, y, z + 0.22]);
}

/** Cooled valve for the exhaust that comes straight through the head, used while the engine is cold. */
export function egrvalve(p: Part): void {
  const [x, y, z] = EGR_BODY;
  p.add('satin', Kit.at(Kit.ring(0.09, 0.15, 0.012, 'x', 28), HEAD_W + 0.056, y, z));
  p.add('alu', Kit.at(Kit.cyl(0.15, 0.06, 'x', 30), HEAD_W + 0.09, y, z), Kit.at(Kit.cyl(0.13, 0.5, 'x', 32, 0.02), x + 0.03, y, z)); // prettier-ignore
  p.add('alu', Kit.at(Kit.cyl(0.11, 0.2, 'y', 26), x - 0.1, y - 0.16, z), Kit.at(Kit.box(0.28, 0.04, 0.34, 0.014), x - 0.1, y - 0.19, z)); // prettier-ignore
  for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.03, 0.04, x - 0.1, y - 0.17, z + s * 0.135), Kit.at(Kit.hex(0.03, 0.04, 'x'), HEAD_W + 0.13, y + s * 0.11, z + s * 0.07)); // prettier-ignore
  // Motor with its gear case
  p.add('black', Kit.at(Kit.box(0.14, 0.26, 0.42, 0.035), x + 0.33, y + 0.08, z + 0.02), Kit.at(Kit.box(0.1, 0.12, 0.15, 0.015), x + 0.41, y + 0.1, z + 0.16)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.cyl(0.09, 0.3, 'x', 24), x + 0.14, y + 0.06, z + 0.2));
  // Coolant to and from the valve, along the head
  for (const [s, end] of [[1, 0.1], [-1, -0.05]]) p.add('satin', Kit.tube([[x + 0.08, y + 0.1 * s + 0.02, z + 0.1], [x + 0.06, y + 0.12 * s + 0.06, z + 0.22], [x - 0.08, y + 0.1 * s + 0.07, z + 0.4], [x - 0.14, y + 0.08 * s + 0.07, z + 0.9], [x - 0.14, y + 0.08 * s + 0.07, end - 0.3], [x - 0.24, y + 0.08 * s + 0.07, end - 0.2]], 0.032, 32, 10)); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.075, 0.03, 'x', 24), x - 0.16, y, z), Kit.at(Kit.cyl(0.018, 0.4, 'x', 10), x + 0.03, y, z)], p.addHidden()); // prettier-ignore
  p.anchors.push([x, y + 0.12, z], [x + 0.36, y, z]);
}

const clamp = (p: Part, r: number, at: Vec3, way: Vec3) => p.add('zinc', Kit.aim(Kit.ring(r, r + 0.014, 0.05, 'y', 34, 0), at, way)); // prettier-ignore

/** Pipe for the compressed and hot air, over the gearbox to the flap on the other side of the engine. */
export function chargepipe(p: Part): void {
  const [x, y, z] = THROTTLE;
  const [ox, oy, oz] = OUTLET;
  const path: Vec3[] = [[ox, oy, oz - 0.34], [ox + 0.02, oy, oz - 0.62], [ox + 0.3, oy - 0.03, oz - 1.1], [ox + 0.9, oy - 0.08, oz - 1.42], [-0.1, 2.02, -2.78], [0.8, 1.72, -2.72], [1.4, 1.5, -2.4], [x, 1.48, -1.98], [x, 1.62, z - 0.03], [x, y - 0.14, z]]; // prettier-ignore
  p.add('plastic', Kit.tube(path, 0.2, 76, 20));
  p.add('rubber', Kit.tube([[x, 1.66, z - 0.015], [x, 1.78, z], [x, y - 0.1, z]], 0.222, 12, 26), Kit.tube([[ox, oy, oz - 0.36], [ox, oy, oz - 0.46], [ox + 0.01, oy, oz - 0.56]], 0.222, 10, 26)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.215, 0.03, 'y', 26, 0), x, y - 0.125, z), Kit.at(Kit.cyl(0.215, 0.03, 'z', 26, 0), ox, oy, oz - 0.385)); // prettier-ignore
  clamp(p, 0.222, [x, y - 0.17, z], [0, 1, 0]);
  clamp(p, 0.222, [ox, oy, oz - 0.4], [0, 0, -1]);
  p.anchors.push([-0.1, 2.02, -2.78], [0.8, 1.72, -2.72]);
}

/** Pipe from the air filter of the car to the compressor, with the meter for the mass of the air. */
export function intakepipe(p: Part): void {
  const { x, y, compressor } = TURBO;
  const [mx, my, mz] = METER;
  const back = compressor - 0.37;
  p.add('black', Kit.tube([[x, y, back], [x, y, back - 0.12], [x + 0.01, y + 0.12, back - 0.3], [x + 0.03, y + 0.5, back - 0.42], [x + 0.06, y + 1.0, back - 0.42], [x + 0.14, y + 1.42, back - 0.5], [-1.24, my - 0.06, mz + 0.22], [mx - 0.14, my, mz + 0.02]], 0.2, 54, 22)); // prettier-ignore
  for (let i = 0; i < 5; i++) p.add('black', Kit.at(Kit.torus(0.2, 0.022, 'y', 34, 6), x + 0.036 + i * 0.005, y + 0.58 + i * 0.075, back - 0.42)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.195, 0.03, 'z', 24, 0), x, y, back - 0.02));
  clamp(p, 0.21, [x, y, back - 0.02], [0, 0, -1]);
  // Short pipe with the meter in it, and the seal toward the filter
  const way: Vec3 = [1, 0.04, -0.12];
  p.add('black', Kit.aim(Kit.lathe([[0.18, 0], [0.22, 0], [0.22, 0.06], [0.205, 0.08], [0.205, 0.36], [0.225, 0.38], [0.225, 0.44], [0.19, 0.44]], 40), [mx - 0.16, my, mz + 0.02], way)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.16, 0.1, 0.2, 0.016), mx + 0.04, my + 0.24, mz), Kit.at(Kit.box(0.13, 0.12, 0.14, 0.012), mx + 0.04, my + 0.34, mz)); // prettier-ignore
  p.add('black', Kit.aim(Kit.cyl(0.21, 0.03, 'y', 36, 0), [mx - 0.14, my, mz + 0.02], way));
  p.add('satin', Kit.aim(Kit.cyl(0.19, 0.04, 'y', 36, 0), [mx + 0.25, my + 0.016, mz - 0.03], way));
  p.anchors.push([x + 0.06, y + 1.0, back - 0.42], [mx, my, mz]);
}
