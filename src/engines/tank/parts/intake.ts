import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { BANKS, inBank, sideOf, zsOf } from '../shapes';

/** Center of the manifold that runs along each bank, inside the V. */
const LOG = { up: 2.72, out: -1.04, r: 0.19 };

/** Intake manifolds in the V, the ducts from the cooler, and the horn that feeds both turbochargers. */
export function intake(p: Part): void {
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const [x, y] = inBank(LOG.up, LOG.out, side);
    const place = (up: number, out: number, z: number): Vec3 => [...inBank(up, out, side), z];
    const into: Vec3 = [side, -1, 0]; // from the manifold into the port
    for (const z of zsOf(bank)) {
      const flange = Kit.ext(Kit.rect(0.27, 0.46, 0.08), 0.045, { bevel: 0.009, curve: 4 }).rotateX(Math.PI / 2);
      p.add('alu', Kit.aim(flange, place(2.72, -0.594, z), into));
      p.add('alu', Kit.tube([place(2.72, -0.6, z), place(2.72, -0.72, z), place(2.72, -0.9, z)], 0.125, 5, 16));
      p.add('rubber', Kit.aim(Kit.ring(0.12, 0.15, 0.1, 'y', 16), place(2.72, -0.74, z), into));
      for (const s of [-1, 1]) {
        p.add('zinc', Kit.aim(Kit.ring(0.148, 0.158, 0.02, 'y', 16, 0), place(2.72, -0.74 + s * 0.03, z), into));
        for (const u of [-0.09, 0.09]) p.add('zinc', Kit.aim(Kit.hex(0.022, 0.035), place(2.72 + u, -0.63, z + s * 0.195), into)); // prettier-ignore
      }
      p.anchors.push(place(2.72, -0.9, z));
    }
    const middle = side * dims.stagger;
    p.add('alu', Kit.at(Kit.cyl(LOG.r, 5.7, 'z', 30, 0.05), x, y, middle));
    for (let i = 0; i < 7; i++) p.add('alu', Kit.at(Kit.ring(LOG.r - 0.01, LOG.r + 0.018, 0.035, 'z', 24, 0.005), x, y, middle - 2.7 + i * 0.9)); // prettier-ignore
    // From the front of the cooler
    p.add('alu', Kit.tube([[side * 0.3, 2.3, 2.95], [side * 0.36, 2.42, 3.05], [side * 0.7, 2.62, 3.04], [side * 1.0, y, 2.98], [x, y, 2.86]], 0.15, 24, 20)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.ring(0.15, 0.17, 0.05, 'z', 24), side * 0.3, 2.3, 2.95));
  }
  // Air horn between the turbochargers, with a flange for the hose from the air cleaner
  p.add(
    'alu',
    Kit.at(Kit.cyl(0.24, 0.9, 'x', 32, 0.02), 0, 2.3, -3.85),
    Kit.at(Kit.loft([{ y: 0, w: 0.46, d: 0.46, r: 0.2 }, { y: 0.35, w: 0.5, d: 0.5, r: 0.22 }, { y: 0.62, w: 0.72, d: 0.6, r: 0.28 }], { seg: 7 }), 0, 2.34, -3.85), // prettier-ignore
    Kit.at(
      Kit.loft(
        [
          { y: 0, w: 0.84, d: 0.72, r: 0.33 },
          { y: 0.05, w: 0.84, d: 0.72, r: 0.33 },
        ],
        { seg: 7 },
      ),
      0,
      2.95,
      -3.85,
    ),
  );
  p.add('dark', Kit.at(Kit.loft([{ y: 0, w: 0.62, d: 0.5, r: 0.24 }, { y: 0.004, w: 0.62, d: 0.5, r: 0.24 }], { seg: 7 }), 0, 3.001, -3.85)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(10, 1)) p.add('zinc', Kit.at(Kit.hex(0.022, 0.03), dx * 0.375, 3.015, -3.85 + dz * 0.315)); // prettier-ignore
  for (const s of [-1, 1]) p.add('rubber', Kit.at(Kit.ring(0.235, 0.268, 0.12, 'x', 30), s * 0.46, 2.3, -3.85));
}
