/* Countershaft and differential. */
import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type ElectricMoving, turning } from '../moving';

const { idler, axle, gears, gearZ, diffZ } = dims;
/** Side gears turn the wheels, and the small gears between them let one wheel run ahead of the other. */
const SIDE = { teeth: 14, r: 0.293 };
const SMALL = { teeth: 10, r: 0.209 };
/** Seats of the tapered roller bearings: inner and outer radius, z, and the side where the cone is widest. */
type Seat = readonly [inner: number, outer: number, z: number, side: 1 | -1];
const COUNTER_SEATS: readonly Seat[] = [[0.135, 0.27, -1.23, -1], [0.135, 0.27, -2.46, 1]]; // prettier-ignore
const AXLE_SEATS: readonly Seat[] = [[0.24, 0.4, -1.23, -1], [0.24, 0.38, -2.46, 1]]; // prettier-ignore

/** Large gear Z2, driven by the input shaft. */
export function bigwheel(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'counter', p.addGroup(...idler));
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.wheel, 0.34, 22, 0.59), 0, 0, gearZ[0])], group);
  // Thin web with holes between rim and hub
  const web = Kit.hole(Kit.poly(Kit.circle(72, 0.6)), 0, 0, 0.17);
  for (const [x, y] of Kit.circle(6, 0.4)) Kit.hole(web, x, y, 0.085);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.12, { bevel: 0.008, curve: 12 }), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.57, 0.607, 0.3, 'z', 72), 0, 0, gearZ[0]),
    Kit.at(Kit.ring(0.17, 0.25, 0.3, 'z', 40), 0, 0, gearZ[0]),
  ], group); // prettier-ignore
  p.anchors.push([idler[0], idler[1] - 0.6, gearZ[0]], [idler[0] - 0.5, idler[1], gearZ[0]]);
}

/** Countershaft with the small gear Z3 cut into it. */
export function countershaft(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'counter', p.addGroup(...idler));
  const outline: Vec2[] = [
    [0.07, -2.54], [0.12, -2.54], [0.135, -2.525], [0.135, -2.385], [0.2, -2.38], [0.2, -1.94], [0.17, -1.92],
    [0.17, -1.32], [0.135, -1.315], [0.135, -1.17], [0.12, -1.155], [0.07, -1.155], [0.07, -2.54],
  ]; // prettier-ignore
  p.mesh('satin', [Kit.lathe(outline, 44, 'z')], group);
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.finalPinion, 0.42, 18, 0.195), 0, 0, gearZ[1])], group);
  p.anchors.push([...idler, gearZ[1]], [idler[0], idler[1] + 0.17, -1.8]);
}

function taperedPair(p: Part, moving: ElectricMoving, shaft: 'counter' | 'axle', at: Vec2, seats: readonly Seat[]) {
  const group = turning(moving, shaft, p.addGroup(...at));
  for (const [inner, outer, z, side] of seats) {
    const { cup, cone, rollers } = Kit.rollerBearing(inner, outer, 0.15, z, side);
    p.mesh('steel', [cone, ...rollers], group);
    p.add('satin', Kit.at(cup, ...at, 0));
    p.anchors.push([at[0], at[1] + outer, z]);
  }
}
export const counterbearings = (p: Part, moving: ElectricMoving) =>
  taperedPair(p, moving, 'counter', idler, COUNTER_SEATS);
export const diffbearings = (p: Part, moving: ElectricMoving) => taperedPair(p, moving, 'axle', axle, AXLE_SEATS);

/** Thin rings behind the bearing cups. Their thickness sets how tightly the bearings sit. */
export function shims(p: Part): void {
  for (const [[x, y], inner, outer] of [
    [idler, 0.2, 0.269],
    [axle, 0.3, 0.379],
  ] as const) {
    // prettier-ignore
    p.add('deck', Kit.at(Kit.ring(inner, outer, 0.012, 'z', 56, 0), x, y, -2.545));
    p.anchors.push([x, y + outer, -2.545]);
  }
}

