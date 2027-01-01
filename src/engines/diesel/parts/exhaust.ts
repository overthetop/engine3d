/* Everything that cleans the exhaust: converter, filter, injector for the urea, sensors, and the way back to the turbo. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { DOC, DPF, EGR, FUNNEL, SKIRT_Y, TURBO } from '../shapes';

const along = (g: BufferGeometry, { x, y }: { x: number; y: number }, z = 0) => Kit.at(g, x, y, z);
/** Injector for the reductant, on the housing behind the converter. */
const INJECTOR = { at: [-1.78, 3.3, 1.66] as Vec3, out: [-0.25, 0.92, 0.3] as Vec3 };
export const INJECTOR_PLUG: Vec3 = [-1.89, 3.705, 1.792];
/** Threads for sensors: before the turbine, in front of the converter, behind it, and behind the filter. */
export const SENSORS = {
  oxygen: { at: [-1.96, 3.16, 0.1], out: [-0.75, 0.66, 0] },
  behind: { at: [-1.24, 2.96, 1.56], out: [0.97, 0.24, 0] },
  nox: { at: [-1.94, 3.28, 1.24], out: [-0.5, 0.86, 0] },
  after: { at: [-2.08, 1.5, -0.14], out: [-0.8, -0.3, -0.5] },
  before: { at: [-1.02, 2.9, -0.42], out: [-0.15, 0.98, 0] },
} as const satisfies Record<string, { at: Vec3; out: Vec3 }>;
/** Box that measures how much the filter resists, on its bracket above the camshafts' end of the turbocharger. */
/** End of a probe, where its cable begins. */
export function endOf({ at, out }: { at: Vec3; out: Vec3 }): Vec3 {
  const length = 0.31 / Math.hypot(...out);
  return [at[0] + out[0] * length, at[1] + out[1] * length, at[2] + out[2] * length];
}
/** Socket of the motor of the exhaust flap. */
export const FLAP_PLUG: Vec3 = [-2.1, -0.19, -1.5];
export const PRESSURE: Vec3 = [-1.2, 3.72, 0.3];

/** Oxidation converter, close behind the turbine, so that it gets hot quickly. */
export function catalyst(p: Part): void {
  const { r, from, to } = DOC;
  const front = TURBO.turbine + 0.29;
  const bend = [TURBO.x - DOC.x, TURBO.y - DOC.y];
  // Cone from the turbine, whose mouth lies lower and closer to the engine than the can
  p.add('heat', along(Kit.loft([{ y: front, w: 0.5, d: 0.5, r: 0.25, x: bend[0], z: -bend[1] }, { y: front + 0.05, w: 0.5, d: 0.5, r: 0.25, x: bend[0], z: -bend[1] }, { y: from - 0.02, w: 0.8, d: 0.8, r: 0.4, x: bend[0] * 0.25, z: -bend[1] * 0.25 }, { y: from + 0.06, w: r * 2, d: r * 2, r }], { seg: 9 }).rotateX(Math.PI / 2), DOC)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.262, 0.3, 0.06, 'z', 40), TURBO.x, TURBO.y, front));
  p.add('zinc', Kit.at(Kit.cyl(0.024, 0.16, 'x', 10), TURBO.x, TURBO.y + 0.31, front), Kit.at(Kit.hex(0.036, 0.04, 'x'), TURBO.x + 0.09, TURBO.y + 0.31, front)); // prettier-ignore
  p.add('satin', along(Kit.cyl(r, to - from - 0.05, 'z', 56, 0.014), DOC, (from + to) / 2 + 0.03));
  for (const z of [from + 0.14, to - 0.1]) p.add('satin', along(Kit.torus(r + 0.004, 0.016, 'z', 56, 7), DOC, z));
  // Stamped sheet over the can keeps the heat in
  p.add('zinc', along(Kit.ring(r + 0.002, r + 0.02, 0.7, 'z', 56, 0), DOC, 0.78));
  p.mesh('coating', [along(Kit.cyl(r - 0.03, 0.9, 'z', 44), DOC, 0.78)], p.addHidden());
  p.anchors.push([DOC.x, DOC.y + 0.4, 0.8]);
}

