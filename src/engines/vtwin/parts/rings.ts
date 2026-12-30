import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import type { Part } from '../../../modeling/part';
import { splitRing } from '../../../motion/piston';

/** Rings. */
export function rings(p: Part, moving: VTwinMoving): void {
  const ring = (height: number, inner: number) => splitRing(0.479, inner, 0.045, height, 34);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.026, 0.437)], 4),
    oil: p.instanced(
      'ringB',
      [
        Kit.at(ring(0.012, 0.44), 0, 0.02, 0),
        Kit.at(ring(0.012, 0.44), 0, -0.02, 0),
        Kit.lathe(
          [
            [0.437, -0.014],
            [0.455, -0.014],
            [0.455, 0.014],
            [0.437, 0.014],
            [0.437, -0.014],
          ],
          60,
        ),
      ],
      2,
    ),
  };
  p.anchors.push([1.1, 2.2, 0], [-1.1, 2.2, 0]);
}
