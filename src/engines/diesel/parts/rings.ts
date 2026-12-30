import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { splitRing } from '../../../motion/piston';

/** Rings: three per piston, split with a visible gap. */
export function rings(p: Part, moving: DieselMoving): void {
  const ring = (height: number, inner: number) => splitRing(0.4035, inner, 0.05, height, 30);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.024, 0.368)], 8),
    oil: p.instanced(
      'ringB',
      [
        Kit.at(ring(0.012, 0.37), 0, 0.016, 0),
        Kit.at(ring(0.012, 0.37), 0, -0.016, 0),
        Kit.lathe(
          [
            [0.366, -0.01],
            [0.38, -0.01],
            [0.38, 0.01],
            [0.366, 0.01],
            [0.366, -0.01],
          ],
          48,
        ),
      ],
      4,
    ),
  };
  dims.bores.forEach((z) => p.anchors.push([0.4, 1.8, z]));
}
