import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { TankMoving } from '../moving';

const Z = -3.62;

/** Flywheel with ring gear, and the splined coupling to the gearbox. */
export function flywheel(p: Part, moving: TankMoving): void {
  const spin = (moving.flywheel = new Group());
  p.content.add(spin);
  p.mesh(
    'forged',
    [
      Kit.at(
        Kit.lathe(
          [
            [0.2, -0.1],
            [0.9, -0.1],
            [0.96, -0.14],
            [1.13, -0.14],
            [1.16, -0.11],
            [1.16, 0.1],
            [0.98, 0.1],
            [0.92, 0.04],
            [0.46, 0.04],
            [0.4, 0.13],
            [0.2, 0.13],
            [0.2, -0.1],
          ],
          64,
          'z',
        ),
        0,
        0,
        Z,
      ),
    ],
    spin,
  );
  p.mesh('steel', [Kit.at(Kit.gear(1.27, 132, 0.13, { bore: 1.155, depth: 0.055 }), 0, 0, Z + 0.02)], spin);
  p.mesh(
    'satin',
    [
      Kit.at(Kit.ring(0.19, 0.5, 0.06, 'z', 44), 0, 0, Z - 0.13),
      Kit.at(Kit.ring(0.19, 0.3, 0.34, 'z', 40), 0, 0, Z - 0.3),
      // Splines that slide into the gearbox
      ...Kit.circle(24, 0.305).map(([x, y], i) =>
        Kit.at(Kit.box(0.03, 0.03, 0.3, 0.005), x, y, Z - 0.31, 0, 0, (i * Math.PI) / 12),
      ),
    ],
    spin,
  );
  p.mesh(
    'bolt',
    [
      ...Kit.circle(12, 0.41).map(([x, y]) => Kit.at(Kit.hex(0.04, 0.06, 'z'), x, y, Z - 0.19)),
      ...Kit.circle(16, 1.05).map(([x, y]) => Kit.at(Kit.hex(0.032, 0.05, 'z'), x, y, Z - 0.16)),
    ],
    spin,
  );
  p.mesh('dark', Kit.circle(8, 0.68).map(([x, y]) => Kit.at(Kit.cyl(0.07, 0.006, 'z', 20, 0), x, y, Z - 0.102)), spin); // prettier-ignore
  p.anchors.push([0.8, 0.8, Z]);
}
