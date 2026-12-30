import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides } from '../shapes';

const { camX: X } = dims;
const [FRONT, BACK] = [4.12, -1.9];
const LENGTH = FRONT - BACK;
const MID = (FRONT + BACK) / 2;

/** Injection pumps hanging under the camshaft housing, one per injector, with the rack that sets the fuel. */
export function pumps(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<typeof p.add>) => p.addBank(bank, ...args);
    // Housing: a box around the camshaft, open on the side of the engine
    const box = Kit.poly([
      [-0.155, 2.43],
      [0.15, 2.43],
      [0.15, 2.66],
      [0.09, 2.73],
      [-0.155, 2.73],
      [-0.155, 2.7],
      [0.075, 2.7],
      [0.12, 2.65],
      [0.12, 2.46],
      [-0.155, 2.46],
    ]);
    const shape = Kit.ext(box, LENGTH - 0.03, { bevel: 0.006 });
    add('alu', Kit.at(s === 1 ? shape : shape.rotateY(Math.PI), s * X, 0, MID));
    add('alu', Kit.at(Kit.box(0.3, 0.29, 0.025, 0.006), s * X, 2.58, BACK));
    // Hinged lids, one for two cylinders
    for (let i = 0; i < 5; i++) {
      const z = 3.45 - i * 1.2;
      add('aluDark', Kit.at(Kit.box(0.014, 0.15, 1.06, 0.004), s * (X + 0.156), 2.555, z));
      add('zinc', ...bolts([-0.48, -0.16, 0.16, 0.48].flatMap((o) => [-0.055, 0.055].map((y): Vec3 => [s * (X + 0.163), 2.555 + y, z + o])), [s, 0, 0], 0.011)); // prettier-ignore
    }
    for (const z of dims.cylinders) {
      add('satin', Kit.at(Kit.box(0.17, 0.025, 0.2, 0), s * X, 2.418, z));
      add('zinc', ...bolts([[-0.06, -0.075], [0.06, -0.075], [-0.06, 0.075], [0.06, 0.075]].map(([a, b]): Vec3 => [s * X + a, 2.405, z + b]), [0, -1, 0], 0.012)); // prettier-ignore
      add('alu', Kit.at(Kit.lathe([[0, 2.1], [0.045, 2.1], [0.05, 2.11], [0.05, 2.2], [0.072, 2.22], [0.072, 2.405], [0, 2.405]], 14), s * X, 0, z)); // prettier-ignore
      add('zinc', Kit.at(Kit.hex(0.042, 0.05), s * X, 2.08, z));
      add('steel', Kit.at(Kit.cyl(0.022, 0.06, 'y', 10), s * X, 2.03, z));
      // Window on the plunger, and the toothed quadrant that the rack turns
      add('dark', Kit.at(Kit.box(0.012, 0.07, 0.05, 0), s * (X + 0.068), 2.35, z));
      add('brass', Kit.at(Kit.cyl(0.05, 0.022, 'y', 14), s * (X + 0.034), 2.262, z));
    }
    add('steel', Kit.at(Kit.cyl(0.011, 5.86, 'z', 10), s * (X + 0.092), 2.262, 1.1));
    for (const z of dims.cylinders)
      add('satin', Kit.at(Kit.box(0.03, 0.035, 0.05, 0), s * (X + 0.092), 2.262, z + 0.09));
    // Low-pressure supply rail behind the pumps, with a banjo at each one
    for (const z of [3.96, -1.86]) add('brass', Kit.at(Kit.hex(0.03, 0.04, 'z'), s * (X + 0.075), 2.16, z));
    add('copper', Kit.at(Kit.cyl(0.018, 5.8, 'z', 14), s * (X + 0.075), 2.16, 1.05));
    for (const z of dims.cylinders) add('brass', Kit.at(Kit.cyl(0.026, 0.024, 'z', 12), s * (X + 0.072), 2.16, z));
    p.anchors.push([s * X, 2.4, 1.05]);
  });
}
