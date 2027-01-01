/* What the inverter does its work with: capacitor, power module, bars, boards. */
import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { LEVEL, MODULE, PHASES, TERMINAL_Z, TERMINALS } from '../layout';

const [MX, MZ] = MODULE;
/** z of the terminals: phases toward the motor, direct current at the other end. */
const FRONT = MZ + 0.42;
const BACK = MZ - 0.42;
const BAR_Z = TERMINAL_Z + 0.05;

/** Intermediate circuit capacitor C25, in the floor of the tray. */
export function capacitor(p: Part): void {
  const row = (y: number, w: number, d: number) => ({ y, w, d, r: 0.05, x: MX, z: MZ });
  const y = LEVEL.capacitor;
  p.add('black', Kit.loft([row(y, 0.98, 0.74), row(y + 0.17, 0.98, 0.74), row(y + 0.19, 0.94, 0.7)]));
  for (let i = 0; i < 6; i++)
    p.add('black', Kit.at(Kit.box(0.03, 0.15, 0.02, 0.004), MX - 0.4 + i * 0.16, y + 0.09, MZ + 0.372));
  p.label(['C25', '475 V DC'], 0.42, 0.2, [MX, y + 0.192, MZ, -Math.PI / 2, 0, 0], {
    color: '#d8dde3',
    metalness: 0.1,
  });
  // Flat terminals that rise behind the cooler to the module, one pair for each phase
  for (const x of PHASES)
    for (const dx of [-0.08, 0.08]) {
      const path: Vec3[] = [[x + dx, y + 0.1, MZ - 0.36], [x + dx, y + 0.1, BACK - 0.1], [x + dx, LEVEL.bars - 0.03, BACK - 0.1], [x + dx, LEVEL.bars - 0.012, BACK - 0.02]]; // prettier-ignore
      p.add('copper', Kit.bar(path, 0.12, 0.014, (i) => (i === 0 || i === 3 ? [0, 1, 0] : i === 1 ? [0, 1, 1] : [0, 0, 1]))); // prettier-ignore
    }
  p.anchors.push([MX, y + 0.19, MZ], [MX + 0.49, y + 0.1, MZ]);
}

/** Resistor that empties the capacitor after switching off. */
export function bleeder(p: Part): void {
  const [x, y, z] = [0.88, 1.575, 0.85];
  p.add('aluDark', Kit.at(Kit.box(0.16, 0.06, 0.42, 0.01), x, y, z));
  for (let i = 0; i < 6; i++)
    p.add('aluDark', Kit.at(Kit.box(0.16, 0.03, 0.03, 0.004), x, y + 0.04, z - 0.16 + i * 0.064));
  for (const [dx, color] of [[-0.03, 'red'], [0.03, 'black']] as const) // prettier-ignore
    p.add(color, Kit.tube([[x + dx, y, z - 0.2], [x + dx, y + 0.03, z - 0.32], [x + dx - 0.05, 1.7, 0.42], [x + dx - 0.08, 1.74, 0.3]], 0.013, 20, 6)); // prettier-ignore
  p.anchors.push([x, y + 0.06, z]);
}

