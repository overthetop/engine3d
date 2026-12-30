import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';

const Z = -3.6;

/** Housing around the flywheel. The gearbox bolts to its rear face. */
export function flywheelcase(p: Part): void {
  const rim = Kit.circle(48, 1.42);
  const ring = Kit.poly(rim);
  Kit.hole(ring, 0, 0, 1.34);
  p.add('olive', Kit.at(Kit.ext(ring, 0.56, { bevel: 0.012, curve: 32 }), 0, 0, Z));
  const front = Kit.poly(rim);
  Kit.hole(front, 0, 0, 0.42);
  p.add('olive', Kit.at(Kit.ext(front, 0.05, { bevel: 0.01, curve: 28 }), 0, 0, Z + 0.29));
  const flange = Kit.poly(Kit.circle(64, 1.53));
  flange.holes.push(Kit.poly(Kit.circle(64, 1.36)));
  for (const [x, y] of Kit.circle(24, 1.475, 0.13)) Kit.hole(flange, x, y, 0.022);
  p.add('olive', Kit.at(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 4 }), 0, 0, Z - 0.28));
  for (const [x, y] of Kit.circle(24, 1.475)) p.add('zinc', Kit.at(Kit.hex(0.028, 0.04, 'z'), x, y, Z - 0.23));
  // Ribs around the outside, and feet that carry the rear of the engine
  Kit.circle(16, 1.44).forEach(([x, y], i) => p.add('olive', Kit.at(Kit.box(0.09, 0.05, 0.46, 0.012), x, y, Z + 0.01, 0, 0, (i * Math.PI) / 8))); // prettier-ignore
  for (const side of [-1, 1]) {
    const foot: Vec2[] = [
      [0.95, -1.02],
      [1.78, -0.72],
      [1.78, -0.6],
      [1.2, -0.45],
    ];
    const outline = side > 0 ? foot : foot.map(([x, y]): Vec2 => [-x, y]).reverse();
    p.add('olive', Kit.at(Kit.ext(Kit.poly(outline), 0.42, { bevel: 0.014 }), 0, 0, Z + 0.02));
    for (const dz of [-0.12, 0.12]) p.add('zinc', Kit.at(Kit.hex(0.045, 0.06), side * 1.66, -0.6, Z + dz));
  }
  // Window for the timing marks
  p.add('alu', Kit.at(Kit.box(0.2, 0.03, 0.26, 0.01), 0, 1.43, Z));
  for (const x of [-0.075, 0.075]) for (const dz of [-0.1, 0.1]) p.add('zinc', Kit.at(Kit.hex(0.013, 0.02), x, 1.452, Z + dz)); // prettier-ignore
  p.anchors.push([1.0, 1.0, Z - 0.28], [-1.0, 1.0, Z - 0.28]);
}
