import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { brick } from '../layout';

const { stackZ } = dims;
const NOZZLES = 18;

/** Two plastic rings that catch the oil from the stator's channels and spray it onto the ends of the windings. */
export function oilrings(p: Part): void {
  for (const side of [-1, 1]) {
    const turn = side < 0 ? Math.PI : 0;
    const ring = Kit.lathe(
      [
        [1.085, stackZ + 0.004],
        [1.122, stackZ + 0.004],
        [1.126, stackZ + 0.01],
        [1.126, stackZ + 0.24],
        [1.12, stackZ + 0.25],
        [1.095, stackZ + 0.25],
        [1.095, stackZ + 0.05],
        [1.085, stackZ + 0.05],
        [1.085, stackZ + 0.004],
      ],
      96,
      'z',
    );
    p.add('nylon', Kit.at(ring, 0, 0, 0, turn));
    for (let i = 0; i < NOZZLES; i++) {
      const a = ((i + 0.5) / NOZZLES) * Math.PI * 2;
      const place = (g: ReturnType<typeof Kit.box>) => g.rotateZ(a);
      p.add('nylon', place(Kit.at(brick(0.02, 0.09, 0.09), 1.09, 0, side * (stackZ + 0.15))));
      p.add('dark', place(Kit.at(Kit.cyl(0.013, 0.006, 'x', 10, 0), 1.0785, 0, side * (stackZ + 0.15))));
      p.add('nylon', place(Kit.at(brick(0.012, 0.025, 0.2), 1.128, 0.12, side * (stackZ + 0.13))));
    }
    p.add('rubber', Kit.at(Kit.torus(1.105, 0.01, 'z', 80, 6), 0, 0, side * (stackZ + 0.003)));
  }
  p.anchors.push([-0.78, 0.78, stackZ + 0.15], [-0.78, 0.78, -stackZ - 0.15]);
}
