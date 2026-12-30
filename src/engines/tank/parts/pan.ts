import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';

const LENGTH = 6.5;

/** Shallow pan of a dry-sump engine: it only catches the oil, which pumps return to a separate tank. */
export function pan(p: Part): void {
  const outside: Vec2[] = [
    [-1.24, -0.64],
    [-1.24, -0.72],
    [-1.14, -0.74],
    [-0.98, -0.98],
    [-0.6, -1.12],
    [0.6, -1.12],
    [0.98, -0.98],
    [1.14, -0.74],
    [1.24, -0.72],
    [1.24, -0.64],
  ];
  const inside: Vec2[] = [
    [1.08, -0.64],
    [1.08, -0.76],
    [0.95, -0.94],
    [0.58, -1.07],
    [-0.58, -1.07],
    [-0.95, -0.94],
    [-1.08, -0.76],
    [-1.08, -0.64],
  ];
  p.add('olive', Kit.ext(Kit.poly([...outside, ...inside]), LENGTH, { bevel: 0.01 }));
  const end = Kit.poly(outside);
  for (const f of [1, -1]) p.add('olive', Kit.at(Kit.ext(end, 0.06, { bevel: 0.012 }), 0, 0, (f * LENGTH) / 2));
  for (const side of [-1, 1]) {
    p.add('rubber', Kit.at(Kit.box(0.14, 0.014, LENGTH - 0.02, 0.003), side * 1.165, -0.634, 0));
    for (let i = 0; i < 20; i++) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035), side * 1.19, -0.74, -3.1 + i * 0.326));
    for (const x of [0.2, 0.42]) p.add('olive', Kit.at(Kit.box(0.045, 0.04, LENGTH - 0.3, 0.012), side * x, -1.13, 0));
  }
  for (let i = 0; i < 9; i++) p.add('olive', Kit.at(Kit.box(1.16, 0.045, 0.05, 0.012), 0, -1.13, -2.8 + i * 0.7));
  // Two wells with drain plugs, so that oil is found when the tank stands on a slope
  for (const z of [-2.1, 2.1]) {
    p.add('olive', Kit.at(Kit.loft([{ y: 0, w: 0.72, d: 0.72, r: 0.16 }, { y: 0.16, w: 0.9, d: 0.9, r: 0.2 }]), 0, -1.26, z)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.08, 0.06), 0, -1.28, z));
    for (const [x, dz] of Kit.circle(8, 0.29)) p.add('zinc', Kit.at(Kit.hex(0.02, 0.03), x, -1.265, z + dz));
  }
  p.anchors.push([1.1, -0.74, 2.6], [-1.1, -0.74, 2.6], [1.1, -0.74, -2.6], [-1.1, -0.74, -2.6]);
}