/** Particulate filter with the coat for the reductant, and the housing that turns the exhaust around into it. */
export function dpf(p: Part): void {
  const { x, y, r, from, to } = DPF;
  p.add('satin', along(Kit.cyl(r, to - from, 'z', 64, 0.014), DPF, (from + to) / 2));
  for (const z of [from + 0.1, 0.5, to - 0.1]) p.add('satin', along(Kit.torus(r + 0.004, 0.016, 'z', 60, 7), DPF, z));
  p.add('zinc', along(Kit.ring(r + 0.002, r + 0.02, 0.86, 'z', 60, 0), DPF, 0.62));
  // Housing in front: one half shell around both cans, welded along its rim
  const outline = (grow: number): Vec2[] => Kit.hull([[DOC.x, DOC.y, DOC.r], [x, y, r]], grow).filter((_, i) => i % 2 === 0); // prettier-ignore
  const depth = FUNNEL.to - FUNNEL.from;
  p.add('satin', Kit.at(Kit.ext(Kit.poly(outline(0.03)), depth, { bevel: 0.13, round: 4, curve: 20, crease: 0.9 }), 0, 0, (FUNNEL.from + FUNNEL.to) / 2)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ext(Kit.poly(outline(0.06)), 0.05, { bevel: 0.01 }), 0, 0, FUNNEL.from + 0.03));
  for (const [dy, w] of [[0.55, 0.4], [1.1, 0.5]]) p.add('satin', Kit.at(Kit.box(w, 0.05, 0.03, 0.012), x, y + dy, FUNNEL.to + 0.005)); // prettier-ignore
  // Cone behind the filter, with the outlet downward and the neck for the cooler
  const neck = EGR.from + 0.02;
  p.add('heat', along(Kit.loft([{ y: neck, w: 0.5, d: 0.5, r: 0.25, x: EGR.x - x, z: -(EGR.y - y) }, { y: neck + 0.1, w: 0.62, d: 0.62, r: 0.31, x: (EGR.x - x) * 0.8, z: -(EGR.y - y) * 0.8 }, { y: from + 0.02, w: r * 2, d: r * 2, r }], { seg: 9 }).rotateX(Math.PI / 2), DPF)); // prettier-ignore
  p.add('heat', Kit.tube([[x - 0.02, y - 0.2, from - 0.12], [x - 0.06, y - 0.5, from - 0.16], [x - 0.1, OUTLET_Y, from - 0.18]], 0.2, 12, 24)); // prettier-ignore
  p.add('heat', Kit.at(Kit.ring(0.2, 0.25, 0.05, 'y', 36), x - 0.1, OUTLET_Y + 0.02, from - 0.18));
  // Plates that mix the spray, the filter, and the small converter against ammonia
  const inside = p.addHidden();
  p.mesh('coating', [along(Kit.cyl(r - 0.03, 1.28, 'z', 48), DPF, 0.6)], inside);
  p.mesh('steel', [0, 1, 2, 3, 4].map((i) => Kit.at(Kit.box(0.7, 0.02, 0.22, 0.004), -1.71, 2.2 + i * 0.14, 1.56, i % 2 ? 0.6 : -0.6)), inside); // prettier-ignore
  p.anchors.push([x, y + 0.3, 0.6], [x, y, FUNNEL.to]);
}
/** Joint of the filter's outlet with the front pipe. */
const OUTLET_Y = 1.0;

/**
 * Brackets with compensation elements: sleeves with a left-hand thread that turn out until they touch, so that the
 * module hangs without stress.
 */
