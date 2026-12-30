import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import { PHASES } from '../layout';
import { boltsUp } from '../shapes';

const Y = 1.86;
const TOP = Y + 0.011;

/** Control board: computes the currents, and drives the switches of the power modules. */
export function controlboard(p: Part): void {
  const board = Kit.rect(1.8, 0.86, 0.04, 0, -0.04);
  for (const x of [-0.86, 0.86]) for (const z of [-0.35, 0.43]) Kit.hole(board, x, -z, 0.02);
  p.add('pcb', Kit.plan(board, Y - 0.011, TOP, { bevel: 0.002 }));
  const put = (finish: Finish, g: BufferGeometry, x: number, z: number, height: number) =>
    p.add(finish, Kit.at(g, x, TOP + height / 2, z));
  const chip = (x: number, z: number, w: number, d: number) => {
    put('dark', Kit.box(w, 0.022, d, 0.003), x, z, 0.028);
    const legs = Math.round(w / 0.022);
    for (let i = 0; i < legs; i++) put('zinc', Kit.box(0.008, 0.006, d + 0.034, 0), x + ((i + 0.5) / legs - 0.5) * w, z, 0.008); // prettier-ignore
  };
  // Processor with a frame of pins, and its memory
  chip(-0.1, 0.02, 0.2, 0.2);
  for (let i = 0; i < 9; i++) put('zinc', Kit.box(0.234, 0.006, 0.008, 0), -0.1, 0.02 + (i - 4) * 0.022, 0.008);
  chip(0.16, -0.03, 0.12, 0.08);
  chip(0.16, 0.1, 0.12, 0.08);
  put('zinc', Kit.box(0.09, 0.03, 0.04, 0.008), -0.3, 0.02, 0.03);
  // One driver per switch, each with its own small transformer
  for (const x of PHASES)
    for (const dx of [-0.13, 0.13]) {
      chip(x + dx, 0.27, 0.1, 0.06);
      put('black', Kit.box(0.13, 0.08, 0.09, 0.008), x + dx, 0.385, 0.08);
      put('copperwire', Kit.box(0.09, 0.05, 0.1, 0.01), x + dx, 0.385, 0.08);
      for (let i = 0; i < 4; i++) put(i % 2 ? 'bronze' : 'dark', Kit.box(0.02, 0.014, 0.034, 0.002), x + dx - 0.05 + i * 0.034, 0.19, 0.014); // prettier-ignore
    }
  // Capacitors, coils and rows of small parts of the power supply
  for (const [x, z] of [
    [0.42, -0.26],
    [0.55, -0.26],
    [0.42, -0.12],
    [0.55, -0.12],
  ] as const) {
    // prettier-ignore
    put('plastic', Kit.cyl(0.05, 0.02, 'y', 20), x, z, 0.02);
    put('satin', Kit.cyl(0.046, 0.12, 'y', 20), x, z, 0.14);
  }
  for (const z of [-0.26, -0.1]) put('dark', Kit.box(0.11, 0.06, 0.11, 0.014), 0.74, z, 0.06);
  for (let i = 0; i < 26; i++)
    put(i % 3 ? 'bronze' : 'dark', Kit.box(0.03, 0.012, 0.016, 0.002), -0.46 + (i % 13) * 0.05, i < 13 ? -0.12 : 0.13, 0.012); // prettier-ignore
  // Plug toward the car, and the smaller one of the position sensor
  put('black', Kit.box(0.5, 0.11, 0.13, 0.01), -0.55, -0.28, 0.11);
  for (let i = 0; i < 16; i++) put('brass', Kit.box(0.01, 0.05, 0.15, 0.001), -0.77 + i * 0.03, -0.28, 0.1);
  put('filter', Kit.box(0.2, 0.08, 0.08, 0.008), 0.08, -0.3, 0.08);
  for (const x of [-0.86, 0.86])
    for (const z of [-0.35, 0.43]) p.add('zinc', Kit.at(Kit.hex(0.03, 0.29), x, Y - 0.157, z), ...boltsUp([[x, z]], TOP, 0.018)); // prettier-ignore
  p.label('INV-3PH  REV C', 0.36, 0.05, [-0.62, TOP + 0.002, 0.03, -Math.PI / 2, 0, 0], {
    color: '#e8eee9',
    metalness: 0,
  });
  p.anchors.push([-0.1, TOP, 0.02], [0.6, TOP, 0.38]);
}
