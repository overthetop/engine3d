import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { FLOOR_Y, HALF } from '../shapes';
import { BOLT_X, BOLT_Z, PASSAGES } from './block';

/** Half width of the joint between block and head. */
export const JOINT_W = 0.66;

/** Head gasket: layers of steel with a bead around every bore. Notches at the edge tell how thick it is. */
export function gasket(p: Part): void {
  const y = dims.deckY;
  const sheet = Kit.rect(JOINT_W * 2, HALF * 2, 0.09);
  for (const z of dims.bores) {
    Kit.hole(sheet, 0, z, 0.419);
    p.add('satin', Kit.at(Kit.ring(0.408, 0.43, 0.0148, 'y', 30, 0), 0, y + 0.0075, z));
  }
  for (const [x, z] of PASSAGES) Kit.hole(sheet, x, z, 0.032);
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(sheet, x, z, 0.066);
  p.add('gloss', Kit.plan(sheet, y + 0.0002, y + 0.0045, { bevel: 0, curve: 4 }));
  p.add('copper', Kit.plan(sheet, y + 0.0052, y + 0.0098, { bevel: 0, curve: 4 }));
  p.add('gloss', Kit.plan(sheet, y + 0.0105, y + 0.0148, { bevel: 0, curve: 4 }));
  // Tab with holes: one, two or three of them stand for the thickness
  const tab = Kit.rect(0.1, 0.3, 0.03);
  for (const z of [-0.08, 0, 0.08]) Kit.hole(tab, 0, z, 0.018);
  p.add('satin', Kit.at(Kit.plan(tab, y + 0.004, y + 0.011, { bevel: 0 }), JOINT_W + 0.04, 0, -1.55));
  for (const z of [1.7, -1.7]) p.anchors.push([0.6, y, z], [-0.6, y, z]);
}

/** Ten long bolts below the camshafts. Their threads sit deep in the block. */
export function headbolts(p: Part): void {
  for (const z of BOLT_Z) {
    for (const x of [-BOLT_X, BOLT_X]) {
      p.add('forged', Kit.at(Kit.hex(0.075, 0.09), x, FLOOR_Y + 0.05, z), Kit.at(Kit.cyl(0.1, 0.014, 'y', 20, 0), x, FLOOR_Y + 0.008, z)); // prettier-ignore
      p.add('satin', Kit.at(Kit.cyl(0.05, 1.16, 'y', 12), x, FLOOR_Y - 0.57, z), Kit.at(Kit.cyl(0.056, 0.4, 'y', 12), x, FLOOR_Y - 1.3, z)); // prettier-ignore
    }
    p.anchors.push([BOLT_X, FLOOR_Y, z]);
  }
}