/** Power module A37: six switches in one block, two for each phase. */
export function powermodules(p: Part): void {
  const base = LEVEL.module;
  p.add('copper', Kit.at(Kit.box(1.1, 0.03, 0.74, 0.006), MX, base + 0.016, MZ));
  const frame = Kit.rect(1.06, 0.7, 0.04, MX, -MZ);
  for (const x of PHASES) frame.holes.push(Kit.rectPath(0.3, 0.52, 0.02, x, -MZ));
  p.add('black', Kit.plan(frame, base + 0.03, base + 0.085, { bevel: 0.006 }));
  for (const x of PHASES) {
    p.add('porcelain', Kit.at(Kit.box(0.3, 0.008, 0.52, 0.001), x, base + 0.036, MZ));
    for (const dz of [-0.13, 0.13]) {
      p.add('copper', Kit.at(Kit.box(0.27, 0.004, 0.22, 0.001), x, base + 0.042, MZ + dz));
      for (let i = 0; i < 3; i++)
        p.add('ringB', Kit.at(Kit.box(0.06, 0.008, 0.08, 0.002), x - 0.085 + i * 0.085, base + 0.048, MZ + dz));
    }
    p.add('bronze', Kit.at(Kit.box(0.03, 0.014, 0.04, 0.002), x, base + 0.048, MZ)); // temperature sensor
    for (const dx of [-0.08, 0.08]) p.add('copper', Kit.at(Kit.box(0.12, 0.016, 0.14, 0.003), x + dx, LEVEL.bars - 0.028, BACK + 0.03)); // prettier-ignore
    p.add('copper', Kit.at(Kit.box(0.17, 0.02, 0.16, 0.004), x, LEVEL.bars - 0.03, FRONT - 0.03));
    for (let i = 0; i < 6; i++)
      for (const dx of [-0.165, 0.165])
        p.add('brass', Kit.at(Kit.box(0.01, 0.1, 0.01, 0), x + dx, base + 0.12, MZ - 0.19 + i * 0.075));
  }
  const corners: Vec2[] = [-0.52, 0.52].flatMap((dx) => [-0.33, 0.33].map((dz): Vec2 => [MX + dx, MZ + dz]));
  p.add('zinc', Kit.boltsUp(corners, base + 0.085, 0.018));
  p.anchors.push([MX, base + 0.08, MZ], [MX + 0.5, base + 0.08, MZ]);
}

/** Three bars in a black carrier that lead the phases down into the motor. */
export function busbars(p: Part): void {
  const y = LEVEL.bars;
  PHASES.forEach((x, i) => {
    const [lead, foot] = TERMINALS[i];
    const path: Vec3[] = [
      [x, y, FRONT - 0.1], [x, y, FRONT + 0.3], [x + (lead - x) * 0.12, y, FRONT + 0.36],
      [lead + (x - lead) * 0.12, y, FRONT + 0.66], [lead, y, FRONT + 0.72],
      [lead, y, BAR_Z - 0.03], [lead, y - 0.03, BAR_Z], [lead, foot - 0.08, BAR_Z],
    ]; // prettier-ignore
    p.add('copper', Kit.bar(path, 0.15, 0.03, (k) => (k < 5 ? [0, 1, 0] : k === 5 ? [0, 0.9, 0.4] : k === 6 ? [0, 0.4, 0.9] : [0, 0, 1]))); // prettier-ignore
    // Coated where the bar passes the metal of both housings
    p.add('black', Kit.at(Kit.box(0.175, 0.5, 0.055, 0.01), lead, 1.5, BAR_Z));
  });
  const carrier = Kit.rect(0.84, 0.62, 0.05, -0.46, -0.98);
  carrier.holes.push(Kit.rectPath(0.3, 0.16, 0.03, -0.4, -0.98));
  p.add('black', Kit.plan(carrier, y - 0.1, y - 0.017, { bevel: 0.01 }));
  for (const [x, z] of [
    [-0.82, 0.74],
    [-0.1, 0.74],
    [-0.82, 1.2],
    [-0.1, 1.2],
  ] as const) {
    // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.05, y - 0.1 - 1.545, 'y', 16), x, (y - 0.1 + 1.545) / 2, z));
    p.add('zinc', Kit.boltsUp([[x, z]], y - 0.017, 0.022));
  }
  for (let i = 0; i < 4; i++) p.add('black', Kit.at(Kit.box(0.02, 0.1, 0.5, 0.004), -0.86 + i * 0.26, y - 0.14, 0.98));
  p.add('zinc', Kit.boltsUp(PHASES.map((x) => [x, FRONT - 0.03]), y + 0.016, 0.022)); // prettier-ignore
  p.anchors.push([-0.3, y, 0.6], [-0.54, 1.5, BAR_Z]);
}

