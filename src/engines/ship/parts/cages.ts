import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const BASE = 5.42;

/** Housings of the exhaust valves: gas passage below, then the air spring and the hydraulic cylinder that opens the valve. */
export function cages(p: Part): void {
  const lower = Kit.lathe(
    [
      [0.119, 5.2],
      [0.119, BASE],
      [0.182, BASE + 0.002],
      [0.187, BASE + 0.01],
      [0.187, BASE + 0.05],
      [0.18, BASE + 0.057],
      [0.15, BASE + 0.075],
      [0.152, 5.62],
      [0.14, 5.72],
      [0.105, 5.79],
      [0.08, 5.82],
      [0.08, 5.86],
    ],
    24,
  );
  const spring = Kit.lathe(
    [
      [0.08, 5.86],
      [0.122, 5.86],
      [0.126, 5.866],
      [0.126, 5.89],
      [0.108, 5.9],
      [0.108, 6.07],
      [0.122, 6.08],
      [0.122, 6.105],
      [0.075, 6.11],
      [0.075, 6.25],
      [0.06, 6.27],
      [0, 6.27],
    ],
    22,
  );
  for (const z of dims.bores) {
    p.add('iron', Kit.at(lower.clone(), 0, 0, z));
    p.add('iron', Kit.tube([[0.03, 5.6, z], [0.14, 5.63, z], [0.26, 5.7, z], [0.42, 5.72, z]], 0.112, 10, 16)); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(0.107, 0.01, 'x', 20, 0), 0.436, 5.72, z)); // the way out
    p.add('iron', Kit.at(Kit.ring(0.105, 0.165, 0.035, 'x', 24), 0.43, 5.72, z));
    p.add('bolt', nuts(0.015, Kit.circle(8, 0.142).map(([a, b]) => [0.413, 5.72 + a, z + b] as const), [-1, 0, 0])); // prettier-ignore
    p.add('enamel', Kit.at(spring.clone(), 0, 0, z));
    p.add('bolt', nuts(0.026, Kit.circle(4, 0.155, Math.PI / 4).map(([x, dz]) => [x, BASE + 0.055, z + dz] as const), [0, 1, 0], 0.05)); // prettier-ignore
    p.add(
      'bolt',
      nuts(
        0.013,
        Kit.circle(6, 0.108).map(([x, dz]) => [x, 6.103, z + dz] as const),
      ),
    );
    // Air to the spring
    p.add('copper', Kit.tube([[-0.1, 5.96, z + 0.05], [-0.18, 5.97, z + 0.07], [-0.2, 5.9, z + 0.08], [-0.2, 5.8, z + 0.08]], 0.01, 12, 6)); // prettier-ignore
    p.anchors.push([0, 6.1, z]);
  }
  p.add('copper', Kit.at(Kit.cyl(0.018, 3.7, 'z', 10), -0.2, 5.79, 0.08));
}
