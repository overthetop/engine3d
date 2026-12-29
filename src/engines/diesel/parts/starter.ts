import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import type { Part } from '../../../modeling/part';

/** Starter motor. */
export function starter(p: Part, moving: DieselMoving): void {
  const x = -1.18;
  const y = 0.55;
  const z = -2.41;
  const spin = (moving.starter = new Group());
  spin.position.set(x, y, 0);
  p.content.add(spin);
  p.mesh(
    'steel',
    [
      Kit.at(Kit.gear(0.1, 10, 0.1, { bore: 0.02, depth: 0.04 }), 0, 0, z + 0.09),
      Kit.at(Kit.cyl(0.035, 0.24, 'z', 16), 0, 0, z + 0.1),
    ],
    spin,
  );
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.2],
          [0.13, -0.2],
          [0.18, -0.12],
          [0.2, 0.02],
          [0.2, 0.2],
          [0, 0.2],
        ],
        36,
        'z',
      ).rotateX(0),
      x,
      y,
      -2.05,
    ),
    Kit.at(Kit.ext(Kit.rect(0.6, 0.24, 0.11), 0.06), x, y + 0.12, -2.2),
  );
  for (const s of [-0.24, 0.24])
    p.add(
      'zinc',
      Kit.bolt(0.034, 0.05).map((g) => Kit.at(g, x + s, y + 0.12, -2.17, Math.PI / 2)),
    );
  p.add('gloss', Kit.at(Kit.cyl(0.19, 0.62, 'z', 40), x, y, -1.56));
  p.add(
    'zinc',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.03],
          [0.192, -0.03],
          [0.196, -0.01],
          [0.17, 0.05],
          [0.08, 0.075],
          [0, 0.075],
        ],
        36,
        'z',
      ),
      x,
      y,
      -1.24,
    ),
  );
  for (const s of [-1, 1]) p.add('bolt', Kit.at(Kit.cyl(0.022, 0.04, 'z', 6), x + s * 0.12, y + s * 0.08, -1.18));
  p.add('gloss', Kit.at(Kit.cyl(0.115, 0.4, 'z', 32), x - 0.06, y + 0.31, -1.86));
  p.add('plastic', Kit.at(Kit.cyl(0.1, 0.09, 'z', 28), x - 0.06, y + 0.31, -1.62));
  p.add(
    'copper',
    Kit.at(Kit.cyl(0.026, 0.1, 'z', 6), x - 0.1, y + 0.35, -1.54),
    Kit.at(Kit.cyl(0.026, 0.1, 'z', 6), x - 0.1, y + 0.26, -1.54),
    Kit.tube(
      [
        [x - 0.1, y + 0.26, -1.52],
        [x - 0.12, y + 0.2, -1.46],
        [x - 0.08, y + 0.16, -1.4],
      ],
      0.022,
      14,
      8,
    ),
  );
  p.add('red', Kit.at(Kit.ring(0.026, 0.045, 0.04, 'z', 16), x - 0.1, y + 0.35, -1.49));
  p.add(
    'rubber',
    Kit.tube(
      [
        [x - 0.1, y + 0.35, -1.47],
        [x - 0.12, y + 0.42, -1.3],
        [x - 0.04, y + 0.46, -1.0],
        [x + 0.02, y + 0.4, -0.6],
      ],
      0.034,
      26,
      12,
    ),
  );
  p.label(['12 V', '2.0 kW'], 0.22, 0.14, [x - 0.1915, y, -1.6, 0, -Math.PI / 2, 0], {
    background: '#c9ced4',
    color: '#14171c',
    metalness: 0.4,
  });
  p.anchors.push([x, y, -2.2]);
}
