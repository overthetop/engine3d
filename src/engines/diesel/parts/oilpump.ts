import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

/** Oil pump and pickup. */
export function oilpump(p: Part): void {
  const y = -0.6;
  const z = 1;
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.09],
          [0.2, -0.09],
          [0.215, -0.075],
          [0.215, 0.04],
          [0, 0.04],
        ],
        40,
        'z',
      ),
      0,
      y,
      z,
    ),
    Kit.at(Kit.box(0.5, 0.12, 0.13), 0, y + 0.18, z),
    Kit.at(Kit.cyl(0.055, 0.26, 'x', 20), 0.24, y - 0.12, z),
  );
  p.add('bolt', Kit.at(Kit.cyl(0.062, 0.04, 'x', 6), 0.38, y - 0.12, z));
  p.add('steel', Kit.at(Kit.gear(0.16, 9, 0.05, { bore: 0.03, depth: 0.045 }), 0, y, z + 0.06));
  p.add('forged', Kit.at(Kit.ring(0.165, 0.2, 0.05, 'z', 36), 0, y, z + 0.06));
  p.add('satin', Kit.at(Kit.gear(0.11, 18, 0.05, { bore: 0.02, depth: 0.025 }), 0, y, z - 0.13));
  for (const x of [-0.2, 0.2])
    p.add(
      'zinc',
      Kit.bolt(0.03, 0.045).map((g) => Kit.at(g, x, y + 0.1, z, Math.PI)),
    );
  p.add(
    'satin',
    Kit.tube(
      [
        [-0.05, -0.77, 1.0],
        [-0.06, -0.8, 0.86],
        [-0.06, -0.8, 0.4],
        [-0.05, -0.82, -0.2],
        [0, -0.96, -0.66],
        [0, -1.14, -0.9],
        [0, -1.26, -0.98],
      ],
      0.05,
      60,
      16,
    ),
  );
  p.add(
    'satin',
    Kit.at(
      Kit.lathe(
        [
          [0.2, 0],
          [0.215, 0.01],
          [0.2, 0.05],
          [0.08, 0.11],
          [0.05, 0.16],
        ],
        36,
      ),
      0,
      -1.38,
      -0.98,
    ),
  );
  p.add('forged', Kit.at(Kit.cyl(0.2, 0.012, 'y', 36), 0, -1.374, -0.98));
  for (let i = -4; i <= 4; i++) {
    const w = Math.sqrt(0.19 ** 2 - (i * 0.042) ** 2) * 2;
    p.add(
      'bolt',
      Kit.at(Kit.box(0.008, 0.008, w, 0.001), i * 0.042, -1.383, -0.98),
      Kit.at(Kit.box(w, 0.008, 0.008, 0.001), 0, -1.383, -0.98 + i * 0.042),
    );
  }
  p.add('forged', Kit.at(Kit.box(0.05, 0.4, 0.03), 0.055, -0.62, -0.02));
  p.anchors.push([0, -0.45, 1], [0, -0.45, 0]);
}
