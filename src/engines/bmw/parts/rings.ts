import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { splitRing } from '../../../motion/piston';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';

/** Three rings per piston: 1.2 and 1.5 mm compression rings, and a 2 mm oil ring in three pieces. */
export function rings(p: Part, moving: BmwMoving): void {
  const count = dims.bores.length;
  const ring = (height: number) => splitRing(dims.boreR - 0.0005, 0.396, 0.04, height, 16);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.0135)], count * 2),
    oil: p.instanced('ringB', [Kit.at(ring(0.007), 0, 0.007, 0), Kit.at(ring(0.007), 0, -0.007, 0), Kit.ring(0.395, 0.41, 0.008, 'y', 24, 0)], count), // prettier-ignore
  };
  for (const z of dims.bores) p.anchors.push([0.43, 1.6, z]);
}
