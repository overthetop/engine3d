import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';
import { nuts } from '../shapes';
import { roller } from './roller';

/** Hydraulic exhaust valve drive: a pump on the camshaft, and an oil pipe up to the valve in place of a pushrod. */
export function actuators(p: Part, moving: ShipMoving): void {
  const x = dims.camX;
  const base = dims.camY + 0.32;
  for (const z of dims.bores.map((each) => each + dims.exhaustCam.z)) {
    const body = Kit.lathe(
      [
        [0.05, base],
        [0.105, base],
        [0.11, base + 0.006],
        [0.11, base + 0.035],
        [0.075, base + 0.045],
        [0.075, base + 0.3],
        [0.088, base + 0.31],
        [0.088, base + 0.36],
        [0.06, base + 0.38],
        [0.05, base + 0.45],
        [0, base + 0.46],
      ],
      24,
    );
    p.add('forged', Kit.at(body, x, 0, z));
    p.add('bolt', nuts(0.016, Kit.circle(4, 0.09, Math.PI / 4).map(([dx, dz]) => [x + dx, base + 0.034, z + dz] as const))); // prettier-ignore
    p.add(
      'bolt',
      nuts(
        0.012,
        Kit.circle(6, 0.073).map(([dx, dz]) => [x + dx, base + 0.358, z + dz] as const),
      ),
    );
    const top = dims.bores.find((each) => Math.abs(each - z) < 0.2) ?? z;
    p.add(
      'steel',
      Kit.tube(
        [
          [x, base + 0.44, z],
          [x + 0.01, base + 0.7, z],
          [x + 0.05, 5.6, z],
          [x + 0.16, 6.2, z + 0.03],
          [x + 0.45, 6.44, top - 0.07],
          [-0.12, 6.45, top - 0.02],
          [0, 6.36, top],
          [0, 6.24, top],
        ],
        0.024,
        36,
        8,
      ),
    );
    p.add('zinc', Kit.at(Kit.hex(0.045, 0.06), x, base + 0.48, z), Kit.at(Kit.hex(0.045, 0.06), 0, 6.3, top));
    p.add('black', Kit.at(Kit.ring(0.02, 0.034, 0.05, 'y', 12), x + 0.045, 5.5, z)); // clamp
    p.anchors.push([x, base + 0.2, z]);
  }
  p.add('satin', Kit.at(Kit.box(0.02, 0.05, 4, 0.004), x + 0.078, 5.5, 0)); // rail that holds the pipes
  for (const z of [1.94, 0, -1.94]) p.add('satin', Kit.tube([[x + 0.078, 5.5, z], [x + 0.2, 5.2, z], [x + 0.36, 4.5, z], [-0.59, 4.13, z]], 0.018, 14, 8)); // prettier-ignore
  moving.rollers = { ...moving.rollers, exhaustCam: roller(p) };
}
