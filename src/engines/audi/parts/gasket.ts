import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { HALF } from '../shapes';
import { BOLT_X, BOLT_Z } from './block';

/** Head gasket: two layers of steel with a bead around every bore. */
export function gasket(p: Part): void {
  const sheet = Kit.rect(1.32, HALF * 2, 0.09);
  for (const z of dims.bores) {
    Kit.hole(sheet, 0, z, 0.426);
    for (const x of [-0.55, 0.55]) for (const dz of [-0.16, 0.16]) Kit.hole(sheet, x, z + dz, 0.032);
    p.add('satin', Kit.at(Kit.ring(0.416, 0.434, 0.0094, 'y', 36, 0), 0, 2.205, z));
  }
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(sheet, x, z, 0.052);
  p.add('copper', Kit.plan(sheet, 2.2008, 2.2045, { bevel: 0, curve: 9 }));
  p.add('gloss', Kit.plan(sheet, 2.2055, 2.2092, { bevel: 0, curve: 9 }));
  p.add('satin', Kit.at(Kit.box(0.14, 0.008, 0.22, 0.002), 0.7, 2.205, -1.2));
  p.anchors.push([0.6, 2.2, 1.7], [-0.6, 2.2, 1.7], [0.6, 2.2, -1.7], [-0.6, 2.2, -1.7]);
}
