import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { holeOf } from '../shapes';

const { slots, statorR, boreR, slotR, stackZ } = dims;
/** Half the width of a slot, and of its narrow mouth at the bore. */
const HALF_SLOT = 0.025;
const HALF_MOUTH = 0.008;
const SHEETS = 36;

/** Stator core: thin steel sheets with 48 slots, welded to a stack. */
export function stator(p: Part): void {
  const sheet = new Shape();
  sheet.absarc(0, 0, statorR - 0.012, 0, Math.PI * 2, false);
  sheet.holes.push(holeOf(bore()));
  p.add('satin', Kit.ext(sheet, stackZ * 2, { bevel: 0, curve: 48 }));
  // The edges of the sheets, seen from outside. Each groove stands for about ten real ones
  const pitch = (stackZ * 2) / SHEETS;
  const edge: Vec2[] = [[statorR - 0.014, -stackZ]];
  for (let i = 0; i < SHEETS; i++) {
    const z = i * pitch - stackZ;
    edge.push([statorR - 0.007, z], [statorR, z + pitch * 0.25], [statorR, z + pitch * 0.75]);
  }
  edge.push([statorR - 0.007, stackZ], [statorR - 0.014, stackZ]);
  p.add('forged', Kit.lathe(edge, 72, 'z'));
  for (let i = 0; i < 8; i++)
    p.add(
      'steel',
      Kit.at(Kit.cyl(0.014, stackZ * 2, 'z', 8, 0), statorR - 0.006, 0, 0).rotateZ((i + 0.5) * (Math.PI / 4)),
    );
  p.anchors.push([0.78, 0.78, 0], [0.92, 0, 0.7]);
}

/** The bore with all slots, as one outline. The middle of tooth 0 points along +X. */
function bore(): Vec2[] {
  return Array.from({ length: slots }, (_, i): Vec2[] => {
    const a = ((i + 0.5) / slots) * Math.PI * 2;
    const point = (r: number, side: number): Vec2 => [
      Math.cos(a) * r - Math.sin(a) * side,
      Math.sin(a) * r + Math.cos(a) * side,
    ];
    const lip = boreR + 0.018;
    return [
      point(boreR, -HALF_MOUTH),
      point(lip, -HALF_MOUTH),
      point(lip + 0.008, -HALF_SLOT),
      point(slotR, -HALF_SLOT),
      point(slotR, HALF_SLOT),
      point(lip + 0.008, HALF_SLOT),
      point(lip, HALF_MOUTH),
      point(boreR, HALF_MOUTH),
    ];
  }).flat();
}
