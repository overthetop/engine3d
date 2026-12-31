import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { Vec2 } from '../../../types';
import { FLOOR_Y, HALF } from '../shapes';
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

/** Ten long bolts. They pass through the head and hold it in the block. */
export function headbolts(p: Part): void {
  for (const z of BOLT_Z) {
    for (const x of [-BOLT_X, BOLT_X]) {
      p.add('zinc', Kit.at(Kit.ring(0.046, 0.08, 0.014, 'y', 20, 0), x, FLOOR_Y + 0.007, z));
      p.add('forged', Kit.at(Kit.hex(0.065, 0.07), x, FLOOR_Y + 0.05, z), Kit.at(Kit.cyl(0.038, 1.0, 'y', 10), x, FLOOR_Y - 0.5, z)); // prettier-ignore
      p.add('steel', Kit.at(Kit.lathe(thread(), 9), x, 1.5, z));
      p.anchors.push([x, FLOOR_Y + 0.08, z]);
    }
  }
}

/** Radius and height of a coarse thread, from the end of the bolt upward. */
function thread(): Vec2[] {
  const turns = Array.from({ length: 6 }, (_, i): Vec2[] => [[0.044, 0.03 + i * 0.075], [0.038, 0.0675 + i * 0.075]]).flat(); // prettier-ignore
  return [[0, 0], [0.034, 0], ...turns, [0.038, 0.47], [0, 0.47]];
}
