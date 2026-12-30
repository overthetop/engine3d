import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { PHASES } from '../layout';

const Z = -0.72;

/** Film capacitor between the battery and the power modules, and the filter for electric noise. */
export function capacitor(p: Part): void {
  const rows = (y: number, w: number, d: number) => ({ y, w, d, r: 0.05, x: -0.12, z: Z });
  p.add('black', Kit.loft([rows(1.55, 1.44, 0.54), rows(1.9, 1.44, 0.54), rows(1.92, 1.4, 0.5)]));
  for (let i = 0; i < 8; i++)
    p.add('black', Kit.at(Kit.box(0.03, 0.3, 0.02, 0.004), -0.74 + i * 0.176, 1.72, Z + 0.272));
  p.label(['500 µF', '450 V DC'], 0.52, 0.24, [-0.2, 1.922, Z, -Math.PI / 2, 0, 0], {
    color: '#d8dde3',
    metalness: 0.1,
  });
  // Flat terminals, one pair for each module
  for (const x of PHASES) {
    for (const dx of [-0.12, 0.12]) p.add('copper', Kit.at(Kit.box(0.15, 0.016, 0.22, 0.003), x + dx, 1.67, -0.38));
    p.add('zinc', Kit.boltsUp([[x - 0.12, -0.36], [x + 0.12, -0.36]], 1.678, 0.026)); // prettier-ignore
  }
  // Input from the battery through two ferrite rings
  for (const [i, z] of [-0.9, -0.6].entries()) {
    p.add('copper', Kit.at(Kit.box(0.42, 0.024, 0.13, 0.004), 0.76, 1.75, z));
    p.add('dark', Kit.at(Kit.ring(0.07, 0.125, 0.12, 'x', 32), 0.78, 1.75, z));
    p.add(i ? 'red' : 'plastic', Kit.at(Kit.box(0.05, 0.08, 0.15, 0.008), 0.66, 1.75, z));
  }
  // Chain of resistors across both terminals, which measures the voltage
  p.add('pcb', Kit.at(Kit.box(0.09, 0.014, 0.44, 0.002), 0.66, 1.797, -0.75));
  for (let i = 0; i < 6; i++) p.add('dark', Kit.at(Kit.box(0.034, 0.016, 0.044, 0.002), 0.66, 1.811, -0.9 + i * 0.06));
  for (const x of [-0.72, 0.48]) {
    p.add('black', Kit.at(Kit.cyl(0.06, 0.06, 'y', 24), x, 1.58, Z - 0.31));
    p.add('zinc', Kit.boltsUp([[x, Z - 0.31]], 1.61, 0.024));
  }
  p.anchors.push([-0.1, 1.9, Z], [0.78, 1.8, -0.75]);
}
