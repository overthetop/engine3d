import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import type { Part } from '../../../modeling/part';

/** Rings. */
export function rings(p: Part, moving: VTwinMoving): void {
  const ring = (h: number, ri: number) => {
    const s = new Shape();
    const a = 0.045;
    s.absarc(0, 0, 0.479, a, Math.PI * 2 - a, false);
    s.absarc(0, 0, ri, Math.PI * 2 - a, a, true);
    return Kit.plan(s, -h / 2, h / 2, { bevel: 0, curve: 34, crease: 0.5 });
  };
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
