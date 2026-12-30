import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const [X, Y, R] = [1.2, 5.72, 0.34];

/** Exhaust gas receiver in its insulation, with a bellows to every cylinder. */
export function exhaust(p: Part): void {
  p.add('polish', Kit.at(Kit.lathe([[0, -2.18], [0.2, -2.16], [0.31, -2.08], [R, -1.96], [R, 1.96], [0.31, 2.08], [0.2, 2.16], [0, 2.18]], 44, 'z'), X, Y, 0)); // prettier-ignore
  // Sheets of the insulation, held by bands
  for (let i = 0; i < 11; i++)
    p.add('case', Kit.at(Kit.ring(R - 0.01, R + 0.008, 0.035, 'z', 36, 0), X, Y, -1.95 + i * 0.39));
  for (const z of dims.bores) {
    const bellows = Kit.lathe(
      [
        [0.1, 0],
        [0.165, 0],
        [0.165, 0.03],
        [0.112, 0.035],
        ...[0, 1, 2, 3].flatMap((i) => [
          [0.112, 0.045 + i * 0.045] as const,
          [0.146, 0.056 + i * 0.045] as const,
          [0.146, 0.067 + i * 0.045] as const,
          [0.112, 0.078 + i * 0.045] as const,
        ]),
        [0.112, 0.225],
        [0.165, 0.23],
        [0.165, 0.26],
        [0.125, 0.265],
        [0.125, 0.46],
      ],
      18,
      'x',
    );
    p.add('heat', Kit.at(bellows, 0.449, Y, z));
    p.add('dark', Kit.at(Kit.cyl(0.111, 0.01, 'x', 20, 0), 0.47, Y, z)); // the way in
    p.add(
      'bolt',
      nuts(
        0.015,
        Kit.circle(8, 0.142).map(([a, b]) => [0.479, Y + a, z + b] as const),
        [1, 0, 0],
      ),
    );
    p.add('brass', Kit.at(Kit.cyl(0.012, 0.13, 'y', 8), 0.8, Y + 0.17, z)); // thermometer
    p.add('black', Kit.at(Kit.cyl(0.03, 0.05, 'y', 14), 0.8, Y + 0.25, z));
    p.anchors.push([0.6, Y, z]);
  }
  // Feet: one is fixed, the others let the hot receiver grow in length
  for (const z of [-1.36, 0.0, 1.36]) {
    p.add('enamel', Kit.at(Kit.box(0.5, 0.05, 0.2, 0.01), X, Y - R - 0.05, z), Kit.at(Kit.box(0.34, 0.12, 0.05, 0.01), X, Y - R + 0.02, z)); // prettier-ignore
    for (const x of [-0.2, 0.2]) p.add('enamel', Kit.at(Kit.box(0.06, 1.62, 0.09, 0.01), X + x, 4.51, z));
    p.add('enamel', Kit.at(Kit.box(0.34, 0.05, 0.05, 0.008), X, 4.6, z));
    p.add(
      'bolt',
      nuts(
        0.022,
        [-0.2, 0.2].map((x) => [X + x, Y - R - 0.024, z + 0.06] as const),
      ),
    );
  }
  // Gas pipe to the turbine, with a bellows of its own
  p.add('polish', Kit.tube([[1.42, 5.62, -1.1], [1.72, 5.52, -1.18], [1.95, 5.3, -1.25], [1.98, 5.05, -1.2], [1.98, 4.95, -1.04]], 0.19, 28, 26)); // prettier-ignore
  for (const dz of [0, 0.04, 0.08]) p.add('heat', Kit.at(Kit.torus(0.2, 0.018, 'z', 30, 8), 1.98, 4.95, -1.02 + dz));
  p.add('bolt', Kit.at(Kit.ring(0.17, 0.27, 0.035, 'z', 32), 1.98, 4.95, -0.9));
}
