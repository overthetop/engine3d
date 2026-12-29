import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { nuts } from '../shapes';

const [BOTTOM, TOP] = [-0.62, 4.15];
export const TIE_ROD_X = 0.48;

/** Tie rods: long bolts that press the cylinder frame, the frame box and the bedplate together. */
export function tierods(p: Part): void {
  const places = dims.mains.flatMap((z) => [-1, 1].map((s) => [s * TIE_ROD_X, z] as const));
  for (const [x, z] of places) {
    p.add('forged', Kit.at(Kit.cyl(0.042, TOP - BOTTOM + 0.32, 'y', 18), x, (TOP + BOTTOM) / 2, z));
    p.add('steel', Kit.at(Kit.cyl(0.046, 0.1, 'y', 18), x, TOP + 0.19, z)); // thread
    p.add('satin', Kit.at(Kit.ring(0.05, 0.105, 0.03, 'y', 16, 0), x, TOP + 0.016, z), Kit.at(Kit.ring(0.05, 0.105, 0.03, 'y', 16, 0), x, BOTTOM - 0.016, z)); // prettier-ignore
  }
  p.add('bolt', nuts(0.085, places.map(([x, z]) => [x, TOP + 0.03, z] as const), [0, 1, 0], 0.1)); // prettier-ignore
  p.add('bolt', nuts(0.085, places.map(([x, z]) => [x, BOTTOM - 0.03, z] as const), [0, -1, 0], 0.1)); // prettier-ignore
  for (const [x, z] of places) p.anchors.push([x, TOP, z]);
}
