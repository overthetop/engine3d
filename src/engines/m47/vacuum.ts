import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import type { Vec3 } from '../../types';

/** From the foot of a vacuum valve to the socket for its plug. */
export const VALVE_LENGTH = 0.26;

/** Electric valve that passes some of the vacuum on to a capsule. It lies across the engine, with its socket outward. */
export function vacuumValve(p: Part, [x, y, z]: Vec3, side: 1 | -1): void {
  const put = (g: ReturnType<typeof Kit.cyl>, along: number, dy = 0, dz = 0) => Kit.at(g, x + side * along, y + dy, z + dz); // prettier-ignore
  p.add('black', put(Kit.cyl(0.085, 0.16, 'x', 26), 0.1), put(Kit.cyl(0.06, 0.09, 'x', 22), 0.215));
  p.add('satin', put(Kit.ring(0.08, 0.1, 0.06, 'x', 26), 0.1), put(Kit.box(0.02, 0.26, 0.13, 0.006), 0.01));
  p.add('zinc', put(Kit.hex(0.03, 0.03, 'x'), 0.035, -0.11));
  p.add('plastic', ...[-0.035, 0.035].map((dz) => put(Kit.cyl(0.017, 0.1, 'y', 10), 0.1, 0.12, dz)));
}

/** Thin hose from the upper end of a valve. */
export const vacuumHose = (p: Part, path: readonly Vec3[]) => p.add('rubber', Kit.tube([...path], 0.021, path.length * 6, 6)); // prettier-ignore
