import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { HP_PUMP, HP_RATIO } from '../chain';
import type { M47Moving } from '../moving';
import { HALF } from '../shapes';

const [X, Y] = HP_PUMP;
/** Middle of the three pumping cylinders. */
const Z = 1.5;
/** Valve that meters the fuel, on the rear of the pump. */
export const METERING = [X + 0.22, Y - 0.12, 1.02] as const;

/** High-pressure pump: three plungers around one eccentric shaft, driven by the chain. */
export function hpump(p: Part, moving: M47Moving): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, X, Y, z);
  // Steel gasket and flange on the front of the block, and the housing
  const flange = Kit.poly(Kit.hull(Kit.circle(3, 0.3, 0.5).map(([x, y]) => [x, y, 0.075] as const)).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('satin', put(Kit.ext(flange, 0.008, { bevel: 0, curve: 2 }), HALF));
  p.add('diecast', put(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 2 }), HALF - 0.04));
  p.add('zinc', Kit.boltsOn(Kit.circle(3, 0.3, 0.5).map(([x, y]) => [X + x, Y + y]), HALF - 0.076, -1, 0.034)); // prettier-ignore
  p.add('diecast', put(Kit.lathe([[0, -0.36], [0.17, -0.36], [0.2, -0.33], [0.21, -0.2], [0.25, -0.17], [0.25, 0.17], [0.21, 0.22], [0.2, 0.42], [0, 0.42]], 40, 'z'), Z)); // prettier-ignore
  const plungers: BufferGeometry[] = [];
  // Three heads, 120° apart, each over one plunger
  for (const a of [Math.PI / 2, Math.PI / 2 + (Math.PI * 2) / 3, Math.PI / 2 - (Math.PI * 2) / 3]) {
    const way = [Math.cos(a), Math.sin(a), 0] as const;
    const aim = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, [X, Y, Z], way);
    p.add('diecast', aim(Kit.at(Kit.cyl(0.14, 0.16, 'y', 26), 0, 0.27, 0)));
    p.add('forged', aim(Kit.at(Kit.box(0.27, 0.09, 0.27, 0.02), 0, 0.375, 0)));
    for (const [dx, dz] of Kit.circle(4, 0.14, Math.PI / 4)) p.add('zinc', aim(Kit.at(Kit.hex(0.026, 0.04), dx, 0.435, dz))); // prettier-ignore
    p.add('zinc', aim(Kit.at(Kit.hex(0.06, 0.05), 0, 0.44, 0)));
    // Plunger inside, on the ring around the eccentric
    plungers.push(aim(Kit.at(Kit.cyl(0.035, 0.18, 'y', 12), 0, 0.23, 0)));
  }
  const inside = p.addHidden();
  p.mesh('steel', plungers, inside);
  const [mx, my, mz] = METERING;
  p.add('zinc', Kit.at(Kit.cyl(0.075, 0.16, 'z', 24), mx, my, mz + 0.1));
  p.add('black', Kit.at(Kit.cyl(0.08, 0.07, 'z', 24), mx, my, mz));
  p.add('diecast', Kit.at(Kit.box(0.3, 0.2, 0.09, 0.02), X + 0.12, Y - 0.1, 1.2));
  // Connections for the line to the rail and for the hoses
  p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'x', 14), X + 0.27, Y + 0.12, 1.62));
  p.add('satin', Kit.at(Kit.cyl(0.036, 0.1, 'z', 14), X - 0.08, Y + 0.02, 1.1));
  p.add('brass', Kit.at(Kit.cyl(0.036, 0.1, 'z', 14), X - 0.08, Y - 0.15, 1.1));
  const spin = turning(moving, p.addGroup(X, Y, 0, inside), HP_RATIO);
  p.mesh('steel', [Kit.at(Kit.cyl(0.07, 0.9, 'z', 22), 0, 0, 1.85), Kit.at(Kit.cyl(0.11, 0.16, 'z', 26), 0.03, 0, Z)], spin); // prettier-ignore
  p.anchors.push([X, Y, Z]);
}