export function modulemounts(p: Part): void {
  const element = (x: number, y: number, z: number) => {
    p.add('zinc', Kit.at(Kit.cyl(0.062, 0.12, 'x', 20), x, y, z), Kit.boltAt(0.05, 0.06, x - 0.07, y, z, 0, 0, Math.PI / 2)); // prettier-ignore
    for (let i = 0; i < 4; i++) p.add('zinc', Kit.at(Kit.ring(0.06, 0.07, 0.01, 'x', 20, 0), x - 0.03 + i * 0.022, y, z)); // prettier-ignore
    p.add('steel', Kit.at(Kit.cyl(0.034, 0.34, 'x', 14), x + 0.16, y, z));
    p.anchors.push([x, y, z]);
  };
  // To the head above, and to the block below
  p.add('forged', Kit.bar([[-1.2, 3.26, 0.9], [-1.1, 3.36, 0.9], [-0.92, 3.36, 0.9]], 0.16, 0.03, () => [0.2, 1, 0]), Kit.at(Kit.box(0.03, 0.26, 0.2, 0.01), -0.9, 3.28, 0.9)); // prettier-ignore
  element(-0.94, 3.24, 0.9);
  for (const z of [0.06, 1.12]) {
    p.add('forged', Kit.bar([[-1.24, 1.46, z], [-1.1, 1.38, z], [-0.98, 1.34, z]], 0.16, 0.03, () => [0.7, 0.7, 0]), Kit.at(Kit.box(0.03, 0.28, 0.2, 0.01), -0.95, 1.38, z)); // prettier-ignore
    element(-0.98, 1.36, z);
    p.add('iron', Kit.at(Kit.cyl(0.075, 0.28, 'x', 18), -0.72, 1.36, z));
  }
  p.add('forged', Kit.at(Kit.box(0.5, 0.03, 0.24, 0.01), -1.7, 1.15, 0.9), Kit.at(Kit.box(0.03, 0.3, 0.24, 0.01), -1.94, 1.02, 0.9)); // prettier-ignore
  element(-1.94, 0.94, 0.9);
}

/** Valve that sprays the watery urea into the exhaust. Coolant flows around it. */
export function reductant(p: Part): void {
  const aim = (g: BufferGeometry, up: number) => Kit.aim(Kit.at(g, 0, up, 0), INJECTOR.at, INJECTOR.out);
  p.add('satin', aim(Kit.ring(0.06, 0.15, 0.04, 'y', 30), 0.02), aim(Kit.ring(0.13, 0.17, 0.05, 'y', 30), 0.07));
  p.add('alu', aim(Kit.cyl(0.12, 0.18, 'y', 30), 0.14), aim(Kit.cyl(0.085, 0.14, 'y', 26), 0.28));
  p.add('black', aim(Kit.cyl(0.07, 0.1, 'y', 24), 0.39));
  p.add('zinc', aim(Kit.cyl(0.02, 0.18, 'x', 10), 0.07).translate(0.02, 0, -0.17));
  const [x, y, z] = INJECTOR.at;
  // Two short pipes for coolant, and the heated line for the reductant
  for (const s of [-1, 1]) p.add('satin', Kit.tube([[x + 0.06, y + 0.14 + s * 0.03, z - 0.02], [x + 0.26, y + 0.2 + s * 0.03, z - 0.04 + s * 0.05], [x + 0.44, y + 0.18 + s * 0.05, z - 0.14 + s * 0.05], [x + 0.56, y + 0.08, z - 0.3 + s * 0.06]], 0.028, 18, 10)); // prettier-ignore
  p.add('black', Kit.conduit([[x - 0.1, y + 0.36, z + 0.1], [x - 0.3, y + 0.4, z + 0.12], [x - 0.5, y + 0.2, z + 0.06], [x - 0.62, y - 0.3, z - 0.06], [x - 0.62, y - 0.9, z - 0.16]], 0.036, 0.03, 8)); // prettier-ignore
  p.anchors.push([x - 0.06, y + 0.24, z + 0.06]);
}