/** Largest gear Z4, bolted to the differential. */
export function finalwheel(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  p.mesh('steel', [Kit.at(Kit.helicalGear(gears.finalWheel, 0.42, -18, 0.98), 0, 0, gearZ[1])], group);
  const web = Kit.hole(Kit.poly(Kit.circle(96, 0.99)), 0, 0, 0.5);
  for (const [x, y] of WHEEL_BOLTS) Kit.hole(web, x, y, 0.03);
  p.mesh('forged', [
    Kit.at(Kit.ext(web, 0.1, { bevel: 0.01, curve: 10 }), 0, 0, gearZ[1] + 0.02),
    Kit.at(Kit.ring(0.95, 0.995, 0.4, 'z', 96), 0, 0, gearZ[1]),
  ], group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 1.08, gearZ[1]], [axle[0] + 0.8, axle[1], gearZ[1]]);
}

const WHEEL_BOLTS = Kit.circle(10, 0.62);

/** Ten bolts that carry the whole torque from the gear to the cage. */
export function wheelbolts(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  for (const [x, y] of WHEEL_BOLTS) {
    const z = gearZ[1] + 0.15;
    p.mesh('bolt', [
      Kit.at(Kit.cyl(0.03, 0.26, 'z', 12, 0), x, y, z - 0.11),
      Kit.at(Kit.ring(0.03, 0.066, 0.08, 'z', 18, 0.008), x, y, z + 0.04),
      Kit.at(Kit.hex(0.032, 0.05, 'z'), x, y, z + 0.02),
    ], group); // prettier-ignore
  }
  p.anchors.push([axle[0] + 0.62, axle[1], gearZ[1] + 0.2]);
}

const centered = (g: BufferGeometry) => Kit.at(g, 0, 0, diffZ);

/** Cast cage of the differential: two bells joined by two pillars, with windows between them. */
export function differential(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  // Radius and height above the middle. The side of the gear reaches farther out
  const bell = (end: number, hub: number): Vec2[] => [
    [0.17, 0.34], [0.42, 0.34], [0.45, 0.3], [0.555, 0.3], [0.555, 0.36],
    [0.36, 0.4], [0.24, hub], [0.24, end], [0.17, end], [0.17, 0.34],
  ]; // prettier-ignore
  const pillars = [0, Math.PI].map((turn) => {
    const arc = new Shape();
    arc.absarc(0, 0, 0.56, -0.8, 0.8, false);
    arc.absarc(0, 0, 0.44, 0.8, -0.8, true);
    return Kit.at(Kit.ext(arc, 0.66, { bevel: 0.012, curve: 14 }), 0, 0, diffZ).rotateZ(turn);
  });
  const flange = Kit.hole(Kit.poly(Kit.circle(72, 0.7)), 0, 0, 0.24);
  for (const [x, y] of WHEEL_BOLTS) Kit.hole(flange, x, y, 0.031);
  p.mesh('iron', [
    centered(Kit.lathe(bell(0.56, 0.43), 56, 'z')),
    centered(Kit.at(Kit.lathe(bell(0.82, 0.62), 56, 'z'), 0, 0, 0, Math.PI)),
    Kit.at(Kit.ext(flange, 0.075, { bevel: 0.01, curve: 8 }), 0, 0, gearZ[1] + 0.11),
    ...pillars,
  ], group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 0.5, diffZ], [axle[0], axle[1] + 0.24, -1.3]);
}

/** Two bevel gears with grooves for the drive shafts. */
export function sidegears(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  for (const flip of [0, Math.PI]) {
    p.mesh('satin', [
      centered(Kit.bevelGear(SIDE, SMALL.r, 0.13).rotateX(flip)),
      centered(Kit.at(Kit.ring(0.135, 0.27, 0.12, 'z', 36), 0, 0, 0.26).rotateX(flip)),
    ], group); // prettier-ignore
  }
  p.anchors.push([axle[0], axle[1] + 0.25, diffZ + 0.28]);
}

