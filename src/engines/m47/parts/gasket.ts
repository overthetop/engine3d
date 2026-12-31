import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { caseJoint } from '../case';
import { FLOOR_Y, HALF } from '../shapes';
import { BOLT_X, BOLT_Z, PASSAGES } from './block';

/** Half width of the joint between block and head. */
export const JOINT_W = 0.66;

/** Head gasket: layers of steel with a bead around every bore. Notches at the edge tell how thick it is. */
export function gasket(p: Part): void {
  const sheet = Kit.rect(JOINT_W * 2, HALF * 2, 0.09);
  for (const z of dims.bores) {
    Kit.hole(sheet, 0, z, 0.434);
    p.add('satin', Kit.at(Kit.ring(0.423, 0.446, 0.0148, 'y', 36, 0), 0, 2.2725, z));
  }
  for (const [x, z] of PASSAGES) Kit.hole(sheet, x, z, 0.032);
  for (const z of BOLT_Z) for (const x of [-BOLT_X, BOLT_X]) Kit.hole(sheet, x, z, 0.066);
  // The same sheet seals the opening for the chain in front
  p.add('gloss', caseJoint(2.2652, 2.2798, { bevel: 0 }));
  p.add('gloss', Kit.plan(sheet, 2.2652, 2.2695, { bevel: 0, curve: 7 }));
  p.add('copper', Kit.plan(sheet, 2.2702, 2.2748, { bevel: 0, curve: 7 }));
  p.add('gloss', Kit.plan(sheet, 2.2755, 2.2798, { bevel: 0, curve: 7 }));
  // Tab with holes: one, two or three of them stand for the thickness
  const tab = Kit.rect(0.1, 0.3, 0.03);
  for (const y of [-0.08, 0, 0.08]) Kit.hole(tab, 0, y, 0.018);
  p.add('satin', Kit.at(Kit.plan(tab, 2.269, 2.276, { bevel: 0 }), JOINT_W + 0.04, 0, -1.55));
  p.anchors.push([0.6, 2.27, 1.7], [-0.6, 2.27, 1.7], [0.6, 2.27, -1.7], [-0.6, 2.27, -1.7]);
}

/** Ten long bolts between the camshafts, and the short ones that hold the front of the head on the timing case. */
export function headbolts(p: Part): void {
  for (const z of BOLT_Z) {
    for (const x of [-BOLT_X, BOLT_X]) {
      p.add('forged', Kit.at(Kit.hex(0.075, 0.09), x, FLOOR_Y + 0.05, z), Kit.at(Kit.cyl(0.1, 0.014, 'y', 20, 0), x, FLOOR_Y + 0.008, z)); // prettier-ignore
      p.add('satin', Kit.at(Kit.cyl(0.05, 1.06, 'y', 12), x, FLOOR_Y - 0.52, z), Kit.at(Kit.cyl(0.056, 0.4, 'y', 12), x, FLOOR_Y - 1.2, z)); // prettier-ignore
    }
    p.anchors.push([BOLT_X, FLOOR_Y, z]);
  }
  for (const [x, z] of FRONT_BOLTS) p.add('zinc', Kit.boltAt(0.045, 0.055, x, 2.37, z), Kit.at(Kit.cyl(0.036, 0.3, 'y', 10), x, 2.22, z)); // prettier-ignore
}

/** x and z of the short bolts, on the foot in front of the head. */
export const FRONT_BOLTS: readonly Vec2[] = [[1.2, 2.06], [1.2, 2.38], [0.62, 2.55], [-0.1, 2.55], [-0.72, 2.55]]; // prettier-ignore
