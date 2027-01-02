import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { flipped, mirrored, slab } from '../shapes';
import { CASE, RAIL_Y } from './case';

/** The pan reaches under the damper housing at the front. */
const PAN = { front: 4.02, rear: CASE.rear, bottom: -1.75 };
const TOP = RAIL_Y - 0.008;
const LENGTH = PAN.front - PAN.rear;
const MIDDLE = (PAN.front + PAN.rear) / 2;

/** Aluminum oil pan, as long as crankcase and damper housing together. */
export function pan(p: Part): void {
  const wall: Vec2[] = [
    [0.66, PAN.bottom],
    [0.9, PAN.bottom + 0.1],
    [1.0, PAN.bottom + 0.34],
    [1.03, TOP - 0.14],
    [1.14, TOP - 0.09],
    [1.14, TOP],
    [0.96, TOP],
    [0.95, PAN.bottom + 0.36],
    [0.86, PAN.bottom + 0.14],
    [0.64, PAN.bottom + 0.055],
  ];
  const long = { bevel: 0.01 };
  for (const side of [1, -1]) {
    p.add('case', Kit.at(Kit.ext(Kit.poly(flipped(wall, side)), LENGTH, long), 0, 0, MIDDLE));
    for (let i = 0; i < 17; i++) p.add('zinc', Kit.at(Kit.hex(0.028, 0.045), side * 1.085, TOP - 0.115, 3.85 - i * 0.455)); // prettier-ignore
    for (let i = 0; i < 9; i++) p.add('case', Kit.at(slab(0.07, 0.62, 0.045), side * 1.005, -1.18, 3.55 - i * 0.85)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.box(0.17, 0.007, LENGTH - 0.02, 0), side * 1.05, TOP + 0.0035, MIDDLE));
  }
  p.add('case', Kit.at(Kit.box(1.34, 0.055, LENGTH, 0.01), 0, PAN.bottom + 0.0275, MIDDLE));
  const end = mirrored([[0.66, PAN.bottom], [0.9, PAN.bottom + 0.1], [1.0, PAN.bottom + 0.34], [1.03, TOP - 0.14], [1.14, TOP - 0.09], [1.14, TOP]]); // prettier-ignore
  for (const [z, d] of [[PAN.front, -0.03], [PAN.rear, 0.03]]) p.add('case', Kit.at(Kit.ext(Kit.poly(end), 0.06, { bevel: 0.012 }), 0, 0, z + d)); // prettier-ignore
  // Two covers in the bottom, each with its drain plug, and ribs between them
  for (const z of [2.9, -2.3]) {
    p.add('case', Kit.at(Kit.cyl(0.36, 0.05, 'y', 32), 0, PAN.bottom - 0.02, z));
    for (const [x, d] of Kit.circle(8, 0.31)) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035), x, PAN.bottom - 0.06, z + d));
    p.add('brass', Kit.at(Kit.hex(0.075, 0.07), 0, PAN.bottom - 0.075, z));
  }
  for (const x of [-0.45, 0, 0.45]) p.add('case', Kit.at(Kit.box(0.045, 0.05, 4.3, 0.01), x, PAN.bottom - 0.015, 0.3));
  // Feet on which the engine stands while it is out of the vehicle
  for (const side of [1, -1]) for (const z of [3.5, -3.1]) p.add('case', Kit.at(Kit.box(0.22, 0.12, 0.34, 0.02), side * 0.62, PAN.bottom - 0.03, z)); // prettier-ignore
  p.anchors.push([1.05, -1.1, 3.6], [-1.05, -1.1, 3.6], [1.05, -1.1, -3.2], [-1.05, -1.1, -3.2]);
}

/** Sheet with slots above the oil, and the tubes that lead oil along the pan. */
export function panbaffle(p: Part): void {
  const y = -0.84;
  const sheet = Kit.rect(1.84, 5.1, 0.05, 0, -0.5);
  for (const z of [2.375, 1.425, 0.475, -0.475, -1.425]) for (const x of [-0.5, 0, 0.5]) sheet.holes.push(Kit.rectPath(0.34, 0.3, 0.05, x, -z)); // prettier-ignore
  p.add('satin', Kit.plan(sheet, y - 0.012, y, { bevel: 0, curve: 3 }));
  for (const z of [1.9, 0.95, 0, -0.95]) p.add('satin', Kit.at(Kit.box(1.8, 0.1, 0.014, 0), 0, y - 0.055, z));
  for (const x of [-0.72, 0.72]) {
    p.add('satin', Kit.at(Kit.cyl(0.055, 6.2, 'z', 16), x, -1.24, 0.75));
    for (const z of [3.2, 0.6, -2]) p.add('zinc', Kit.at(slab(0.16, 0.14, 0.03), x, -1.24, z));
  }
  for (const [x, z] of [[0.86, 1.9], [-0.86, 1.9], [0.86, 0], [-0.86, 0], [0.86, -1.9], [-0.86, -1.9]]) p.add('zinc', Kit.at(Kit.hex(0.026, 0.03), x, y + 0.015, z)); // prettier-ignore
  p.anchors.push([0, y, 1.9], [0, y, -0.95]);
}

