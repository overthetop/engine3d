import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { bushing, MOUNT_BOLTS, MOUNT_Y, MOUNTS } from '../layout';

const [X, Y, Z] = MOUNTS.left;

/** Left mount: a bracket of its own that reaches over the inverter, so it has to come off before it. */
export function leftmount(p: Part): void {
  const foot = Kit.poly(Kit.hull(MOUNT_BOLTS.map(([x, z]) => [x, -z, 0.1])));
  for (const [x, z] of MOUNT_BOLTS) Kit.hole(foot, x, -z, 0.04);
  p.add('alu', Kit.plan(foot, MOUNT_Y, MOUNT_Y + 0.1, { bevel: 0.014 }));
  for (const [x, z] of MOUNT_BOLTS) p.add('alu', Kit.at(Kit.ring(0.04, 0.075, 0.14, 'y', 24), x, MOUNT_Y + 0.07, z));
  // Two cheeks from the foot to the eye, with a rib between them
  for (const dx of [-0.16, 0.16]) p.add('alu', cheek(0.05, 0).translate(X + dx, 0, 0));
  p.add('alu', Kit.at(Kit.box(0.3, 0.05, 0.5, 0.012), X, 1.39, -2.36, 0.62));
  p.add('alu', Kit.at(Kit.ring(0.145, 0.205, 0.24, 'z', 48, 0.012), X, Y, Z));
  bushing(p, MOUNTS.left);
  p.anchors.push([X, Y + 0.18, Z]);
}

/** Outline of a cheek seen from the side, as a plate across X. */
function cheek(thick: number, shrink: number): BufferGeometry {
  const outline = Kit.hull([[-2.02, MOUNT_Y + 0.07, 0.06 - shrink], [-2.3, MOUNT_Y + 0.07, 0.06 - shrink], [Z + 0.04, Y - 0.02, 0.15 - shrink]], 0, 32); // prettier-ignore
  const shape = Kit.poly(outline);
  Kit.hole(shape, -2.3, 1.34, 0.06);
  return Kit.at(Kit.ext(shape, thick, { bevel: 0.012 }), 0, 0, 0, 0, -Math.PI / 2);
}

/** Three bolts of the left mount. */
export function mountbolts(p: Part): void {
  for (const [x, z] of MOUNT_BOLTS) {
    p.add('zinc', Kit.boltAt(0.05, 0.06, x, MOUNT_Y + 0.14, z));
    p.add('steel', Kit.at(Kit.cyl(0.036, 0.36, 'y', 10, 0), x, MOUNT_Y - 0.04, z));
  }
  p.anchors.push([MOUNT_BOLTS[1][0], MOUNT_Y + 0.2, MOUNT_BOLTS[1][1]]);
}