/** Two small bevel gears on their pin. */
export function pinions(p: Part, moving: ElectricMoving): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  for (const turn of [0, Math.PI])
    p.mesh('satin', [
      centered(Kit.bevelGear(SMALL, SIDE.r, 0.063, Math.PI / SMALL.teeth).rotateY(Math.PI / 2).rotateZ(turn)),
      centered(Kit.at(Kit.ring(0.063, 0.18, 0.1, 'x', 28), 0.34, 0, 0).rotateZ(turn)),
    ], group); // prettier-ignore
  p.mesh('steel', [centered(Kit.cyl(0.062, 1.11, 'x', 24))], group);
  p.anchors.push([axle[0] + 0.3, axle[1], diffZ]);
}

/** Seals where the drive shafts leave the gearbox. */
export function axleseals(p: Part): void {
  for (const [z, side] of [
    [-1.1, 1],
    [-2.66, -1],
  ] as const) {
    // prettier-ignore
    const [x, y] = axle;
    const lip: Vec2[] = [[0.14, 0.01], [0.14, -0.01], [0.16, -0.03], [0.18, 0], [0.31, 0], [0.32, -0.03], [0.34, -0.03], [0.34, 0.025], [0.16, 0.025], [0.14, 0.01]]; // prettier-ignore
    p.add('rubber', Kit.at(Kit.lathe(lip, 48, 'z'), x, y, z, side > 0 ? 0 : Math.PI));
    p.add('steel', Kit.at(Kit.torus(0.165, 0.008, 'z', 36, 6), x, y, z));
    p.anchors.push([x, y + 0.3, z]);
  }
}

/** Drive shaft: a stub that plugs into the side gear, the inner joint with its boot, and the shaft to the wheel. */
function driveShaft(p: Part, moving: ElectricMoving, start: number, joint: number, end: number): void {
  const group = turning(moving, 'axle', p.addGroup(...axle));
  const side = Math.sign(joint - start);
  const along = (points: readonly Vec2[]) => Kit.at(Kit.lathe(points, 40, 'z'), 0, 0, joint, side > 0 ? 0 : Math.PI);
  const stub = Math.abs(joint - start);
  p.mesh('satin', [
    along([[0, -stub], [0.11, -stub], [0.125, 0.015 - stub], [0.125, 0.2 - stub], [0.132, 0.21 - stub], [0.132, 0], [0, 0]]), // prettier-ignore
    Kit.at(Kit.gear(0.134, 26, 0.18, { depth: 0.012, bevel: 0 }), 0, 0, start + side * 0.1),
  ], group); // prettier-ignore
  p.mesh('forged', [along([[0, 0], [0.16, 0], [0.34, 0.06], [0.36, 0.09], [0.36, 0.34], [0.35, 0.36], [0.3, 0.36], [0, 0.35]])], group); // prettier-ignore
  const pleats = Array.from({ length: 13 }, (_, i): Vec2 => [0.345 - i * 0.014 - (i % 2) * 0.05, 0.42 + i * 0.035]);
  p.mesh('rubber', [along([[0.3, 0.3], [0.368, 0.3], [0.368, 0.39], ...pleats, [0.145, 0.87], [0.145, 0.95], [0.1, 0.95]])], group); // prettier-ignore
  p.mesh('zinc', [along([[0.36, 0.33], [0.376, 0.33], [0.376, 0.365], [0.36, 0.365]]), along([[0.14, 0.89], [0.153, 0.89], [0.153, 0.93], [0.14, 0.93]])], group); // prettier-ignore
  p.mesh('black', [along([[0, 0.9], [0.1, 0.9], [0.1, Math.abs(end - joint)], [0, Math.abs(end - joint)]])], group); // prettier-ignore
  p.anchors.push([axle[0], axle[1] + 0.36, joint + side * 0.2], [axle[0], axle[1] + 0.1, end]);
}
export const leftshaft = (p: Part, moving: ElectricMoving) => driveShaft(p, moving, -1.6, -1.02, 1.5);
export const rightshaft = (p: Part, moving: ElectricMoving) => driveShaft(p, moving, -1.84, -2.74, -4.3);
