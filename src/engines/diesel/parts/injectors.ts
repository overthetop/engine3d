import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Injectors and common rail. */
export function injectors(p: Part): void {
  const rx = 0.66;
  const ry = 3.86;
  for (const z of dims.bores) {
    p.add(
      'steel',
      Kit.at(
        Kit.lathe(
          [
            [0, 2.42],
            [0.012, 2.42],
            [0.024, 2.45],
            [0.026, 2.56],
            [0.056, 2.6],
            [0.056, 2.94],
          ],
          24,
        ),
        0,
        0,
        z,
      ),
    );
    p.add('copper', Kit.at(Kit.ring(0.026, 0.057, 0.026, 'y', 24), 0, 2.585, z));
    p.add(
      'satin',
      Kit.at(
        Kit.lathe(
          [
            [0.056, 2.93],
            [0.078, 2.96],
            [0.078, 3.68],
            [0.092, 3.7],
            [0.092, 3.88],
            [0.07, 3.91],
            [0.07, 3.98],
            [0, 3.98],
          ],
          24,
        ),
        0,
        0,
        z,
      ),
    );
    p.add('copper', Kit.at(Kit.ring(0.07, 0.096, 0.05, 'y', 24), 0, 3.8, z));
    p.add(
      'black',
      Kit.at(
        Kit.lathe(
          [
            [0, 3.96],
            [0.086, 3.96],
            [0.092, 3.98],
            [0.092, 4.12],
            [0.07, 4.15],
            [0, 4.15],
          ],
          24,
        ),
        0,
        0,
        z,
      ),
      Kit.at(Kit.box(0.16, 0.085, 0.1), -0.12, 4.06, z),
    );
    p.add(
      'satin',
      Kit.at(Kit.cyl(0.034, 0.1, 'x', 16), 0.1, 3.85, z),
      Kit.crease(
        Kit.at(
          Kit.lathe(
            [
              [0, -0.03],
              [0.046, -0.03],
              [0.046, 0.03],
              [0, 0.03],
            ],
            6,
            'x',
          ),
          0.155,
          3.85,
          z,
        ),
        0.2,
      ),
    );
    // High-pressure line, injector to rail
    p.add(
      'copper',
      Kit.tube(
        [
          [0.16, 3.85, z],
          [0.27, 3.86, z],
          [0.34, 3.93, z + 0.03],
          [0.39, 4.05, z + 0.09],
          [0.47, 4.14, z + 0.15],
          [0.59, 4.13, z + 0.18],
          [rx, 4.05, z + 0.18],
          [rx, 3.92, z + 0.18],
        ],
        0.0225,
        48,
        10,
      ),
    );
    p.add(
      'satin',
      Kit.at(
        Kit.lathe(
          [
            [0, 0],
            [0.05, 0],
            [0.05, 0.05],
            [0.03, 0.08],
            [0, 0.08],
          ],
          6,
        ),
        rx,
        ry + 0.06,
        z + 0.18,
      ),
    );
    p.anchors.push([0, 2.6, z]);
  }
  // Wiring loom, one branch per injector, plus the fuel return line
  p.add(
    'plastic',
    Kit.tube(
      [
        [-0.3, 4.0, 1.9],
        [-0.3, 4.03, 1.2],
        [-0.3, 4.03, -1.2],
        [-0.3, 4.0, -1.75],
        [-0.42, 3.98, -1.95],
      ],
      0.034,
      60,
      10,
    ),
  );
  for (const z of dims.bores) {
    p.add(
      'plastic',
      Kit.tube(
        [
          [-0.3, 4.03, z + 0.2],
          [-0.27, 4.05, z + 0.1],
          [-0.22, 4.06, z + 0.02],
          [-0.17, 4.06, z],
        ],
        0.02,
        12,
        8,
      ),
      Kit.at(Kit.ring(0.032, 0.044, 0.03, 'z', 14), -0.3, 4.03, z + 0.2),
    );
    p.add('yellow', Kit.at(Kit.box(0.03, 0.09, 0.105, 0.005), -0.185, 4.06, z));
  }
  p.add(
    'rubber',
    Kit.tube(
      [
        [0, 4.2, 1.5],
        [0.05, 4.23, 1.0],
        [0, 4.2, 0.5],
        [0.05, 4.23, 0],
        [0, 4.2, -0.5],
        [0.05, 4.23, -1],
        [0, 4.2, -1.5],
      ],
      0.017,
      70,
      8,
    ),
  );
  for (const z of dims.bores) p.add('satin', Kit.at(Kit.cyl(0.026, 0.07, 'y', 12), 0, 4.17, z));
  p.add('steel', Kit.at(Kit.cyl(0.078, 3.7, 'z', 32, 0.02), rx, ry, 0));
  for (const z of [1.86, -1.86]) p.add('bolt', Kit.at(Kit.cyl(0.092, 0.08, 'z', 6), rx, ry, z));
  p.add('black', Kit.at(Kit.cyl(0.06, 0.2, 'z', 20), rx, ry, 1.98)); // pressure sensor
  p.add('copper', Kit.at(Kit.cyl(0.055, 0.12, 'z', 20), rx, ry, -1.94)); // relief valve
  for (const z of [1.0, -1.0]) {
    p.add(
      'satin',
      Kit.at(Kit.ring(0.076, 0.105, 0.1, 'z', 28), rx, ry, z),
      Kit.at(Kit.box(0.05, 0.36, 0.09), rx - 0.01, ry - 0.27, z),
    );
    p.add(
      'bolt',
      Kit.bolt(0.03, 0.04).map((g) => Kit.at(g, rx + 0.02, ry - 0.36, z, 0, 0, -Math.PI / 2)),
    );
  }
}
