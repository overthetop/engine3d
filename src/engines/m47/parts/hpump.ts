import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HP_PUMP, HP_RATIO } from '../chain';
import type { M47Moving } from '../moving';
import { HALF } from '../shapes';
import { RAIL, RAIL_INLET } from './injectors';

const [X, Y] = HP_PUMP;
/** Middle of the three pumping cylinders. */
const Z = 1.5;
/** Valve that meters the fuel, on the rear of the pump. */
export const METERING = [X + 0.22, Y - 0.12, 1.02] as const;

/** High-pressure pump: three plungers around one eccentric shaft, driven by the chain. */
export function hpump(p: Part, moving: M47Moving): void {
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, X, Y, z);
  // Flange on the timing case, and the housing
  const flange = Kit.poly(Kit.hull(Kit.circle(3, 0.3, 0.5).map(([x, y]) => [x, y, 0.075] as const)).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('diecast', put(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 2 }), HALF - 0.04));
  p.add('zinc', Kit.boltsOn(Kit.circle(3, 0.3, 0.5).map(([x, y]) => [X + x, Y + y]), HALF - 0.076, -1, 0.034)); // prettier-ignore
  p.add('diecast', put(Kit.lathe([[0, -0.36], [0.17, -0.36], [0.2, -0.33], [0.21, -0.2], [0.25, -0.17], [0.25, 0.17], [0.21, 0.22], [0.2, 0.42], [0, 0.42]], 40, 'z'), Z)); // prettier-ignore
  // Three heads, 120° apart, each over one plunger
  for (const a of [Math.PI / 2, Math.PI / 2 + (Math.PI * 2) / 3, Math.PI / 2 - (Math.PI * 2) / 3]) {
    const way = [Math.cos(a), Math.sin(a), 0] as const;
    const aim = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, [X, Y, Z], way);
    p.add('diecast', aim(Kit.at(Kit.cyl(0.14, 0.16, 'y', 26), 0, 0.27, 0)));
    p.add('forged', aim(Kit.at(Kit.box(0.27, 0.09, 0.27, 0.02), 0, 0.375, 0)));
    for (const [dx, dz] of Kit.circle(4, 0.14, Math.PI / 4)) p.add('zinc', aim(Kit.at(Kit.hex(0.026, 0.04), dx, 0.435, dz))); // prettier-ignore
    p.add('zinc', aim(Kit.at(Kit.hex(0.06, 0.05), 0, 0.44, 0)));
    // Plunger inside, on the ring around the eccentric
    p.mesh('steel', [aim(Kit.at(Kit.cyl(0.035, 0.18, 'y', 12), 0, 0.23, 0))], p.addHidden());
  }
  const [mx, my, mz] = METERING;
  p.add('zinc', Kit.at(Kit.cyl(0.075, 0.16, 'z', 24), mx, my, mz + 0.1));
  p.add('black', Kit.at(Kit.cyl(0.08, 0.07, 'z', 24), mx, my, mz));
  p.add('diecast', Kit.at(Kit.box(0.3, 0.2, 0.09, 0.02), X + 0.12, Y - 0.1, 1.2));
  lines(p);
  const inside = p.addHidden();
  const spin = p.addGroup(X, Y, 0, inside);
  p.mesh('steel', [Kit.at(Kit.cyl(0.07, 0.9, 'z', 22), 0, 0, 1.85), Kit.at(Kit.cyl(0.11, 0.16, 'z', 26), 0.03, 0, Z)], spin); // prettier-ignore
  moving.hpump = { spin, ratio: HP_RATIO };
  p.anchors.push([X, Y, Z]);
}

/** Steel line up to the rail, and the hoses that bring the fuel and take back what is left over. */
function lines(p: Part): void {
  p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'x', 14), X + 0.27, Y + 0.12, 1.62), Kit.at(Kit.hex(0.05, 0.07, 'x'), X + 0.34, Y + 0.12, 1.62)); // prettier-ignore
  p.add('zinc', Kit.tube([[X + 0.36, Y + 0.12, 1.62], [X + 0.44, Y + 0.16, 1.62], [X + 0.48, Y + 0.36, 1.56], [X + 0.42, Y + 0.72, 1.32], [X + 0.18, Y + 1.0, 1.02], [RAIL.x, Y + 1.3, 0.91], [RAIL.x, Y + 1.8, 0.89], [RAIL.x, RAIL.y - 0.2, RAIL_INLET], [RAIL.x, RAIL.y - 0.12, RAIL_INLET]], 0.03, 70, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.052, 0.075), RAIL.x, RAIL.y - 0.14, RAIL_INLET));
  for (const [dy, dz, finish] of [
    [0.02, 0, 'satin'],
    [-0.15, 0, 'brass'],
  ] as const) {
    const y = Y + dy;
    p.add(finish, Kit.at(Kit.cyl(0.036, 0.1, 'z', 14), X - 0.08, y, 1.1 + dz));
    p.add('rubber', Kit.tube([[X - 0.08, y, 1.08], [X - 0.07, y, 0.98], [X + 0.02, y - 0.02, 0.88], [X + 0.12, y - 0.04, 0.8]], 0.05, 20, 12)); // prettier-ignore
    p.add('dark', Kit.aim(Kit.cyl(0.036, 0.006, 'y', 12, 0), [X + 0.121, y - 0.0405, 0.799], [0.1, -0.02, -0.08]));
    p.add('zinc', Kit.at(Kit.ring(0.05, 0.058, 0.03, 'z', 18, 0), X - 0.08, y, 1.05));
  }
}
