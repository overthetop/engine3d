import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides } from '../shapes';

const Y = 1.105;
const X = 0.585;
const STACK_Z = -2.52;

/** Water-cooled exhaust manifolds along both sides, ending in a riser at the generator end. */
export function exhaust(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<typeof p.add>) => p.addBank(bank, ...args);
    for (const z of dims.cylinders) {
      // One cast section per cylinder: double-walled, with a branch that meets the exhaust ports
      add('heat', Kit.at(Kit.ext(Kit.rect(0.36, 0.38, 0.13), 0.54, { bevel: 0.022, round: 1, curve: 4 }), s * X, Y, z));
      add('heat', Kit.at(Kit.box(0.09, 0.2, 0.36, 0), s * 0.402, Y, z));
      for (const o of [-0.283, 0.283]) add('heat', Kit.at(Kit.ext(Kit.rect(0.43, 0.45, 0.14), 0.03, { bevel: 0.006, curve: 3 }), s * X, Y, z + o)); // prettier-ignore
      const corners: Vec2[] = [[-0.12, 0.2], [0.12, 0.2], [0.19, 0.08], [0.19, -0.08], [0.12, -0.2], [-0.12, -0.2]]; // prettier-ignore
      add(
        'bolt',
        ...bolts(
          corners.map(([a, b]): Vec3 => [s * X + s * a, Y + b, z + 0.298]),
          [0, 0, 1],
          0.014,
        ),
      );
      // Cover over the cleaning hole
      add('satin', Kit.aim(Kit.lathe([[0, 0], [0.12, 0], [0.12, 0.022], [0.085, 0.024], [0.07, 0.04], [0, 0.044]], 20), [s * (X + 0.178), Y, z], [s, 0, 0])); // prettier-ignore
      add(
        'bolt',
        ...bolts(
          Kit.circle(6, 0.1).map(([a, b]): Vec3 => [s * (X + 0.2), Y + a, z + b]),
          [s, 0, 0],
          0.013,
        ),
      );
      // Temperature probe
      add('brass', Kit.at(Kit.hex(0.022, 0.04), s * (X + 0.02), Y + 0.205, z - 0.17));
      add('steel', Kit.at(Kit.cyl(0.009, 0.05, 'y', 8), s * (X + 0.02), Y + 0.235, z - 0.17));
    }
    // Front end cap with the cooling-water inlet
    add('heat', Kit.at(Kit.ext(Kit.rect(0.4, 0.42, 0.13), 0.05, { bevel: 0.012 }), s * X, Y, 4.075));
    add('copper', Kit.tube([[s * X, Y - 0.05, 4.09], [s * X, Y - 0.05, 4.2], [s * X, Y - 0.12, 4.28], [s * X, Y - 0.27, 4.3]], 0.045, 16, 14)); // prettier-ignore
    add('bronze', Kit.at(Kit.ring(0.03, 0.075, 0.025, 'y', 20), s * X, Y - 0.28, 4.3));
    // Riser
    const [x, top] = [s * 0.68, 3.1];
    add('heat', Kit.tube([[s * X, Y, -1.94], [s * X, Y, -2.12], [s * 0.62, Y + 0.05, -2.36], [s * 0.67, Y + 0.24, -2.5], [x, Y + 0.5, STACK_Z], [x, 2.3, STACK_Z], [x, top, STACK_Z]], 0.165, 34, 20)); // prettier-ignore
    add('heat', Kit.at(Kit.ring(0.13, 0.225, 0.04, 'z', 32), s * X, Y, -1.965));
    for (const y of [1.72, 2.45]) add('heat', Kit.at(Kit.ring(0.16, 0.225, 0.045, 'y', 32), x, y, STACK_Z));
    add('forged', Kit.at(Kit.ring(0.13, 0.25, 0.045, 'y', 36), x, top, STACK_Z));
    add('dark', Kit.at(Kit.cyl(0.135, 0.01, 'y', 28, 0), x, top - 0.02, STACK_Z));
    add('bolt', ...bolts(Kit.circle(10, 0.215).map(([a, b]): Vec3 => [x + a, top + 0.0225, STACK_Z + b]), [0, 1, 0], 0.016)); // prettier-ignore
    add(
      'bolt',
      ...bolts(
        Kit.circle(8, 0.2).map(([a, b]): Vec3 => [x + a, 1.742, STACK_Z + b]),
        [0, 1, 0],
        0.014,
      ),
    );
    add(
      'bolt',
      ...bolts(
        Kit.circle(8, 0.2).map(([a, b]): Vec3 => [x + a, 2.472, STACK_Z + b]),
        [0, 1, 0],
        0.014,
      ),
    );
    p.anchors.push([s * X, Y, 1.05], [x, 2, STACK_Z]);
  });
}
