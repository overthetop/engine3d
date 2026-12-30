import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { TankMoving } from '../moving';
import { bankOf, CYLINDERS, inBank, sideOf, zOf } from '../shapes';

/** Two compression rings and an oil ring for each piston, split so that they can spring outward. */
export function rings(p: Part, moving: TankMoving): void {
  const split = (gap: number, inner: number, height: number) => {
    const shape = new Shape();
    shape.absarc(0, 0, dims.boreR - 0.0005, gap, Math.PI * 2 - gap, false);
    shape.absarc(0, 0, inner, Math.PI * 2 - gap, gap, true);
    return Kit.plan(shape, -height / 2, height / 2, { bevel: 0, curve: 16 });
  };
  moving.rings = {
    compression: p.instanced('ringA', [split(0.06, 0.376, 0.024)], CYLINDERS.length * 2),
    oil: p.instanced(
      'ringB',
      [0.0125, -0.0125].map((y) => Kit.at(split(0.05, 0.378, 0.009), 0, y, 0)),
      CYLINDERS.length,
    ),
  };
  for (const c of CYLINDERS) p.anchors.push([...inBank(2.1, 0, sideOf(bankOf(c))), zOf(c)]);
}
