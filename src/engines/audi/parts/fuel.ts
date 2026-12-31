import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { camCenter } from '../shapes';
import { PUMP_CAM_Z } from './cams';
import { TOP_Y } from './cover';

/** Tip of an injector in the chamber, between the two intake valves, and the direction of its axis. */
const TIP: Vec3 = [0.372, 2.285, 0];
const RISE = 0.297;
const AXIS: Vec3 = [Math.cos(RISE), Math.sin(RISE), 0];
/** Distance from the tip to the middle of the rail. */
const REACH = 0.9;

/** A point on an injector's axis. */
export const onInjector = (up: number, z: number): Vec3 => [TIP[0] + AXIS[0] * up, TIP[1] + AXIS[1] * up, z];
export const [RAIL_X, RAIL_Y] = onInjector(REACH, 0);
/** Middle of the high-pressure pump. */
export const HP_PUMP: Vec3 = [camCenter(-1)[0], TOP_Y + 0.2, PUMP_CAM_Z];

/** High-pressure pump, rail and four injectors that spray straight into the chambers. */
export function fuel(p: Part): void {
  const inside = p.addHidden();
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, onInjector(0, z), AXIS);
    p.mesh('steel', [put(Kit.lathe([[0, 0], [0.03, 0], [0.036, 0.012], [0.036, 0.3], [0.06, 0.32], [0.06, 0.36], [0, 0.36]], 16))], inside); // prettier-ignore
    p.mesh('nylon', [put(Kit.at(Kit.ring(0.034, 0.041, 0.04, 'y', 16), 0, 0.12, 0))], inside);
    p.add('satin', put(Kit.lathe([[0, 0.36], [0.085, 0.36], [0.09, 0.38], [0.09, 0.56], [0.06, 0.58], [0.055, 0.66], [0, 0.66]], 22))); // prettier-ignore
    p.add(
      'black',
      put(
        Kit.lathe(
          [
            [0.05, 0.56],
            [0.08, 0.57],
            [0.08, 0.66],
            [0.05, 0.67],
          ],
          20,
        ),
      ),
    );
    p.add('black', Kit.aim(Kit.box(0.12, 0.17, 0.1, 0.012), [...onInjector(0.62, z)].map((v, i) => v + [0.03, -0.11, 0][i]) as unknown as Vec3, [0.5, -0.86, 0])); // prettier-ignore
    p.add(
      'zinc',
      put(
        Kit.lathe(
          [
            [0.03, 0.66],
            [0.066, 0.67],
            [0.066, 0.86],
            [0.03, 0.88],
          ],
          18,
        ),
      ),
    );
    // Bridge and screw that press the rail onto the head
    p.add('polish', Kit.at(Kit.box(0.14, 0.1, 0.1, 0.014), RAIL_X - 0.02, RAIL_Y + 0.08, z + 0.24));
    p.add('polish', Kit.at(Kit.cyl(0.05, 0.38, 'x', 14), RAIL_X - 0.18, RAIL_Y + 0.13, z + 0.24));
    p.add('zinc', Kit.boltAt(0.036, 0.05, RAIL_X + 0.01, RAIL_Y + 0.13, z + 0.24, 0, 0, -Math.PI / 2));
    p.anchors.push([...onInjector(0.45, z)]);
  }
  p.add('polish', Kit.at(Kit.cyl(0.092, 3.24, 'z', 26, 0.02), RAIL_X, RAIL_Y, -0.1));
  for (const z of [1.53, -1.73]) p.add('zinc', Kit.at(Kit.hex(0.075, 0.06, 'z'), RAIL_X, RAIL_Y, z));
  highPressure(p);
}

/** Pump with one plunger on the exhaust camshaft. It lifts the fuel to 200 bar and more. */
function highPressure(p: Part): void {
  const [x, y, z] = HP_PUMP;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('satin', put(Kit.lathe([[0, -0.18], [0.15, -0.18], [0.16, -0.1], [0.21, -0.08], [0.215, 0.12], [0.2, 0.14], [0, 0.14]], 40))); // prettier-ignore
  // Damper under a pressed lid
  p.add(
    'steel',
    put(
      Kit.lathe(
        [
          [0.2, 0.13],
          [0.205, 0.17],
          [0.19, 0.23],
          [0.13, 0.26],
          [0, 0.265],
        ],
        40,
      ),
    ),
  );
  const base = Kit.poly(
    Kit.hull([
      [-0.28, 0, 0.07],
      [0.28, 0, 0.07],
      [0, 0, 0.23],
    ]).filter((_, i) => i % 4 === 0),
  );
  p.add('forged', Kit.at(Kit.plan(base, y - 0.17, y - 0.12, { bevel: 0.008, curve: 2 }), x, 0, z));
  for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.04, 0.06, x + s * 0.28, y - 0.12, z));
  // Plunger with its spring and roller, down to the cam
  p.add('satin', Kit.at(Kit.coil(0.1, 0.014, 0.12, 3, 34, 6), x, y - 0.3, z), Kit.at(Kit.cyl(0.035, 0.2, 'y', 14), x, y - 0.27, z)); // prettier-ignore
  // Metering valve, toward the outside
  p.add('zinc', Kit.at(Kit.cyl(0.095, 0.2, 'z', 24), x, y + 0.02, z - 0.28));
  p.add('black', Kit.at(Kit.cyl(0.088, 0.05, 'z', 22), x, y + 0.02, z - 0.4));
  // Low-pressure inlet, and the steel pipe over the rear of the engine to the rail
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.08, 'x'), x - 0.24, y + 0.04, z), Kit.at(Kit.hex(0.066, 0.1, 'x'), x + 0.25, y, z)); // prettier-ignore
  p.add('satin', Kit.tube([[x - 0.27, y + 0.04, z], [x - 0.38, y + 0.04, z], [x - 0.46, y - 0.02, z - 0.06], [x - 0.48, y - 0.16, z - 0.2], [x - 0.48, y - 0.3, z - 0.32]], 0.036, 22, 12)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.056, 0.16, 'y', 14), x - 0.48, y - 0.4, z - 0.37, 0.5));
  p.add('satin', Kit.tube([[x + 0.28, y, z], [x + 0.42, y + 0.01, z], [0.2, y + 0.03, z], [0.62, y - 0.02, z + 0.005], [0.9, 3.95, z + 0.02], [1.0, 3.7, z + 0.03], [1.02, 3.2, z + 0.02], [1.08, 2.85, z - 0.06], [RAIL_X, RAIL_Y + 0.1, z - 0.13], [RAIL_X, RAIL_Y, z - 0.12], [RAIL_X, RAIL_Y, z + 0.02]], 0.03, 100, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.028, 0.055, 0.05, 'x', 14), 0.55, y, z + 0.004), Kit.at(Kit.box(0.03, 0.16, 0.05, 0.005), 0.55, y - 0.1, z + 0.004)); // prettier-ignore
}
