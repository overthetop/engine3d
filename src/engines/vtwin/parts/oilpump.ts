import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { boltsOn } from '../shapes';

/** Oil pump and filter. */
export function oilpump(p: Part): void {
  const z = 1.13;
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0.14, -0.13],
          [0.33, -0.13],
          [0.345, -0.115],
          [0.345, 0.1],
          [0.14, 0.1],
          [0.14, -0.13],
        ],
        44,
        'z',
      ),
      0,
      0,
      z,
    ),
  );
  p.add('satin', Kit.at(Kit.gear(0.215, 8, 0.05, { bore: 0.135, depth: 0.05 }), 0, 0, z + 0.1));
  p.add('forged', Kit.at(Kit.ring(0.225, 0.29, 0.05, 'z', 40), 0, 0, z + 0.1));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.785;
    boltsOn(p, 'zinc', [[Math.cos(a) * 0.32, Math.sin(a) * 0.32]], z + 0.1, 1, 0.022);
  }
  p.add('alu', Kit.at(Kit.box(0.24, 0.2, 0.2), 0.36, -0.2, z - 0.02)); // outlet gallery
  // Filter mount on the front of the cases
  p.add(
    'case',
    Kit.at(Kit.cyl(0.24, 0.2, 'x', 36), 1.16, -0.22, 0.32),
    Kit.at(Kit.box(0.2, 0.3, 0.5, 0.03), 1.08, -0.22, 0.32),
  );
  p.add(
    'chrome',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.225, 0],
          [0.24, 0.02],
          [0.24, 0.5],
          [0.225, 0.55],
          [0.18, 0.575],
          [0, 0.58],
        ],
        48,
        'x',
      ),
      1.27,
      -0.22,
      0.32,
    ),
  );
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    p.add(
      'chrome',
      Kit.at(
        Kit.box(0.12, 0.022, 0.035, 0.006),
        1.75,
        -0.22 + Math.cos(a) * 0.236,
        0.32 + Math.sin(a) * 0.236,
        Math.PI / 2 - a,
      ),
    );
  }
  p.add('rubber', Kit.at(Kit.ring(0.2, 0.235, 0.025, 'x', 40), 1.268, -0.22, 0.32));
  for (const [dy, zz] of [
    [0.02, 0.6],
    [-0.12, 0.72],
  ])
    p.add(
      'satin',
      Kit.tube(
        [
          [1.1, -0.22 + dy, 0.5],
          [1.12, -0.24 + dy, zz + 0.06],
          [0.96, -0.3 + dy, zz + 0.24],
          [0.7, -0.26 + dy, zz + 0.32],
          [0.42, -0.2 + dy * 0.6, z - 0.02 + dy * 0.3],
        ],
        0.034,
        40,
        12,
      ),
    );
  p.anchors.push([0, 0, 1], [1.1, -0.22, 0.32]);
}