/** Current sensors: a ring around each bar. */
export function currentsensors(p: Part): void {
  const y = LEVEL.bars;
  for (const x of PHASES) {
    const frame = Kit.rect(0.28, 0.17, 0.02, x, y);
    frame.holes.push(Kit.rectPath(0.17, 0.045, 0.01, x, y));
    p.add('black', Kit.at(Kit.ext(frame, 0.1, { bevel: 0.008 }), 0, 0, FRONT + 0.16));
    p.add('red', Kit.at(Kit.box(0.06, 0.01, 0.05, 0.002), x, y + 0.088, FRONT + 0.16));
    for (const dx of [-0.03, 0, 0.03])
      p.add('brass', Kit.at(Kit.box(0.008, 0.03, 0.008, 0), x + dx, y + 0.095, FRONT + 0.12));
  }
  p.anchors.push([PHASES[1], y + 0.09, FRONT + 0.16]);
}

/** Places small pieces on the top of a board. */
function populate(p: Part, top: number) {
  const put = (finish: Finish, g: BufferGeometry, x: number, z: number, height: number) =>
    p.add(finish, Kit.at(g, x, top + height / 2, z));
  const chip = (x: number, z: number, w: number, d: number) => {
    put('dark', Kit.box(w, 0.022, d, 0.003), x, z, 0.028);
    const legs = Math.round(w / 0.022);
    for (let i = 0; i < legs; i++) put('zinc', Kit.box(0.008, 0.006, d + 0.034, 0), x + ((i + 0.5) / legs - 0.5) * w, z, 0.008); // prettier-ignore
  };
  /** Rows of resistors and small capacitors. */
  const rows = (x: number, z: number, count: number, perRow: number) => {
    for (let i = 0; i < count; i++)
      put(i % 3 ? 'bronze' : 'dark', Kit.box(0.03, 0.012, 0.016, 0), x + (i % perRow) * 0.05, z + Math.floor(i / perRow) * 0.04, 0.012); // prettier-ignore
  };
  return { put, chip, rows };
}

/** Driver board: closes and opens the switches of the power module. */
export function driverboard(p: Part): void {
  const y = LEVEL.driver;
  const board = Kit.rect(1.3, 0.96, 0.04, MX, 0.12);
  p.add('pcb', Kit.plan(board, y - 0.01, y + 0.01, { bevel: 0.002 }));
  const { put, chip, rows } = populate(p, y + 0.01);
  for (const x of PHASES)
    for (const dx of [-0.085, 0.085]) {
      chip(x + dx, -0.06, 0.08, 0.05);
      put('black', Kit.box(0.1, 0.026, 0.08, 0.005), x + dx, 0.05, 0.028);
      rows(x + dx - 0.04, -0.17, 4, 2);
      rows(x + dx - 0.04, -0.34, 4, 2);
    }
  for (const [x, z] of [[-0.9, -0.55], [0.3, -0.55], [-0.9, 0.34], [0.3, 0.34]] as const) p.add('zinc', Kit.boltsUp([[x, z]], y + 0.01, 0.016)); // prettier-ignore
  p.anchors.push([MX, y + 0.02, 0.1], [0.3, y + 0.02, -0.4]);
}

/** Tall plug between the two boards, through a window in the metal sheet. */
export function boardlink(p: Part): void {
  const [x, z] = [-0.55, 0.3];
  p.add('black', Kit.at(Kit.box(0.28, 0.08, 0.08, 0.006), x, LEVEL.driver + 0.052, z));
  for (let i = 0; i < 12; i++)
    for (const dz of [-0.02, 0.02]) p.add('brass', Kit.at(Kit.box(0.006, 0.13, 0.006, 0), x - 0.12 + i * 0.022, LEVEL.driver + 0.06, z + dz)); // prettier-ignore
  p.anchors.push([x, LEVEL.driver + 0.06, z + 0.04]);
}

