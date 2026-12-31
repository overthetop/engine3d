import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';

/** Middle of each arm along the engine, and of its rubber mount across it. */
const Z = 0.2;
const X = 1.78;
const TOP = -0.42;

/** Cast arms on both sides of the block. Each rests on a mount of rubber and liquid that keeps the shaking away. */
export function mounts(p: Part): void {
  for (const side of [-1, 1]) {
    const arm: Vec2[] = [[1.05, 0.36], [1.18, 0.36], [1.6, -0.22], [2.0, -0.32], [2.0, TOP], [1.54, TOP], [1.05, -0.02]]; // prettier-ignore
    const shape = Kit.poly(side > 0 ? arm.toReversed() : arm.map(([x, y]): Vec2 => [-x, y]));
    for (const dz of [-0.2, 0.2]) p.add('alu', Kit.at(Kit.ext(shape, 0.05, { bevel: 0.01 }), 0, 0, Z + dz));
    p.add('alu', Kit.at(Kit.box(0.06, 0.5, 0.56, 0.02), side * 1.09, 0.16, Z), Kit.at(Kit.box(0.48, 0.07, 0.42, 0.02), side * X, TOP + 0.035, Z)); // prettier-ignore
    p.add('alu', Kit.at(Kit.box(0.7, 0.05, 0.4, 0.014), side * 1.38, 0.07, Z, 0, 0, side * -0.95));
    for (const dz of [-0.2, 0.2]) for (const y of [0.32, 0.0]) p.add('zinc', Kit.boltAt(0.05, 0.06, side * 1.12, y, Z + dz * 1.15, 0, 0, (-side * Math.PI) / 2)); // prettier-ignore
    // Mount with its stud and nut
    p.add('gloss', Kit.at(Kit.lathe([[0, -0.42], [0.2, -0.42], [0.25, -0.38], [0.25, -0.18], [0.27, -0.17], [0.27, -0.14], [0.2, -0.12], [0, -0.12]], 34), side * X, TOP, Z)); // prettier-ignore
    p.add('rubber', Kit.at(Kit.lathe([[0, -0.13], [0.19, -0.13], [0.15, -0.05], [0.1, -0.02], [0, -0.02]], 30), side * X, TOP, Z)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.cyl(0.05, 0.2, 'y', 14), side * X, TOP + 0.04, Z), Kit.at(Kit.hex(0.075, 0.06), side * X, TOP + 0.1, Z)); // prettier-ignore
    p.add('gloss', Kit.at(Kit.box(0.66, 0.025, 0.14, 0.008), side * X, TOP - 0.155, Z));
    p.anchors.push([side * 1.3, 0.1, Z], [side * X, TOP - 0.25, Z]);
  }
}