/** Probes in the exhaust, and the two pipes that carry its pressure to the sensor in front of and behind the filter. */
export function exhaustsensors(p: Part): void {
  for (const { at, out } of Object.values(SENSORS)) {
    const aim = (g: BufferGeometry) => Kit.aim(g, at, out);
    p.add('satin', aim(Kit.ring(0.05, 0.085, 0.06, 'y', 22)));
    p.add('steel', aim(Kit.at(Kit.hex(0.075, 0.07), 0, 0.07, 0)), aim(Kit.at(Kit.cyl(0.05, 0.22, 'y', 20), 0, 0.2, 0)), aim(Kit.at(Kit.cyl(0.035, 0.12, 'y', 14), 0, -0.06, 0))); // prettier-ignore
  }
  const [x, y, z] = PRESSURE;
  p.add('black', Kit.at(Kit.box(0.2, 0.16, 0.3, 0.02), x, y, z));
  p.add('satin', Kit.at(Kit.box(0.34, 0.02, 0.4, 0.006), x + 0.04, y - 0.09, z), Kit.at(Kit.box(0.02, 0.34, 0.3, 0.006), -0.99, y - 0.24, z), Kit.at(Kit.box(0.24, 0.02, 0.3, 0.006), -0.87, y - 0.4, z)); // prettier-ignore
  for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.024, 0.035, x, y + 0.08, z + s * 0.11));
  const lines: Vec3[][] = [
    [[x - 0.1, y, z - 0.06], [x - 0.24, y - 0.04, z - 0.06], [-2.02, 3.62, 0.5], [-2.2, 3.3, 0.9], [-2.32, 2.66, 1.3], [-2.22, 2.36, 1.44]],
    [[x - 0.1, y, z + 0.06], [x - 0.24, y - 0.02, z + 0.07], [-1.98, 3.66, 0.3], [-2.26, 3.2, 0.3], [-2.4, 2.5, 0.0], [-2.34, 1.9, -0.16], [-2.16, 1.74, -0.22]],
  ]; // prettier-ignore
  for (const path of lines) p.add('satin', Kit.tube(path, 0.028, 40, 8));
  p.anchors.push([x, y, z], ...Object.values(SENSORS).map(({ at }) => at as Vec3));
}

/** Cooler behind the filter: clean exhaust runs through its tubes on the way back to the compressor. */
export function egrcooler(p: Part): void {
  const { x, y, r, from, to } = EGR;
  const put = (g: BufferGeometry, z: number) => Kit.at(g, x, y, z);
  p.add('satin', put(Kit.ring(0.25, 0.31, 0.05, 'z', 40), from - 0.02));
  p.add('diecast', put(Kit.cyl(r, from - to - 0.08, 'z', 44, 0.03), (from + to) / 2 - 0.04));
  for (const z of [-0.75, -0.92, -1.09]) p.add('diecast', put(Kit.ring(r - 0.01, r + 0.016, 0.025, 'z', 44, 0), z));
  // Strainer in front of the tubes keeps broken pieces of the filter away from the compressor
  p.mesh('steel', Kit.circle(8, 0.13).map(([dx, dy]) => Kit.at(Kit.cyl(0.03, 0.6, 'z', 10, 0), x + dx, y + dy, -0.95)), p.addHidden()); // prettier-ignore
  // Valve housing at its end, with the motor, and the pipe up to the compressor
  p.add('diecast', put(Kit.cyl(0.19, 0.3, 'z', 36, 0.03), to - 0.14), Kit.at(Kit.cyl(0.11, 0.2, 'x', 26), x - 0.2, y + 0.05, to - 0.14)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.14, 0.4, 0.34, 0.04), x - 0.34, y + 0.04, to - 0.14), Kit.at(Kit.box(0.12, 0.14, 0.14, 0.014), x - 0.38, y - 0.18, to - 0.14)); // prettier-ignore
  const end = TURBO.compressor - 0.3;
  p.add('satin', Kit.tube([[x, y, to - 0.18], [x - 0.02, y + 0.06, to - 0.32], [x - 0.14, y + 0.3, to - 0.38], [x - 0.24, y + 0.6, end - 0.06], [x - 0.22, y + 0.86, end + 0.05]], 0.13, 24, 20)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.13, 0.148, 0.05, 'y', 30), x - 0.235, y + 0.56, end - 0.06));
  // Coolant pipes
  p.add('satin', Kit.tube([[x + 0.18, y + 0.12, -0.64], [x + 0.34, y + 0.16, -0.62], [-0.9, 1.86, -0.66], [-0.82, 1.82, -1.2], [-0.8, 1.9, -1.8], [-0.72, 2.2, -2.02], [-0.66, 2.4, -2.07]], 0.06, 28, 12)); // prettier-ignore
  p.add('satin', Kit.tube([[x + 0.16, y - 0.14, -1.14], [x + 0.32, y - 0.2, -1.14], [x + 0.42, y - 0.36, -1.24], [x + 0.44, y - 0.6, -1.4]], 0.06, 16, 12)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.046, 0.006, 'y', 14, 0), x + 0.441, y - 0.602, -1.401));
  p.add('satin', Kit.at(Kit.cyl(0.035, 0.14, 'x', 12), EGR_TEMP[0] + 0.02, EGR_TEMP[1], EGR_TEMP[2]));
  p.anchors.push([x, y, -0.95], [x - 0.34, y, to - 0.14]);
}
/** Socket of the valve's motor, and the probe for the temperature of the cooled exhaust. */
export const EGR_LOW_PLUG: Vec3 = [EGR.x - 0.44, EGR.y - 0.18, EGR.to - 0.14];
export const EGR_TEMP: Vec3 = [EGR.x - 0.36, EGR.y + 0.48, EGR.to - 0.36];

