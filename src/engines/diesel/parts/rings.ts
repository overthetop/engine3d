import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { splitRing } from '../../../motion/piston';
import { dims } from '../dims';
import type { DieselMoving } from '../moving';

/** Two rings against the gas, and an oil ring that a coil spring presses outward. */
export function rings(p: Part, moving: DieselMoving): void {
  const count = dims.bores.length;
  const ring = (height: number, inner = 0.359) => splitRing(dims.boreR - 0.0005, inner, 0.04, height, 18);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.0185)], count * 2),
    oil: p.instanced('ringB', [Kit.at(ring(0.008), 0, 0.0085, 0), Kit.at(ring(0.008), 0, -0.0085, 0), Kit.torus(0.377, 0.009, 'y', 44, 4)], count), // prettier-ignore
  };
  for (const z of dims.bores) p.anchors.push([0.42, 1.75, z]);
}
