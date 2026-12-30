import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { PHASES } from '../layout';

const BASE = 1.55;
const Z = 0.04;

/** Three power modules, one per phase, each with a pair of fast silicon carbide switches. */
export function powermodules(p: Part): void {
  for (const x of PHASES) {
    p.add('copper', Kit.at(Kit.box(0.54, 0.035, 0.76, 0.006), x, BASE + 0.018, Z));
    p.add(
      'black',
      Kit.loft([
        { y: BASE + 0.035, w: 0.5, d: 0.66, r: 0.04, x, z: Z },
        { y: BASE + 0.11, w: 0.5, d: 0.66, r: 0.04, x, z: Z },
        { y: BASE + 0.13, w: 0.47, d: 0.63, r: 0.03, x, z: Z },
      ]),
    );
    // Openings that show the chips below a layer of clear gel
    for (const [dx, dz] of [
      [-0.11, -0.13],
      [0.11, -0.13],
      [-0.11, 0.13],
      [0.11, 0.13],
    ] as const) {
      // prettier-ignore
      p.add('porcelain', Kit.at(Kit.box(0.17, 0.006, 0.2, 0.002), x + dx, BASE + 0.132, Z + dz));
      for (const side of [-1, 1])
        p.add('ringB', Kit.at(Kit.box(0.055, 0.008, 0.075, 0.002), x + dx + side * 0.04, BASE + 0.138, Z + dz));
    }
    // Temperature sensor between the chips
    p.add('bronze', Kit.at(Kit.box(0.034, 0.014, 0.05, 0.002), x, BASE + 0.136, Z));
    // Direct-current terminals toward the capacitor, the phase toward the motor, control pins on top
    for (const dx of [-0.12, 0.12])
      p.add('copper', Kit.at(Kit.box(0.17, 0.02, 0.16, 0.004), x + dx, BASE + 0.1, -0.35));
    p.add('copper', Kit.at(Kit.box(0.2, 0.024, 0.24, 0.004), x, BASE + 0.12, 0.46));
    p.add('black', Kit.at(Kit.box(0.22, 0.1, 0.12, 0.01), x, BASE + 0.05, 0.47));
    for (let i = 0; i < 7; i++)
      for (const dx of [-0.225, 0.225])
        p.add('brass', Kit.at(Kit.box(0.012, 0.22, 0.012, 0.001), x + dx, BASE + 0.22, Z - 0.21 + i * 0.07));
    const corners: Vec2[] = [-0.235, 0.235].flatMap((dx) => [-0.345, 0.345].map((dz): Vec2 => [x + dx, Z + dz]));
    p.add('zinc', Kit.boltsUp(corners, BASE + 0.035, 0.018));
  }
  p.anchors.push([0.6, BASE + 0.13, 0.04], [0, BASE + 0.13, 0.04]);
}
