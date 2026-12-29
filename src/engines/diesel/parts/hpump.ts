import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** High-pressure fuel pump. */
export function hpump(p: Part): void {
  const x = -dims.camX;
  const y = dims.camY;
  const z = -2.42;
  p.add(
    'alu',
    Kit.at(Kit.ext(Kit.rect(0.46, 0.4, 0.1), 0.05), x, 3.55, -2.25),
    Kit.at(Kit.box(0.34, 0.42, 0.3, 0.03), x, 3.56, z),
  );
  p.add('steel', Kit.at(Kit.cyl(0.05, 0.1, 'z', 20), x, y, -2.24));
  for (const [a, b] of [
    [-0.18, 0.13],
    [0.18, 0.13],
    [-0.18, -0.13],
    [0.18, -0.13],
  ])
    p.add(
      'zinc',
      Kit.bolt(0.028, 0.04).map((g) => Kit.at(g, x + a, 3.55 + b, -2.275, -Math.PI / 2)),
    );
  p.add(
    'satin',
    Kit.at(
      Kit.lathe(
        [
          [0.1, 0],
          [0.15, 0],
          [0.15, 0.06],
          [0.13, 0.08],
          [0.13, 0.2],
          [0.1, 0.24],
          [0, 0.24],
        ],
        32,
      ),
      x,
      3.76,
      z,
    ),
  );
  p.add(
    'forged',
    Kit.crease(
      Kit.at(
        Kit.lathe(
          [
            [0, 0],
            [0.09, 0],
            [0.09, 0.07],
            [0.075, 0.085],
            [0, 0.085],
          ],
          6,
        ),
        x,
        4.0,
        z,
      ),
      0.2,
    ),
  );
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    p.add('bolt', Kit.at(Kit.cyl(0.018, 0.025, 'y', 6, 0), x + Math.cos(a) * 0.112, 4.005, z + Math.sin(a) * 0.112));
  }
  p.add(
    'plastic',
    Kit.at(Kit.cyl(0.075, 0.18, 'x', 24), x - 0.26, 3.62, z),
    Kit.at(Kit.box(0.1, 0.12, 0.09), x - 0.33, 3.72, z),
  );
  p.add('satin', Kit.at(Kit.ring(0.07, 0.09, 0.04, 'x', 24), x - 0.185, 3.62, z));
  // Rail feed, return and low-pressure hoses
  p.add(
    'steel',
    Kit.tube(
      [
        [x + 0.13, 3.86, z],
        [0.0, 3.9, -2.44],
        [0.22, 4.04, -2.36],
        [0.46, 4.16, -2.1],
        [0.62, 4.14, -1.8],
        [0.66, 4.05, -1.64],
        [0.66, 3.92, -1.62],
      ],
      0.026,
      60,
      12,
    ),
  );
  p.add(
    'zinc',
    Kit.crease(
      Kit.at(
        Kit.lathe(
          [
            [0, -0.04],
            [0.045, -0.04],
            [0.045, 0.04],
            [0, 0.04],
          ],
          6,
          'x',
        ),
        x + 0.16,
        3.86,
        z,
      ),
      0.2,
    ),
    Kit.crease(
      Kit.at(
        Kit.lathe(
          [
            [0, 0],
            [0.05, 0],
            [0.05, 0.06],
            [0.03, 0.08],
            [0, 0.08],
          ],
          6,
        ),
        0.66,
        3.93,
        -1.62,
      ),
      0.2,
    ),
  );
  p.add(
    'rubber',
    Kit.tube(
      [
        [x - 0.1, 3.48, -2.55],
        [x - 0.1, 3.5, -2.72],
        [x - 0.24, 3.56, -2.84],
        [x - 0.42, 3.62, -2.72],
      ],
      0.036,
      26,
      12,
    ),
  );
  p.add('brass', Kit.at(Kit.cyl(0.034, 0.08, 'z', 16), x - 0.1, 3.48, -2.59));
  p.label('HP 2000 bar', 0.28, 0.07, [x, 3.6, -2.5725, 0, Math.PI, 0], {
    color: '#14171c',
    background: '#dfe3e8',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([x, 3.55, -2.23]);
}
