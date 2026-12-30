import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { HALF } from '../shapes';
import { BOLT_X } from './block';

/** Head gasket: a steel sheet with a fire ring around every bore. */
export function gasket(p: Part): void {
  const sheet = Kit.rect(1.3, HALF * 2, 0.08);
  for (const z of dims.bores) {
    Kit.hole(sheet, 0, z, 0.455);
    for (const x of [-0.53, 0.53]) for (const dz of [-0.17, 0.17]) Kit.hole(sheet, x, z + dz, 0.03);
    p.add('copper', Kit.at(Kit.ring(0.438, 0.466, 0.0148, 'y', 40, 0.002), 0, 2.1425, z));
  }
  for (const z of dims.mains) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(sheet, x, z * 0.99, 0.052);
  p.add('gloss', Kit.plan(sheet, 2.136, 2.149, { bevel: 0, curve: 12 }));
  p.add('satin', Kit.at(Kit.box(0.16, 0.012, 0.24, 0.003), 0.7, 2.1425, 2.5));
  p.anchors.push([0.6, 2.14, 2.7], [-0.6, 2.14, 2.7], [0.6, 2.14, -2.7], [-0.6, 2.14, -2.7]);
}
