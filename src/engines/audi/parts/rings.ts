import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { splitRing } from '../../../motion/piston';
import { dims } from '../dims';
import type { AudiMoving } from '../moving';

/** Rings of 1.2 and 1.5 mm against the gas, and an oil ring of 2 mm in three pieces. */
export function rings(p: Part, moving: AudiMoving): void {
  const count = dims.bores.length;
  const ring = (height: number) => splitRing(dims.boreR - 0.0005, 0.374, 0.04, height, 18);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.0135)], count * 2),
    oil: p.instanced('ringB', [Kit.at(ring(0.006), 0, 0.007, 0), Kit.at(ring(0.006), 0, -0.007, 0), Kit.at(Kit.gear(0.402, 60, 0.009, { bore: 0.378, depth: 0.012, bevel: 0 }), 0, 0, 0, Math.PI / 2)], count), // prettier-ignore
  };
  for (const z of dims.bores) p.anchors.push([0.41, 1.65, z]);
}
