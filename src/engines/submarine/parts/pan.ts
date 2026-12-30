import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { bolts, onBothSides } from '../shapes';
import { FRAME } from './block';

const { foot, front, back } = FRAME;
const TOP = foot - 0.005;
const LENGTH = front - back;
const MID = (front + back) / 2;

/** Oil pan: a welded trough that slopes to the middle, with drains, level gauge and mounting rails. */
export function pan(p: Part): void {
  const trough = Kit.poly([
    [-0.56, TOP],
    [-0.56, -0.56],
    [-0.36, -0.76],
    [0.36, -0.76],
    [0.56, -0.56],
    [0.56, TOP],
    [0.525, TOP],
    [0.525, -0.545],
    [0.345, -0.725],
    [-0.345, -0.725],
    [-0.525, -0.545],
    [-0.525, TOP],
  ]);
  p.add('iron', Kit.at(Kit.ext(trough, LENGTH, { bevel: 0.006 }), 0, 0, MID));
  const end: Vec2[] = [[-0.55, TOP], [-0.55, -0.56], [-0.355, -0.75], [0.355, -0.75], [0.55, -0.56], [0.55, TOP]]; // prettier-ignore
  for (const z of [front - 0.018, back + 0.018])
    p.add('iron', Kit.at(Kit.ext(Kit.poly(end), 0.034, { bevel: 0.005 }), 0, 0, z));
  // Baffles keep the oil from rushing to one end when the boat dives
  for (const z of [2.6, 1.05, -0.5, -1.95]) p.add('iron', Kit.at(Kit.box(1.04, 0.2, 0.02, 0.004), 0, -0.5, z));
  onBothSides((s) => {
    p.add('iron', Kit.at(Kit.box(0.2, 0.04, LENGTH, 0.008), s * 0.65, TOP - 0.022, MID));
    for (let i = 0; i < 12; i++) {
      p.add('iron', Kit.at(Kit.loft([{ y: -0.58, w: 0.03, d: 0.026, r: 0.004, x: s * 0.572 }, { y: TOP - 0.035, w: 0.17, d: 0.026, r: 0.004, x: s * 0.64 }]), 0, 0, 3.75 - i * 0.6)); // prettier-ignore
    }
    for (const z of [2, -0.6]) {
      p.add('satin', Kit.aim(Kit.lathe([[0, 0], [0.075, 0], [0.075, 0.02], [0.05, 0.03], [0, 0.03]], 24), [s * 0.45, -0.67, z], [s, -1, 0])); // prettier-ignore
      p.add('brass', Kit.aim(Kit.at(Kit.hex(0.035, 0.04), 0, 0.04, 0), [s * 0.455, -0.675, z], [s, -1, 0]));
    }
    p.anchors.push([s * 0.55, -0.55, 1]);
  });
  // Dipstick
  p.add(
    'steel',
    Kit.tube(
      [
        [0.57, -0.52, 0.6],
        [0.64, -0.5, 0.6],
        [0.8, -0.42, 0.6],
        [0.83, -0.3, 0.6],
      ],
      0.014,
      14,
      8,
    ),
  );
  p.add('yellow', Kit.at(Kit.torus(0.03, 0.008, 'x', 16, 6), 0.835, -0.27, 0.6));
  p.add(
    'bolt',
    ...bolts(
      [-0.45, -0.15, 0.15, 0.45].map((x): Vec3 => [x, -0.45, front]),
      [0, 0, 1],
      0.018,
    ),
  );
}
