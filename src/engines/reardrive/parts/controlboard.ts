import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { brick, COLUMNS, inTray, POSTS, ROWS, TRAY } from '../layout';

const TOP = 0.421;
/** The board avoids the capacitor and the posts of the tray, which gives it its odd outline. */
const OUTLINE: readonly Vec2[] = [
  [-1.3, -0.7], [-1.18, -0.86], [-0.5, -0.86], [-0.42, -0.9], [0.62, -0.9], [0.7, -0.82], [0.7, 0.78], [0.6, 0.9],
  [0.1, 0.9], [0.02, 0.84], [-0.55, 0.84], [-0.68, 0.9], [-1.1, 0.9], [-1.3, 0.72], [-1.3, 0.3], [-1.24, 0.22], [-1.24, -0.2], [-1.3, -0.28],
]; // prettier-ignore
const HOLES: readonly Vec2[] = [[-1.2, -0.68], [-1.2, 0.68], [-0.3, 0.78], [-0.3, -0.8], [0.62, 0.7], [0.62, -0.78]]; // prettier-ignore

/** Middle of the resistors that empty the capacitor, in the tray. */
export const BLEEDER = { x: -0.34, z: 0.04 } as const;

/** Resistors on the control board that empty the capacitor after switching off. */
export function bleeder(p: Part): void {
  for (let i = 0; i < 24; i++) {
    const [x, z] = [BLEEDER.x + ((i % 4) - 1.5) * 0.058, BLEEDER.z + (Math.floor(i / 4) - 2.5) * 0.068];
    p.add('dark', inTray(Kit.at(brick(0.044, 0.014, 0.05), x, TOP + 0.008, z)));
    p.add('zinc', inTray(Kit.at(brick(0.05, 0.008, 0.044), x, TOP + 0.006, z)));
  }
  p.anchors.push([TRAY.x + BLEEDER.x, TRAY.y + BLEEDER.z, TRAY.z + TOP + 0.02]);
}

/** Soft pad that leads the heat of the resistors into the gear housing. */
export function gappad(p: Part): void {
  const high = TRAY.rim - 0.095 - TOP - 0.016;
  p.add('wirePink', inTray(Kit.at(Kit.box(0.26, high, 0.43, 0.004), BLEEDER.x, TOP + 0.016 + high / 2, BLEEDER.z)));
  p.anchors.push([TRAY.x + BLEEDER.x, TRAY.y + BLEEDER.z, TRAY.z + TRAY.rim - 0.1]);
}

/** Fuse that a small charge can open for good, between the bars of the phases. */
export function pyrofuse(p: Part): void {
  const z = (POSTS[1][1] + POSTS[2][1]) / 2;
  const at = (g: BufferGeometry, dz: number) => inTray(Kit.at(g, POSTS[1][0] - 0.028, TOP + 0.05, z + dz));
  p.add('black', at(Kit.cyl(0.042, 0.16, 'z', 28), 0));
  for (const side of [-1, 1]) {
    p.add('satin', at(Kit.cyl(0.032, 0.03, 'z', 24), side * 0.09));
    p.add('copper', at(Kit.at(brick(0.06, 0.05, 0.012), 0, -0.025, 0), side * 0.108));
  }
  p.add('satin', at(Kit.cyl(0.014, 0.03, 'y', 16), 0).translate(0, 0, 0.045));
  p.anchors.push([TRAY.x + POSTS[1][0], TRAY.y + z, TRAY.z + TOP + 0.09]);
}

