import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Exhaust manifold. */
export function exhaust(p: Part): void {
  const lx = -1.06;
  const ly = 2.98;
  const ty = 2.72 + 0.29 + 0.1275;
  for (const z of dims.bores) {
    p.add(
      'heat',
      Kit.at(Kit.ext(Kit.rect(0.46, 0.29, 0.09), 0.055, { bevel: 0.01 }).rotateY(Math.PI / 2), -0.684, 2.97, z),
      Kit.tube(
        [
          [-0.69, 2.97, z],
          [-0.82, 2.975, z],
          [-0.95, 2.98, z - 0.05],
          [-1.06, 2.98, z - 0.16],
        ],
        0.11,
        18,
        20,
      ),
    );
    for (const s of [-0.18, 0.18])
      p.add(
        'bolt',
        Kit.bolt(0.03, 0.042).map((g) => Kit.at(g, -0.711, 2.97, z + s, 0, 0, Math.PI / 2)),
      );
  }
  p.add(
    'heat',
    Kit.tube(
      [
        [lx, ly, 1.5],
        [lx, ly, 0.6],
        [lx, ly, -0.6],
        [lx, ly, -1.7],
        [lx, ly + 0.02, -2.15],
        [-0.94, ty - 0.03, -2.45],
        [-0.62, ty, -2.58],
        [-0.34, ty, -2.64],
        [-0.24, ty, -2.79],
      ],
      0.142,
      90,
      24,
    ),
  );
  p.add(
    'heat',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.1],
          [0.1, -0.08],
          [0.142, 0],
          [0.142, 0.06],
        ],
        24,
        'z',
      ).rotateY(Math.PI),
      lx,
      ly,
      1.5,
    ),
  );
  p.add('forged', Kit.at(Kit.ring(0.11, 0.2, 0.045, 'z', 32), -0.24, ty, -2.79));
  for (const z of [1.0, 0.0, -1.0]) p.add('heat', Kit.at(Kit.ring(0.138, 0.158, 0.05, 'z', 28), lx, ly, z));
  p.add('brass', Kit.at(Kit.cyl(0.04, 0.06, 'x', 6), lx - 0.15, ly, -1.3));
  p.add(
    'satin',
    Kit.at(Kit.cyl(0.02, 0.18, 'x', 12), lx - 0.24, ly, -1.3),
    Kit.tube(
      [
        [lx - 0.32, ly, -1.3],
        [lx - 0.4, ly - 0.05, -1.2],
        [lx - 0.38, ly - 0.2, -1.05],
      ],
      0.012,
      14,
      8,
    ),
  ); // gas temperature probe
  p.anchors.push([-0.66, 2.97, 1.5], [-0.66, 2.97, 0.5], [-0.66, 2.97, -0.5], [-0.66, 2.97, -1.5]);
}
