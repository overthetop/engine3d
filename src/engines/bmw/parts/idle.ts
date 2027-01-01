import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { onIntake } from '../shapes';

/** Pipe above the throttles that feeds air past them when the engine idles. */
const PIPE = onIntake(0.78, 0.46);
/** Middle of the valve below the throttles, between cylinders 2 and 3. */
export const IDLE = { x: 1.66, y: 2.4, z: 0.91 };

/** Pipe with one short hose for every cylinder. */
export function airpipe(p: Part): void {
  const [x, y] = PIPE;
  p.add('plastic', Kit.at(Kit.cyl(0.062, 5.0, 'z', 16), x, y, 0));
  for (const z of [-2.5, 2.5]) p.add('plastic', Kit.at(Kit.cyl(0.07, 0.03, 'z', 16), x, y, z));
  for (const z of dims.bores) {
    const [tx, ty] = onIntake(0.4, 0.27);
    p.add('rubber', Kit.tube([[x, y, z + 0.13], [(x + tx) / 2 + 0.02, (y + ty) / 2 + 0.02, z + 0.13], [tx, ty, z + 0.13]], 0.042, 6, 9)); // prettier-ignore
  }
  p.anchors.push([x, y, 1.8], [x, y, -1.8]);
}

/** Valve with a motor that lets just enough air past the closed throttles, with its two hoses. */
export function idlevalve(p: Part): void {
  const { x, y, z } = IDLE;
  p.add('satin', Kit.at(Kit.lathe([[0, -0.24], [0.13, -0.24], [0.145, -0.22], [0.145, 0.1], [0.13, 0.12], [0, 0.12]], 28, 'z'), x, y, z)); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.13, 0.14, 'z', 24, 0.01), x, y, z - 0.29));
  p.add('zinc', Kit.at(Kit.ring(0.144, 0.156, 0.05, 'z', 28, 0), x, y, z - 0.08));
  const [px, py] = PIPE;
  const way = [onIntake(0.84, -0.5), onIntake(0.8, 0), onIntake(0.79, 0.3)].map(([a, b]) => [a, b, z] as const);
  p.add('rubber', Kit.tube([[x, y + 0.1, z], ...way, [px, py, z]], 0.052, 30, 10));
  // The other hose takes the air from the plenum
  p.add('rubber', Kit.tube([[x + 0.1, y, z], [x + 0.32, y + 0.02, z], [x + 0.6, y + 0.28, z], [x + 0.72, y + 0.72, z]], 0.06, 20, 11)); // prettier-ignore
  p.anchors.push([x, y, z]);
}