/** Control board: computes the currents, and drives the switches of the power modules. */
export function controlboard(p: Part): void {
  const board = Kit.poly(OUTLINE);
  for (const [x, y] of HOLES) Kit.hole(board, x, y, 0.022);
  for (const [x, z] of POSTS) board.holes.push(Kit.rectPath(0.08, 0.17, 0.01, x - 0.028, -z));
  p.add('pcb', inTray(Kit.plan(board, TOP - 0.018, TOP, { bevel: 0.002 })));
  const put = (finish: Finish, g: BufferGeometry, x: number, z: number, height: number) =>
    p.add(finish, inTray(Kit.at(g, x, TOP + height / 2, z)));
  const chip = (x: number, z: number, w: number, d: number) => {
    put('dark', brick(w, 0.02, d), x, z, 0.026);
    const legs = Math.round(w / 0.02);
    for (let i = 0; i < legs; i++) put('zinc', brick(0.008, 0.006, d + 0.034), x + ((i + 0.5) / legs - 0.5) * w, z, 0.008); // prettier-ignore
  };
  // Processor with pins on all sides, its safety partner, memory and clock
  chip(-0.82, -0.05, 0.24, 0.24);
  for (let i = 0; i < 11; i++) put('zinc', brick(0.274, 0.006, 0.008), -0.82, -0.05 + (i - 5) * 0.02, 0.008);
  chip(-0.82, 0.24, 0.14, 0.09);
  chip(-0.55, 0.12, 0.09, 0.07);
  chip(-0.55, -0.05, 0.09, 0.07);
  put('polish', Kit.box(0.09, 0.026, 0.04, 0.008), -0.55, -0.2, 0.026);
  drivers(put, chip);
  supply(put);
  // Plug toward the car, and those of the sensors
  put('black', Kit.box(0.46, 0.12, 0.13, 0.01), -0.86, 0.74, 0.12);
  for (let i = 0; i < 15; i++) put('brass', brick(0.01, 0.05, 0.15), -1.06 + i * 0.03, 0.74, 0.1);
  for (const x of [-0.98, -0.76]) put('filter', Kit.box(0.17, 0.08, 0.08, 0.008), x, -0.76, 0.08);
  for (const [x, y] of HOLES) {
    p.add('zinc', inTray(Kit.at(Kit.hex(0.028, TOP - TRAY.floor - 0.02), x, (TOP + TRAY.floor) / 2 - 0.01, -y)));
    p.add('zinc', ...Kit.boltAt(0.02, 0.022, x, TOP, -y).map(inTray));
  }
  p.label('3DU INVERTER', 0.4, 0.06, [TRAY.x - 0.82, TRAY.y - 0.27, TRAY.z + TOP + 0.001, 0, 0, 0], {
    color: '#e8eee9',
    metalness: 0,
  });
  p.anchors.push([TRAY.x - 0.82, TRAY.y + 0.05, TRAY.z + TOP], [TRAY.x + 0.3, TRAY.y + 0.6, TRAY.z + TOP]);
}

type Put = (finish: Finish, g: BufferGeometry, x: number, z: number, height: number) => void;

/** One driver for every four modules, each with its own small transformer, beside the pins that come up through the board. */
function drivers(put: Put, chip: (x: number, z: number, w: number, d: number) => void): void {
  for (const row of ROWS)
    for (const column of Object.values(COLUMNS)) {
      const x = column - 0.09;
      chip(x, row - 0.1, 0.13, 0.08);
      put('black', Kit.box(0.13, 0.08, 0.1, 0.008), x, row + 0.12, 0.08);
      put('copperwire', Kit.box(0.09, 0.05, 0.11, 0.01), x, row + 0.12, 0.09);
      for (let i = 0; i < 6; i++) {
        put(i % 2 ? 'bronze' : 'dark', brick(0.034, 0.014, 0.018), x + 0.11, row - 0.23 + i * 0.09, 0.014);
        put('bronze', brick(0.018, 0.012, 0.03), x - 0.05 + i * 0.022, row + 0.01, 0.012);
      }
    }
}

/** Capacitors, coils and rows of small parts of the power supply. */
function supply(put: Put): void {
  for (const [x, z] of [
    [-1.12, 0.42],
    [-1.0, 0.42],
    [-1.12, 0.56],
    [-1.0, 0.56],
  ] as const) {
    put('plastic', Kit.cyl(0.05, 0.02, 'y', 20), x, z, 0.02); // prettier-ignore
    put('satin', Kit.cyl(0.046, 0.1, 'y', 20), x, z, 0.12);
  }
  for (const z of [0.42, 0.58]) put('dark', Kit.box(0.12, 0.06, 0.12, 0.014), -0.8, z, 0.06);
  put('black', Kit.box(0.16, 0.1, 0.18, 0.01), -0.45, 0.6, 0.1);
  put('copperwire', Kit.box(0.11, 0.06, 0.19, 0.01), -0.45, 0.6, 0.11);
  const inSlot = (x: number, z: number) => POSTS.some(([px, pz]) => Math.abs(x - px) < 0.07 && Math.abs(z - pz) < 0.1);
  for (let i = 0; i < 40; i++) {
    const [x, z] = [-1.14 + (i % 14) * 0.05, -0.5 + Math.floor(i / 14) * 0.05];
    if (!inSlot(x, z)) put(i % 3 ? 'bronze' : 'dark', brick(0.03, 0.012, 0.016), x, z, 0.012);
  }
}
