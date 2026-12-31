import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { AXLE } from './pan';

const { y: Y, z: Z, end: END } = AXLE;
/** Middle of the pinion's shaft, which comes from the transfer box at the rear. */
const PINION_X = END + 0.42;

/** Front axle drive of the all-wheel drive: bolted to the pan, with one drive shaft passing through it. */
export function frontdiff(p: Part): void {
  const put = (g: BufferGeometry, x: number, side = 1) => Kit.at(g, side * x, Y, Z);
  // Housing around the ring gear, and the neck of the pinion
  p.add('alu', put(Kit.lathe([[0.1, 0], [0.38, 0], [0.42, 0.04], [0.44, 0.3], [0.4, 0.46], [0.26, 0.6], [0.2, 0.64], [0.2, 0.74], [0.1, 0.74]], 40, 'x'), END)); // prettier-ignore
  p.add('alu', Kit.at(Kit.lathe([[0.1, 0], [0.13, 0], [0.15, 0.04], [0.17, 0.3], [0.24, 0.56], [0.1, 0.56]], 30, 'z'), PINION_X, Y, Z - 0.88)); // prettier-ignore
  for (const a of [0.3, 1.3, 2.3, 3.3, 5.3]) p.add('alu', put(Kit.at(Kit.box(0.44, 0.05, 0.03, 0.01), 0.24, Math.sin(a) * 0.43, Math.cos(a) * 0.43, -a), END)); // prettier-ignore
  const flange = Kit.rect(0.9, 0.76, 0.12);
  Kit.hole(flange, 0, 0, 0.24);
  const corners: Vec2[] = [[-0.38, -0.31], [0.38, -0.31], [-0.38, 0.31], [0.38, 0.31]]; // prettier-ignore
  for (const side of [1, -1]) {
    p.add('alu', put(Kit.ext(flange, 0.05, { bevel: 0.008, curve: 12 }).rotateY(Math.PI / 2), END + 0.03, side));
    for (const [dz, dy] of corners) p.add('zinc', Kit.boltAt(0.045, 0.06, side * (END + 0.056), Y + dy, Z + dz, 0, 0, (-side * Math.PI) / 2)); // prettier-ignore
  }
  // Filler plug, and the breather on top
  p.add('zinc', Kit.at(Kit.hex(0.07, 0.04, 'x'), END + 0.5, Y - 0.24, Z + 0.2));
  p.add('plastic', Kit.at(Kit.cyl(0.03, 0.1, 'y', 12), END + 0.24, Y + 0.47, Z));
  // Bearing bracket on the other side
  p.add('alu', Kit.at(Kit.lathe([[0.17, 0], [0.32, 0], [0.24, 0.16], [0.21, 0.42], [0.21, 0.52], [0.17, 0.52]], 36, 'x').rotateY(Math.PI), -END - 0.05, Y, Z)); // prettier-ignore
  p.add('rubber', put(Kit.ring(0.08, 0.17, 0.04, 'x', 30), END + 0.55, -1), put(Kit.ring(0.08, 0.17, 0.04, 'x', 30), END + 0.74)); // prettier-ignore
  // Shaft through the tunnel, a joint with its boot at each end, and the flange of the propeller shaft
  p.add('steel', Kit.at(Kit.cyl(0.075, END * 2 + 1.4, 'x', 20), 0.05, Y, Z));
  for (const side of [1, -1]) joint(p, side, side > 0 ? END + 0.78 : END + 0.6);
  p.add('forged', Kit.at(Kit.ring(0.05, 0.2, 0.05, 'z', 32), PINION_X, Y, Z - 0.92), Kit.at(Kit.cyl(0.07, 0.16, 'z', 20), PINION_X, Y, Z - 0.86)); // prettier-ignore
  for (const [x, y] of Kit.circle(4, 0.15, Math.PI / 4)) p.add('zinc', Kit.at(Kit.hex(0.028, 0.03, 'z'), PINION_X + x, Y + y, Z - 0.95)); // prettier-ignore
  p.anchors.push([END + 0.3, Y, Z], [-END - 0.3, Y, Z]);
}

/** Outer shell of a drive shaft's inner joint, its boot, and the cut end of the shaft. */
function joint(p: Part, side: number, from: number): void {
  const put = (g: BufferGeometry) => Kit.at(side < 0 ? g.rotateY(Math.PI) : g, side * from, Y, Z);
  p.add(
    'forged',
    put(
      Kit.lathe(
        [
          [0, 0],
          [0.1, 0],
          [0.19, 0.05],
          [0.2, 0.28],
          [0, 0.28],
        ],
        30,
        'x',
      ),
    ),
  );
  const boot: Vec2[] = [[0.2, 0.26]];
  for (let i = 0; i < 4; i++) boot.push([0.215 - i * 0.032, 0.31 + i * 0.075], [0.17 - i * 0.03, 0.345 + i * 0.075]);
  boot.push([0.06, 0.62], [0, 0.62]);
  p.add('rubber', put(Kit.lathe(boot, 28, 'x')));
  p.add('zinc', put(Kit.at(Kit.ring(0.2, 0.21, 0.03, 'x', 30, 0), 0.265, 0, 0)));
  p.add('steel', put(Kit.at(Kit.cyl(0.05, 0.12, 'x', 16), 0.66, 0, 0)));
}
