import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { TankMoving } from '../moving';

/** Torsional vibration damper: a heavy ring in silicone fluid, inside a finned steel case. */
export function damper(p: Part, moving: TankMoving): void {
  const spin = (moving.damper = new Group());
  p.content.add(spin);
  p.mesh(
    'olive',
    [
      Kit.at(
        Kit.lathe(
          [
            [0.16, -0.13],
            [0.5, -0.13],
            [0.62, -0.16],
            [0.72, -0.14],
            [0.72, 0.1],
            [0.68, 0.14],
            [0.52, 0.14],
            [0.48, 0.06],
            [0.24, 0.05],
            [0.22, 0.12],
            [0.16, 0.12],
          ],
          56,
          'z',
        ),
        0,
        0,
        4.05,
      ),
    ],
    spin,
  );
  p.mesh(
    'satin',
    [
      Kit.at(Kit.ring(0.12, 0.2, 0.3, 'z', 32), 0, 0, 4.02),
      Kit.at(Kit.ring(0.505, 0.665, 0.02, 'z', 48, 0.004), 0, 0, 4.192),
      Kit.at(Kit.cyl(0.13, 0.05, 'z', 28), 0, 0, 4.19),
    ],
    spin,
  );
  p.mesh(
    'zinc',
    [
      ...Kit.circle(12, 0.59).map(([x, y]) => Kit.at(Kit.hex(0.026, 0.03, 'z'), x, y, 4.215)),
      ...Kit.circle(8, 0.35).map(([x, y]) => Kit.at(Kit.hex(0.035, 0.05, 'z'), x, y, 4.12)),
      Kit.at(Kit.hex(0.085, 0.08, 'z'), 0, 0, 4.24),
    ],
    spin,
  );
  // Timing marks on the rim
  p.mesh(
    'yellow',
    Kit.circle(3, 0.7215, Math.PI / 4).map(([x, y], i) => Kit.at(Kit.box(0.006, 0.018, 0.16, 0.002), x, y, 4.0, 0, 0, Math.PI / 4 + (i * Math.PI * 2) / 3)), // prettier-ignore
    spin,
  );
  p.anchors.push([0.6, 0.4, 4.05]);
}
