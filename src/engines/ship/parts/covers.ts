import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const [BOTTOM, TOP] = [5.1, 5.42];
const STUDS = Kit.circle(8, 0.302, Math.PI / 8);

/** Cylinder covers: forged steel discs, held by eight long studs each. */
export function covers(p: Part): void {
  const cover = Kit.lathe(
    [
      [0.119, 5.215],
      [0.119, 5.2],
      [0.14, 5.178],
      [0.185, 5.15],
      [0.2, BOTTOM + 0.012],
      [0.205, BOTTOM],
      [0.322, BOTTOM],
      [0.33, BOTTOM + 0.01],
      [0.33, TOP - 0.02],
      [0.31, TOP],
      [0.12, TOP],
      [0.1, 5.36],
      [0.1, 5.25],
      [0.119, 5.215],
    ],
    30,
  );
  for (const z of dims.bores) {
    p.add('satin', Kit.at(cover.clone(), 0, 0, z));
    p.add('copper', Kit.at(Kit.ring(0.203, 0.25, 0.006, 'y', 28, 0), 0, BOTTOM - 0.002, z)); // sealing ring
    p.add(
      'forged',
      STUDS.map(([x, dz]) => Kit.at(Kit.cyl(0.0175, TOP - 4.12, 'y', 8, 0), x, (TOP + 4.14) / 2, z + dz)),
    );
    p.add('bolt', nuts(0.033, STUDS.map(([x, dz]) => [x, TOP - 0.002, z + dz] as const), [0, 1, 0], 0.06)); // prettier-ignore
    p.add('bolt', nuts(0.026, STUDS.map(([x, dz]) => [x, 4.152, z + dz] as const), [0, 1, 0], 0.03)); // prettier-ignore
    // Cooling water out, and the indicator cock for measuring the pressure
    p.add('enamel', Kit.tube([[0.2, TOP - 0.01, z + 0.12], [0.22, 5.5, z + 0.13], [0.3, 5.54, z + 0.15], [0.42, 5.53, z + 0.17]], 0.026, 10, 8)); // prettier-ignore
    p.add('bolt', Kit.at(Kit.ring(0.02, 0.045, 0.02, 'y', 14), 0.2, TOP + 0.01, z + 0.12));
    p.add('brass', Kit.at(Kit.cyl(0.02, 0.14, 'x', 10), 0.39, 5.3, z - 0.02), Kit.at(Kit.hex(0.032, 0.03, 'x'), 0.35, 5.3, z - 0.02)); // prettier-ignore
    p.add('red', Kit.at(Kit.torus(0.035, 0.007, 'x', 14, 6), 0.47, 5.3, z - 0.02));
    p.anchors.push([0.33, 5.3, z]);
  }
  // Water main that collects from all covers
  p.add('enamel', Kit.at(Kit.cyl(0.05, 4.1, 'z', 16), 0.45, 5.53, 0));
  for (const z of [2.06, -2.06]) p.add('bolt', Kit.at(Kit.ring(0.03, 0.082, 0.03, 'z', 18), 0.45, 5.53, z));
}
