import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const [X, Y] = [-0.44, 4.72];

/** Starting air: the main pipe, a valve on every cover, and the distributor that opens them in firing order. */
export function startair(p: Part): void {
  p.add('case', Kit.at(Kit.cyl(0.062, 4.3, 'z', 20), X, Y, 0.1));
  for (const z of [1.36, 0, -1.36, -2.05]) p.add('bolt', Kit.at(Kit.ring(0.055, 0.1, 0.035, 'z', 20), X, Y, z));
  dims.bores.forEach((z, i) => {
    p.add('case', Kit.tube([[X, Y, z], [X + 0.01, 4.95, z], [X + 0.03, 5.2, z], [X + 0.09, 5.44, z], [-0.27, 5.53, z]], 0.036, 20, 12)); // prettier-ignore
    p.add('bolt', Kit.at(Kit.ring(0.034, 0.066, 0.024, 'y', 16), X + 0.005, 4.86, z));
    const valve = Kit.lathe(
      [
        [0.03, 5.43],
        [0.045, 5.43],
        [0.045, 5.6],
        [0.055, 5.61],
        [0.055, 5.66],
        [0.03, 5.69],
        [0, 5.69],
      ],
      18,
    );
    p.add('enamel', Kit.at(valve, -0.238, 0, z));
    p.add(
      'bolt',
      nuts(
        0.012,
        [-1, 1].map((s) => [-0.238, 5.66, z + s * 0.04] as const),
      ),
    );
    // Pilot air pipe from the distributor
    const lane = 4.6 - i * 0.018;
    p.add('copper', Kit.tube([[-0.9, 3.95, 2.3], [-0.8, 4.2, 2.3], [-0.64, lane, 2.22], [-0.62, lane, z + 0.1], [-0.6, lane + 0.1, z], [-0.5, 5.3, z - 0.06], [-0.36, 5.72, z - 0.03], [-0.238, 5.69, z]], 0.007, 40, 5)); // prettier-ignore
    p.anchors.push([-0.24, 5.6, z]);
  });
  // Main starting valve at the front, opened by hand in an emergency
  p.add(
    'enamel',
    Kit.at(Kit.cyl(0.13, 0.22, 'z', 28), X, Y, 2.34),
    Kit.at(Kit.cyl(0.075, 0.2, 'x', 20), X + 0.15, Y, 2.34),
  );
  p.add('bolt', Kit.at(Kit.ring(0.06, 0.155, 0.035, 'z', 24), X, Y, 2.22), Kit.at(Kit.ring(0.06, 0.12, 0.03, 'x', 20), X + 0.26, Y, 2.34)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.015,
      Kit.circle(8, 0.1).map(([a, b]) => [X + a, Y + b, 2.45] as const),
      [0, 0, 1],
    ),
  );
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.16, 'z', 10), X, Y, 2.52));
  p.add('red', Kit.at(Kit.torus(0.09, 0.011, 'z', 28, 8), X, Y, 2.59), ...[0, 1, 2].map((i) => Kit.at(Kit.cyl(0.007, 0.18, 'x', 6), X, Y, 2.59, 0, 0, (i * Math.PI) / 3))); // prettier-ignore
  // Distributor on the front end of the camshaft
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.17, 0],
          [0.175, 0.01],
          [0.175, 0.04],
          [0.14, 0.05],
          [0.135, 0.13],
          [0.1, 0.16],
          [0, 0.165],
        ],
        28,
      ),
      dims.camX,
      dims.camY,
      2.225,
      Math.PI / 2,
    ),
  );
  p.add(
    'brass',
    Kit.circle(6, 0.14).map(([a, b]) => Kit.at(Kit.hex(0.018, 0.04, 'z'), dims.camX + a, dims.camY + b, 2.31)),
  );
  p.add('copper', Kit.tube([[dims.camX + 0.07, dims.camY + 0.12, 2.32], [-0.92, 3.8, 2.34], [-0.9, 3.95, 2.3]], 0.02, 14, 8)); // prettier-ignore
}
