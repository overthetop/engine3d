import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import type { Part } from '../../../modeling/part';

/** Starter. */
export function starter(p: Part, moving: VTwinMoving): void {
  const x = -2.3;
  const y = 0.74;
  p.add('chrome', Kit.at(Kit.cyl(0.19, 0.72, 'z', 48, 0.02), x, y, 0.12));
  p.add(
    'gloss',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.19, 0],
          [0.2, 0.015],
          [0.18, 0.07],
          [0.08, 0.1],
          [0, 0.1],
        ],
        40,
        'z',
      ),
      x,
      y,
      0.47,
    ),
  );
  p.add(
    'case',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.2],
          [0.13, -0.2],
          [0.17, -0.12],
          [0.2, 0],
          [0.2, 0.18],
          [0, 0.18],
        ],
        36,
        'z',
      ),
      x,
      y,
      -0.42,
    ),
  );
  p.add(
    'zinc',
    Kit.at(Kit.ring(0.188, 0.198, 0.03, 'z', 44), x, y, 0.42),
    Kit.at(Kit.ring(0.188, 0.198, 0.03, 'z', 44), x, y, -0.2),
  );
  p.add('chrome', Kit.at(Kit.cyl(0.1, 0.42, 'z', 32), x - 0.06, y + 0.29, -0.2));
  p.add('plastic', Kit.at(Kit.cyl(0.09, 0.08, 'z', 28), x - 0.06, y + 0.29, 0.05));
  p.add(
    'copper',
    Kit.at(Kit.cyl(0.025, 0.09, 'z', 6), x - 0.1, y + 0.32, 0.12),
    Kit.at(Kit.cyl(0.025, 0.09, 'z', 6), x - 0.02, y + 0.26, 0.12),
  );
  p.add('red', Kit.at(Kit.ring(0.024, 0.045, 0.05, 'z', 16), x - 0.1, y + 0.32, 0.16));
  p.add(
    'rubber',
    Kit.tube(
      [
        [x - 0.1, y + 0.32, 0.18],
        [x - 0.12, y + 0.34, 0.32],
        [x - 0.26, y + 0.24, 0.42],
        [x - 0.42, y + 0.02, 0.42],
      ],
      0.034,
      26,
      12,
    ),
  );
  for (const a of [0.5, 2.6])
    p.add('bolt', Kit.at(Kit.cyl(0.018, 1.06, 'z', 8), x + Math.cos(a) * 0.205, y + Math.sin(a) * 0.205, 0.0));
  const spin = (moving.pinion = new Group());
  spin.position.set(x, y, 0);
  p.content.add(spin);
  p.mesh(
    'steel',
    [
      Kit.at(Kit.gear(0.1, 11, 0.09, { bore: 0.02, depth: 0.035 }), 0, 0, -0.76),
      Kit.at(Kit.cyl(0.035, 0.26, 'z', 16), 0, 0, -0.7),
    ],
    spin,
  );
  p.anchors.push([x, y, -0.5]);
}
