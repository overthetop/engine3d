import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

/** EGR cooler and valve. */
export function egr(p: Part): void {
  const x = -0.95;
  const y = 2.28;
  p.add('polish', Kit.at(Kit.box(0.34, 0.34, 1.7, 0.03), x, y, 0.1));
  for (let i = 0; i < 9; i++) p.add('polish', Kit.at(Kit.box(0.365, 0.365, 0.035, 0.01), x, y, 0.78 - i * 0.17));
  for (const z of [0.97, -0.77])
    p.add('satin', Kit.at(Kit.ext(Kit.rect(0.42, 0.42, 0.09), 0.04, { bevel: 0.008 }), x, y, z));
  for (const z of [1.0, -0.8])
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        p.add(
          'zinc',
          Kit.bolt(0.024, 0.034).map((g) =>
            Kit.at(g, x + a * 0.165, y + b * 0.165, z, z > 0 ? Math.PI / 2 : -Math.PI / 2),
          ),
        );
  // Hot feed from the front of the manifold, with expansion bellows
  p.add(
    'blued',
    Kit.tube(
      [
        [x, y, 1.0],
        [x, y, 1.22],
        [-0.98, 2.36, 1.42],
        [-1.02, 2.6, 1.56],
        [-1.05, 2.86, 1.56],
      ],
      0.082,
      34,
      18,
    ),
  );
  for (let i = 0; i < 6; i++) p.add('blued', Kit.at(Kit.torus(0.084, 0.017, 'z', 28, 8), x, y, 1.05 + i * 0.035));
  p.add('forged', Kit.at(Kit.cyl(0.13, 0.045, 'y', 28), -1.05, 2.86, 1.56));
  // Valve and electric actuator
  p.add('alu', Kit.at(Kit.box(0.32, 0.34, 0.36, 0.03), x, y, -0.98));
  p.add(
    'plastic',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.13, 0],
          [0.14, 0.02],
          [0.14, 0.2],
          [0.12, 0.23],
          [0, 0.23],
        ],
        28,
        'x',
      ).rotateY(Math.PI),
      x - 0.15,
      y,
      -0.98,
    ),
    Kit.at(Kit.box(0.1, 0.14, 0.1), x - 0.28, y + 0.15, -0.98),
  );
  p.add(
    'satin',
    Kit.tube(
      [
        [x, y, -1.14],
        [x, y, -1.5],
        [-0.93, y, -2.0],
        [-0.78, 2.24, -2.4],
        [-0.4, 2.2, -2.5],
        [0.3, 2.2, -2.5],
        [0.8, 2.24, -2.42],
        [1.08, 2.32, -2.12],
        [1.18, 2.42, -1.75],
        [1.2, 2.56, -1.6],
      ],
      0.07,
      80,
      16,
    ),
  );
  p.add('zinc', Kit.at(Kit.ring(0.068, 0.092, 0.05, 'z', 28), x, y, -1.2));
  // Coolant hoses
  for (const [zz, s] of [
    [0.7, 1],
    [-0.55, -1],
  ]) {
    p.add('alu', Kit.at(Kit.cyl(0.05, 0.12, 'y', 18), x, y - 0.21, zz));
    p.add(
      'rubber',
      Kit.tube(
        [
          [x, y - 0.24, zz],
          [x, y - 0.4, zz],
          [x + 0.1, y - 0.52, zz + s * 0.06],
          [-0.66, y - 0.54, zz + s * 0.1],
        ],
        0.058,
        22,
        14,
      ),
    );
    p.add('zinc', Kit.at(Kit.ring(0.057, 0.067, 0.028, 'y', 22), x, y - 0.29, zz));
  }
  p.anchors.push([x, y, 1.2], [x, y, -1.2]);
}
