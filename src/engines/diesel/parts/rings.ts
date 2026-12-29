import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Rings: three per piston, split with a visible gap. */
export function rings(p: Part, moving: DieselMoving): void {
  const ring = (h: number, ri: number) => {
    const s = new Shape();
    const a = 0.05;
    s.absarc(0, 0, 0.4035, a, Math.PI * 2 - a, false);
    s.absarc(0, 0, ri, Math.PI * 2 - a, a, true);
    return Kit.plan(s, -h / 2, h / 2, { bevel: 0, curve: 30, crease: 0.5 });
  };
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
