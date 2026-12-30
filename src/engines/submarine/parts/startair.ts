import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts } from '../shapes';

const X = 0.62;
const Y = 1.42;

/** Starting air: a header pipe along the engine, and a check valve in every cylinder. */
export function startair(p: Part): void {
  p.add('anod', Kit.at(Kit.cyl(0.042, 5.95, 'z', 20), X, Y, 1.15));
  for (const z of dims.cylinders) {
    p.add(
      'anod',
      Kit.at(Kit.cyl(0.026, 0.13, 'x', 14), 0.545, Y, z),
      Kit.at(Kit.torus(0.043, 0.012, 'z', 18, 6), X, Y, z),
    );
    p.add('bronze', Kit.at(Kit.lathe([[0, 0.28], [0.02, 0.28], [0.024, 0.36], [0.04, 0.37], [0.04, 0.46], [0.03, 0.48], [0, 0.48]], 18, 'x'), 0, Y, z)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.036, 0.035, 'x'), 0.485, Y, z));
    p.add('satin', Kit.at(Kit.box(0.02, 0.11, 0.05, 0.004), 0.42, Y, z));
    p.add(
      'bolt',
      ...bolts(
        [-0.044, 0.044].map((y): Vec3 => [0.43, Y + y, z]),
        [1, 0, 0],
        0.01,
      ),
    );
  }
  for (const z of [2.25, -0.15]) {
    p.add('anod', Kit.at(Kit.ring(0.03, 0.072, 0.02, 'z', 20), X, Y, z + 0.311), Kit.at(Kit.ring(0.03, 0.072, 0.02, 'z', 20), X, Y, z + 0.289)); // prettier-ignore
  }
  // Main valve with its handwheel at the front
  p.add('bronze', Kit.at(Kit.lathe([[0, 3.98], [0.06, 3.98], [0.07, 4], [0.095, 4.06], [0.095, 4.12], [0.07, 4.18], [0.06, 4.2], [0, 4.2]], 24, 'z'), X, Y, 0)); // prettier-ignore
  p.add('bronze', Kit.at(Kit.cyl(0.045, 0.14, 'x', 18), X + 0.11, Y, 4.09));
  p.add('steel', Kit.at(Kit.cyl(0.013, 0.16, 'x', 10), X + 0.24, Y, 4.09));
  p.add('red', Kit.at(Kit.torus(0.09, 0.012, 'x', 28, 8), X + 0.3, Y, 4.09), Kit.at(Kit.cyl(0.025, 0.03, 'x', 14), X + 0.3, Y, 4.09)); // prettier-ignore
  for (let i = 0; i < 4; i++)
    p.add('red', Kit.at(Kit.cyl(0.008, 0.18, 'y', 8, 0), X + 0.3, Y, 4.09, (i * Math.PI) / 4));
  p.add('anod', Kit.tube([[X, Y, 4.18], [X + 0.01, Y, 4.3], [X + 0.1, Y - 0.02, 4.38], [X + 0.24, Y - 0.05, 4.4]], 0.042, 18, 16)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.03, 0.075, 0.025, 'x', 20), X + 0.25, Y - 0.052, 4.4));
  p.anchors.push([X, Y, 1.05], [X, Y, 4.1]);
}