/** Cluster gear below the crankshaft's gear, and the gear of the pump. Together they turn it 1.327 times as fast. */
const CLUSTER = { large: { r: 0.72 * (29 / 77), teeth: 29 }, small: { r: 0.1, teeth: 20 }, pump: { r: 0.2, teeth: 40 } }; // prettier-ignore
const HUB: Vec2 = [0, -(GEARS.crank.r + CLUSTER.large.r)];
const DRIVE: Vec2 = [0.22, HUB[1] - Math.sqrt(0.3 ** 2 - 0.22 ** 2)];
/** Second shaft of the pump, beside the first. */
const IDLE: Vec2 = [DRIVE[0] - 0.283, DRIVE[1]];

/** Four gear pumps on two shafts: for oil pressure, oil level, scavenging and reserve. */
export function oilpump(p: Part, moving: TankMoving): void {
  const z = GEARS.z;
  const body = (z0: number, z1: number, grow = 0) => {
    const shape = Kit.poly(Kit.hull([[...DRIVE, 0.215 + grow], [...IDLE, 0.215 + grow], [-0.34, -1.0, 0.08 + grow], [0.42, -1.0, 0.08 + grow]], 0, 28)); // prettier-ignore
    Kit.hole(Kit.hole(shape, ...DRIVE, 0.159), ...IDLE, 0.159);
    return Kit.at(Kit.ext(shape, Math.abs(z1 - z0), { bevel: 0.012, curve: 14 }), 0, 0, (z0 + z1) / 2);
  };
  p.add('alu', body(-3.24, -2.84), body(-2.82, -2.7), body(-2.68, -2.36));
  const plate = (at: number, grow: number) => {
    const shape = Kit.poly(Kit.hull([[...DRIVE, 0.215 + grow], [...IDLE, 0.215 + grow], [-0.34, -1.0, 0.08 + grow], [0.42, -1.0, 0.08 + grow]], 0, 28)); // prettier-ignore
    return Kit.at(Kit.ext(shape, 0.02, { bevel: 0 }), 0, 0, at);
  };
  p.add('satin', plate(-3.25, 0.012), plate(-2.83, 0.012), plate(-2.69, 0.012), plate(-2.35, 0.012));
  // Two strainers below, and the relief valve on the side
  for (const at of [-3.04, -2.52]) {
    p.add('alu', Kit.at(slab(0.5, 0.14, 0.26), 0.08, -1.44, at));
    p.add('dark', Kit.at(Kit.box(0.42, 0.012, 0.2, 0), 0.08, -1.512, at));
    for (let i = 0; i < 6; i++) p.add('zinc', Kit.at(Kit.box(0.42, 0.006, 0.006, 0), 0.08, -1.52, at - 0.085 + i * 0.034)); // prettier-ignore
  }
  p.add('alu', Kit.at(Kit.cyl(0.085, 0.5, 'x', 20), -0.52, -1.08, -2.98));
  p.add('zinc', Kit.at(Kit.hex(0.09, 0.07, 'x'), -0.79, -1.08, -2.98));
  p.add('bolt', Kit.along(Kit.hull([[...DRIVE, 0.2], [...IDLE, 0.2], [-0.34, -1.0, 0.065], [0.42, -1.0, 0.065]]), 0.2).map(([x, y]) => Kit.at(Kit.hex(0.022, 0.03, 'z'), x, y, -2.325))); // prettier-ignore

  const shaft = (r: number, z0: number, z1: number) => Kit.at(Kit.cyl(r, Math.abs(z1 - z0), 'z', 16, 0.003), 0, 0, (z0 + z1) / 2); // prettier-ignore
  const cluster = turning(moving, p.addGroup(...HUB), 77 / 29);
  const down = -Math.PI / 2;
  const turn = Kit.meshed({ teeth: GEARS.crank.teeth }, CLUSTER.large.teeth, down);
  const wheel = ({ r, teeth }: { r: number; teeth: number }, at: number, width: number, angle: number, add = 0.009) =>
    Kit.at(Kit.gear(r + add, teeth, width, { bore: 0.04, depth: add * 2.2, bevel: 0 }), 0, 0, at, 0, 0, angle);
  p.mesh('forged', [wheel(CLUSTER.large, z, 0.12, turn, 0.016), wheel(CLUSTER.small, z + 0.12, 0.09, 0)], cluster);
  p.mesh('steel', [shaft(0.045, z - 0.1, -3.25)], cluster);
  const towards = Math.atan2(DRIVE[1] - HUB[1], DRIVE[0]);
  const drive = turning(moving, p.addGroup(...DRIVE), (-77 / 29) * (20 / 40));
  p.mesh('forged', [wheel(CLUSTER.pump, z + 0.12, 0.08, Kit.meshed({ teeth: 20 }, 40, towards))], drive);
  const idle = turning(moving, p.addGroup(...IDLE), (77 / 29) * (20 / 40));
  // The gears that pump are out of sight between the plates
  for (const group of [drive, idle]) p.mesh('steel', [shaft(0.055, z + 0.05, -2.33)], group);
  p.anchors.push([0.1, -1.2, -2.4], [0.1, -1.2, -3.3]);
}
