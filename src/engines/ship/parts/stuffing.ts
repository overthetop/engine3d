import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FRAME } from '../dims';
import { nuts } from '../shapes';

/** Stuffing boxes that seal the piston rods where they pass from the scavenge space into the crankcase. */
export function stuffing(p: Part): void {
  const y = FRAME.top;
  for (const z of dims.bores) {
    const body = Kit.lathe(
      [
        [0.081, y - 0.075],
        [0.135, y - 0.075],
        [0.145, y - 0.065],
        [0.145, y + 0.005],
        [0.215, y + 0.005],
        [0.22, y + 0.01],
        [0.22, y + 0.03],
        [0.215, y + 0.035],
        [0.145, y + 0.035],
        [0.14, y + 0.16],
        [0.13, y + 0.17],
        [0.081, y + 0.17],
      ],
      28,
    );
    p.add('iron', Kit.at(body, 0, 0, z));
    // Scraper and sealing rings, held by springs around them
    for (const dy of [-0.05, -0.02, 0.06, 0.09, 0.12]) {
      p.add('bronze', Kit.at(Kit.ring(0.0785, 0.095, 0.014, 'y', 24, 0), 0, y + dy, z));
    }
    p.add('ringB', Kit.at(Kit.ring(0.0785, 0.112, 0.012, 'y', 24, 0), 0, y + 0.176, z));
    p.add(
      'bolt',
      nuts(
        0.017,
        Kit.circle(6, 0.183, 0.39).map(([x, dz]) => [x, y + 0.034, z + dz] as const),
      ),
    );
    p.add('copper', Kit.tube([[0.14, y - 0.03, z], [0.2, y - 0.04, z], [0.22, y - 0.09, z]], 0.012, 8, 6)); // prettier-ignore
    p.anchors.push([0.14, y + 0.08, z]);
  }
}
