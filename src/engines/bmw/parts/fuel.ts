import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { onIntake } from '../shapes';

/** Foot of an injector on its throttle body, and the direction of its axis. */
const FOOT = onIntake(0.27, 0.27);
const AXIS: Vec3 = [0.1, 1, 0];
/** Middle of the fuel rail. */
export const RAIL = [FOOT[0] + 0.054, FOOT[1] + 0.54] as const;

/** A point on an injector's axis, above its foot. */
export const onInjector = (up: number, z: number): Vec3 => [FOOT[0] + 0.0995 * up, FOOT[1] + 0.995 * up, z];

/** Six injectors, which spray into the intake just above the valves. */
export function injectors(p: Part): void {
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, onInjector(0, z), AXIS);
    p.add(
      'steel',
      put(
        Kit.lathe(
          [
            [0, -0.09],
            [0.03, -0.09],
            [0.034, -0.06],
            [0.034, 0.02],
            [0, 0.02],
          ],
          14,
        ),
      ),
    );
    for (const up of [-0.01, 0.46]) p.add('rubber', put(Kit.at(Kit.torus(up > 0 ? 0.036 : 0.044, 0.016, 'y', 16, 6), 0, up, 0))); // prettier-ignore
    p.add(
      'satin',
      put(
        Kit.lathe(
          [
            [0, 0],
            [0.056, 0],
            [0.056, 0.13],
            [0.066, 0.14],
            [0.066, 0.22],
            [0, 0.22],
          ],
          18,
        ),
      ),
    );
    p.add('wireGreen', put(Kit.lathe([[0.04, 0.21], [0.07, 0.22], [0.07, 0.34], [0.05, 0.37], [0.036, 0.37], [0.036, 0.47], [0, 0.47]], 18))); // prettier-ignore
    p.add('black', Kit.at(Kit.box(0.13, 0.1, 0.1, 0.012), ...shift(onInjector(0.29, z), 0.1)));
    p.anchors.push([...onInjector(0.2, z)]);
  }
}

/** Fuel rail over the injectors. It has no return line: the fuel only comes in. */
export function rail(p: Part): void {
  const [x, y] = RAIL;
  p.add('polish', Kit.at(Kit.ext(Kit.rect(0.15, 0.14, 0.05), 5.3, { bevel: 0.014, curve: 5 }), x, y, 0));
  for (const z of [-2.68, 2.68]) p.add('zinc', Kit.at(Kit.hex(0.055, 0.07, 'z'), x, y, z));
  for (const z of [1.82, -1.82, 0]) {
    p.add('satin', Kit.at(Kit.box(0.05, 0.4, 0.09, 0.012), x + 0.09, y - 0.18, z), Kit.at(Kit.box(0.17, 0.045, 0.1, 0.01), x + 0.03, y - 0.09, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.03, 0.04, x + 0.118, y - 0.03, z, 0, 0, -Math.PI / 2));
  }
  // Clips that hold the injectors, and the feed line from the tank
  for (const z of dims.bores) p.add('zinc', Kit.at(Kit.box(0.11, 0.012, 0.13, 0.003), ...onInjector(0.44, z)));
  p.add('satin', Kit.tube([[x, y, -2.7], [x, y, -2.84], [x - 0.02, y - 0.1, -2.98], [x - 0.02, y - 0.5, -3.02], [x + 0.02, y - 0.9, -3.02]], 0.03, 26, 10)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.cyl(0.048, 0.3, 'y', 14), x + 0.02, y - 1, -3.02));
  p.anchors.push([x, y, 1], [x, y, -1.5]);
}

const shift = ([x, y, z]: Vec3, dx: number): Vec3 => [x + dx, y, z];
