import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { TankMoving } from '../moving';
import { mesh } from '../shapes';

const Y = -0.9;
/** Half the distance between the shafts. */
const X = 0.14;

/** Three gear pumps in one body: one feeds the bearings, two draw the pan empty from either end. */
export function oilpump(p: Part, moving: TankMoving): void {
  moving.pumps = [];
  const body = Kit.rect(0.74, 0.34, 0.16);
  for (const x of [-X, X]) Kit.hole(body, x, 0, 0.158);
  for (const z of [2.62, 2.82]) p.add('alu', Kit.at(Kit.ext(body.clone(), 0.17, { bevel: 0.01, curve: 24 }), 0, Y, z));
  for (const z of [2.5, 2.72, 2.94]) p.add('satin', Kit.at(Kit.ext(Kit.rect(0.76, 0.34, 0.16), 0.03, { bevel: 0.006, curve: 18 }), 0, Y, z)); // prettier-ignore
  for (const [i, x] of [-X, X].entries()) {
    const spin = new Group();
    spin.position.set(x, Y, 0);
    p.content.add(spin);
    const gear = (z: number) => Kit.at(Kit.gear(0.155, 12, 0.15, { depth: 0.035 }).rotateZ(i ? mesh({ teeth: 12, turn: 0 }, 12, 0) : 0), 0, 0, z); // prettier-ignore
    p.mesh('steel', [gear(2.62), gear(2.82), Kit.at(Kit.cyl(0.05, 0.62, 'z', 18), 0, 0, 2.78)], spin);
    if (!i) p.mesh('forged', [Kit.at(Kit.gear(0.2, 24, 0.07, { bore: 0.05, depth: 0.03 }), 0, 0, 3.05)], spin);
    moving.pumps.push({ spin, ratio: i ? -1.5 : 1.5 });
  }
  for (const [x, y] of [
    [-0.33, 0.1],
    [0.33, 0.1],
    [-0.33, -0.1],
    [0.33, -0.1],
    [0, 0.145],
    [0, -0.145],
  ])
    // prettier-ignore
    p.add('bolt', Kit.at(Kit.hex(0.022, 0.03, 'z'), x, Y + y, 2.97));
  // Pickups at both ends, with strainers, and the pressure pipe
  const pipe = (z: number, x: number) =>
    Kit.tube([[x, Y, 2.48], [x, Y - 0.02, 2.3], [x * 0.8, Y - 0.04, z + 0.3], [0, Y - 0.06, z + 0.12], [0, Y - 0.12, z]], 0.055, 40, 12); // prettier-ignore
  p.add('satin', pipe(-2.1, 0.3), Kit.tube([[-0.3, Y, 2.48], [-0.28, Y - 0.04, 2.36], [-0.12, Y - 0.1, 2.22], [0, Y - 0.12, 2.1]], 0.055, 20, 12)); // prettier-ignore
  for (const z of [-2.1, 2.1]) {
    p.add('alu', Kit.at(Kit.lathe([[0, 0.08], [0.17, 0.02], [0.17, 0], [0, 0]].reverse() as [number, number][], 28), 0, Y - 0.15, z)); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(0.15, 0.006, 'y', 24, 0), 0, Y - 0.154, z));
  }
  for (const z of [1.2, 0, -1.2]) p.add('zinc', Kit.at(Kit.ring(0.054, 0.072, 0.05, 'z', 18), 0.27, Y - 0.03, z));
  p.anchors.push([0, Y, 2.95]);
}