/** Control board J841: reads the sensors and decides what the switches do. */
export function controlboard(p: Part): void {
  const y = LEVEL.control;
  const outline: Vec2[] = [[-0.9, -0.42], [0.1, -0.42], [0.2, -0.3], [0.9, -0.3], [0.9, 0.92], [-0.4, 0.92], [-0.4, 0.6], [-0.9, 0.5]]; // prettier-ignore
  p.add('pcb', Kit.plan(Kit.poly(outline), y - 0.01, y + 0.01, { bevel: 0.002 }));
  const { put, chip, rows } = populate(p, y + 0.01);
  // Processor with a frame of pins, and its memory
  chip(0.1, -0.35, 0.2, 0.2);
  for (let i = 0; i < 9; i++) put('zinc', Kit.box(0.234, 0.006, 0.008, 0), 0.1, -0.35 + (i - 4) * 0.022, 0.008);
  chip(0.38, -0.4, 0.12, 0.08);
  chip(0.38, -0.27, 0.12, 0.08);
  chip(-0.25, -0.1, 0.14, 0.1);
  chip(0.62, -0.05, 0.16, 0.1);
  put('zinc', Kit.box(0.09, 0.03, 0.04, 0.008), -0.1, -0.35, 0.03);
  for (const [x, z] of [
    [0.62, -0.75],
    [0.74, -0.75],
    [0.62, -0.62],
    [0.74, -0.62],
  ] as const) {
    // prettier-ignore
    put('plastic', Kit.cyl(0.05, 0.016, 'y', 20), x, z, 0.016);
    put('satin', Kit.cyl(0.046, 0.07, 'y', 20), x, z, 0.085);
  }
  for (const z of [-0.5, -0.36]) put('dark', Kit.box(0.11, 0.05, 0.11, 0.012), 0.72, z, 0.05);
  for (const [x, z] of [[-0.3, -0.7], [-0.3, 0.1], [0.1, 0.08], [-0.75, -0.3], [0.1, -0.62], [-0.75, 0.05]] as const) rows(x, z, 12, 6); // prettier-ignore
  put('black', Kit.box(0.5, 0.08, 0.13, 0.01), 0.1, 0.22, 0.08); // toward the plug for the car
  put('filter', Kit.box(0.2, 0.06, 0.08, 0.008), -0.55, -0.4, 0.06); // position sensor
  for (const [x, z] of [[-0.84, 0.36], [0.84, 0.24], [0.84, -0.86], [-0.34, -0.86]] as const) p.add('zinc', Kit.boltsUp([[x, z]], y + 0.01, 0.018)); // prettier-ignore
  p.anchors.push([0.1, y + 0.03, -0.35], [0.7, y + 0.05, -0.7]);
}

/** Filter against electric noise, between the battery socket and the capacitor. */
export function filterboard(p: Part): void {
  const y = 1.7;
  p.add('pcb', Kit.plan(Kit.rect(0.5, 1.24, 0.03, 0.66, 0.34), y - 0.01, y + 0.01, { bevel: 0.002 }));
  const { put, rows } = populate(p, y + 0.01);
  for (const [x, z, w, d] of [
    [0.56, 0.12, 0.16, 0.2],
    [0.77, 0.12, 0.16, 0.2],
    [0.56, -0.12, 0.16, 0.2],
    [0.56, -0.36, 0.16, 0.2],
  ] as const)
    // prettier-ignore
    put('filter', Kit.box(w, 0.24, d, 0.012), x, z, 0.24);
  put('wireBlue', Kit.box(0.16, 0.24, 0.2, 0.012), 0.77, -0.12, 0.24);
  put('wireBlue', Kit.box(0.1, 0.08, 0.07, 0.01), 0.79, -0.32, 0.08);
  // Ring of iron around both bars, which holds back fast changes of the current
  put('dark', Kit.box(0.3, 0.2, 0.26, 0.03), 0.64, -0.72, 0.2);
  rows(0.5, -0.92, 8, 4);
  // Bars from here to the capacitor
  for (const [i, color] of (['red', 'black'] as const).entries()) {
    const z = -0.62 - i * 0.12;
    p.add('copper', Kit.bar([[0.5, 1.8, z], [0.34, 1.8, z], [0.22, 1.66, z], [0.12, 1.66, z + 0.12 + i * 0.06]], 0.09, 0.02, (k) => (k === 2 ? [0.6, 0.8, 0] : [0, 1, 0]))); // prettier-ignore
    p.add(color, Kit.at(Kit.box(0.05, 0.04, 0.11, 0.006), 0.42, 1.8, z));
  }
  p.anchors.push([0.66, y + 0.25, 0], [0.64, y + 0.2, -0.72]);
}
