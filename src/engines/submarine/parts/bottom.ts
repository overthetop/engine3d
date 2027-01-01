import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, boltsAround, onBothSides, slab } from '../shapes';
import { FRAME } from './block';

const TOP = -0.005;
const { front, back } = FRAME;
const LENGTH = front - back;
const MID = (front + back) / 2;
const WALL = 0.03;
const FLOOR = -0.86;

/** Oil pan: a welded box that slopes to the middle, hung under the foot of the frame. */
export function pan(p: Part): void {
  const half: Vec2[] = [[0.94, TOP], [0.94, -0.5], [0.72, FLOOR]]; // prettier-ignore
  const around = (grow: number): Vec2[] => [
    ...half.map(([x, y]): Vec2 => [x - grow, y + (y === FLOOR ? grow : 0)]),
    ...half.toReversed().map(([x, y]): Vec2 => [grow - x, y + (y === FLOOR ? grow : 0)]),
  ];
  const trough = Kit.poly([...around(0).toReversed(), ...around(WALL)]);
  p.add('enamel', Kit.at(Kit.ext(trough, LENGTH, { bevel: 0.006 }), 0, 0, MID));
  const arc = Array.from({ length: 13 }, (_, i): Vec2 => [Math.cos((i / 12) * Math.PI) * 0.34, TOP - Math.sin((i / 12) * Math.PI) * 0.34]); // prettier-ignore
  const end = Kit.poly([...around(0.008).toReversed(), ...arc]);
  for (const z of [front - 0.02, back + 0.02]) p.add('enamel', Kit.at(Kit.ext(end, 0.036, { bevel: 0.005 }), 0, 0, z));
  // Baffles keep the oil from rushing to one end when the boat dives
  const baffle = Kit.rect(1.7, 0.26, 0.02, 0, -0.63);
  for (const x of [-0.5, 0, 0.5]) baffle.holes.push(Kit.rectPath(0.18, 0.1, 0.03, x, -0.68));
  const inside = p.addHidden();
  p.mesh('enamel', [2.84, 1.01, -0.82, -2.04].map((z) => Kit.at(Kit.ext(baffle, 0.02, { bevel: 0 }), 0, 0, z)), inside); // prettier-ignore
  onBothSides((s) => {
    p.add('enamel', Kit.at(slab(0.13, 0.03, LENGTH, 0.006), s * 0.97, TOP - 0.016, MID));
    const rib = Kit.poly([[0.93, -0.5], [0.96, -0.5], [1.03, TOP - 0.03], [0.93, TOP - 0.03]].map(([x, y]): Vec2 => [s * x, y])); // prettier-ignore
    for (const z of dims.mains) p.add('enamel', Kit.at(Kit.ext(rib, 0.035, { bevel: 0 }), 0, 0, z));
    for (const z of [3.1, -0.5]) {
      // Hand hole for cleaning, on the sloping floor
      p.add('enamel', Kit.aim(Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.022], [0.09, 0.034], [0, 0.034]], 28), [s * 0.84, -0.668, z], [s * 0.85, -0.52, 0])); // prettier-ignore
    }
    p.anchors.push([s * 0.94, -0.3, 1]);
  });
  // Drain, and the gauge rod for the oil level
  p.add('brass', Kit.at(Kit.hex(0.05, 0.05), 0, FLOOR - 0.025, -2.5));
  p.add('steel', Kit.tube([[0.93, -0.3, 2.53], [1.02, -0.26, 2.53], [1.08, -0.14, 2.53], [1.09, -0.085, 2.53]], 0.015, 12, 8)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.torus(0.032, 0.008, 'x', 16, 6), 1.09, -0.053, 2.53));
}

/** Screen in the pan and the pipe to the oil pump. */
export function suction(p: Part): void {
  const y = -0.765;
  p.add('satin', Kit.at(Kit.cyl(0.085, 2.5, 'z', 20, 0), 0, y, 3.2));
  for (let i = 0; i < 20; i++) p.add('steel', Kit.at(Kit.torus(0.087, 0.006, 'z', 12, 3), 0, y, 2.04 + i * 0.122));
  p.add(
    'satin',
    Kit.at(Kit.cyl(0.1, 0.04, 'z', 24), 0, y, 1.95),
    Kit.at(Kit.ring(0.06, 0.13, 0.035, 'z', 30), 0, y, 4.635),
  );
  p.add('bolt', ...bolts(Kit.circle(8, 0.11).map(([a, b]): Vec3 => [a, y + b, 4.652]), [0, 0, 1], 0.014)); // prettier-ignore
  p.add('enamel', Kit.tube([[0, y, 4.64], [0, y, 4.95], [0, y + 0.01, 5.2], [0.03, y + 0.1, 5.3], [0.06, y + 0.26, 5.32], [0.06, -0.1, 5.32], [0.06, 0.3, 5.32]], 0.075, 28, 14)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.06, 0.13, 0.03, 'y', 26), 0.06, 0.3, 5.32));
  p.add('bolt', ...boltsAround(8, 0.108, [0.06, 0.315, 5.32], 1, 0.013));
  p.anchors.push([0.06, -0.1, 5.39]);
}