/** First piece of the exhaust pipe: a clamp, the flexible piece, and the flap that raises the pressure. */
export function frontpipe(p: Part): void {
  const [x, z] = [DPF.x - 0.1, DPF.from - 0.18];
  p.add('zinc', Kit.at(Kit.ring(0.25, 0.28, 0.08, 'y', 40), x, OUTLET_Y - 0.01, z), Kit.at(Kit.hex(0.04, 0.16, 'z'), x - 0.3, OUTLET_Y - 0.01, z)); // prettier-ignore
  p.add('heat', Kit.at(Kit.ring(0.17, 0.25, 0.05, 'y', 36), x, OUTLET_Y - 0.035, z));
  const path: Vec3[] = [[x, OUTLET_Y - 0.02, z], [x, 0.9, z], [x, 0.3, z], [x - 0.02, -0.16, z - 0.06], [x - 0.02, -0.5, z - 0.34], [x - 0.02, -0.62, z - 0.8], [x - 0.02, -0.62, FLAP_Z - 0.3]]; // prettier-ignore
  p.add('heat', Kit.tube(path, 0.185, 44, 20));
  for (let i = 0; i < 12; i++) p.add('satin', Kit.at(Kit.torus(0.19, 0.03, 'y', 22, 5), x, 0.84 - i * 0.055, z));
  for (const y of [0.9, 0.17]) p.add('satin', Kit.at(Kit.ring(0.185, 0.225, 0.07, 'y', 36), x, y, z));
  p.add('dark', Kit.at(Kit.cyl(0.16, 0.01, 'z', 28, 0), x - 0.02, -0.62, FLAP_Z - 0.302));
  // Flap with its motor, held by two screws
  p.add('satin', Kit.at(Kit.ring(0.18, 0.215, 0.24, 'z', 36), x - 0.02, -0.62, FLAP_Z));
  p.add('steel', Kit.at(Kit.cyl(0.03, 0.34, 'y', 14), x - 0.02, -0.46, FLAP_Z));
  p.add('satin', Kit.at(Kit.box(0.3, 0.02, 0.26, 0.006), x - 0.02, -0.31, FLAP_Z));
  p.add('black', Kit.at(Kit.box(0.28, 0.2, 0.34, 0.04), x - 0.02, -0.19, FLAP_Z), Kit.at(Kit.box(0.12, 0.1, 0.14, 0.014), x - 0.2, -0.19, FLAP_Z)); // prettier-ignore
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.034, 0.05), x - 0.02 + s * 0.12, -0.335, FLAP_Z - s * 0.1));
  p.anchors.push([x, 0.5, z], [x - 0.02, SKIRT_Y, FLAP_Z]);
}
const FLAP_Z = -1.5;
