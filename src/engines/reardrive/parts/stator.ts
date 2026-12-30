import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';

const { slots, statorR, boreR, slotR, stackZ, oilR } = dims;
/** Half the width of a slot, and of its mouth of 2.5 mm at the bore. */
const HALF_SLOT = 0.0235;
const HALF_MOUTH = 0.0125;
const SHEETS = 34;
/** Half the width of the groove around the middle, where the oil comes in. */
const GALLERY = 0.05;

/** Stator core: thin steel sheets with 54 slots for copper and, outside of them, channels for oil. */
export function stator(p: Part): void {
  for (const side of [-1, 1]) {
    const length = stackZ - GALLERY;
    p.add('satin', Kit.at(Kit.ext(sheet(), length, { bevel: 0, curve: 48 }), 0, 0, (side * (stackZ + GALLERY)) / 2));
  }
  p.add('satin', Kit.ring(boreR + 0.02, oilR - 0.045, GALLERY * 2, 'z', 72, 0));
  // The edges of the sheets, seen from outside. Each groove stands for about ten real ones
  const pitch = (stackZ * 2) / SHEETS;
  const low = statorR - 0.007;
  const edge: Vec2[] = [[statorR - 0.014, -stackZ]];
  for (let i = 0; i < SHEETS; i++) {
    const z = i * pitch - stackZ;
    const top = Math.abs(z + pitch / 2) < GALLERY ? oilR - 0.045 : statorR;
    edge.push([top === statorR ? low : top, z], [top, z + pitch * 0.25], [top, z + pitch * 0.75]);
  }
  edge.push([low, stackZ], [statorR - 0.014, stackZ]);
  p.add('forged', Kit.lathe(edge, 72, 'z'));
  for (const [x, y] of Kit.circle(6, statorR - 0.006, Math.PI / 6))
    p.add('steel', Kit.at(Kit.cyl(0.013, stackZ * 2, 'z', 8, 0), x, y, 0));
  p.anchors.push([-0.8, 0.8, 0.3], [-0.92, 0, stackZ]);
}

function sheet(): Shape {
  const shape = new Shape();
  shape.absarc(0, 0, statorR - 0.012, 0, Math.PI * 2, false);
  shape.holes.push(Kit.holeOf(bore()));
  for (const [x, y] of Kit.circle(slots, oilR)) {
    const [c, s] = [x / oilR, y / oilR];
    const corner = (u: number, v: number): Vec2 => [x + c * u - s * v, y + s * u + c * v];
    const channel = [corner(-0.022, -0.036), corner(0.022, -0.036), corner(0.022, 0.036), corner(-0.022, 0.036)];
    shape.holes.push(new Path(Kit.holeOf(channel).getPoints()));
  }
  return shape;
}

/** The bore with all slots, as one outline. The middle of tooth 0 points along +X. */
function bore(): Vec2[] {
  return Array.from({ length: slots }, (_, i): Vec2[] => {
    const a = ((i + 0.5) / slots) * Math.PI * 2;
    const point = (r: number, side: number): Vec2 => [
      Math.cos(a) * r - Math.sin(a) * side,
      Math.sin(a) * r + Math.cos(a) * side,
    ];
    const lip = boreR + 0.012;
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
