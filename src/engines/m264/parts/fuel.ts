import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { camCenter, HALF } from '../shapes';
import { PUMP_CAM_Z } from './cams';
import { CHANNEL_Y } from './cover';

/** Tip of the injectors, in the middle of the chamber. They stand upright. */
const TIP_Y = 2.2;
/** Shoulder on which the clamp presses, and the side inlet for the fuel. */
const SHOULDER = CHANNEL_Y + 0.1;
const INLET_Y = CHANNEL_Y + 0.2;
/** Middle of the rail, over the channel of the cover. */
export const [RAIL_X, RAIL_Y] = [0.2, 4.03];
const RAIL = { front: 1.62, rear: -1.62 };
/** Where the pipe from the pump meets the rail. */
const UNION_Z = -1.48;
/** The pump leans outward over the intake camshaft. */
const UP: Vec3 = [0.5, Math.sqrt(0.75), 0];
const [CAM_X, CAM_Y] = camCenter(1);
const LIFT = 0.56;
/** Middle of the high-pressure pump. */
export const HP_PUMP: Vec3 = [CAM_X + UP[0] * LIFT, CAM_Y + UP[1] * LIFT, PUMP_CAM_Z];
/** A place beside the pump: along its axis, across it, and along the engine. */
export const onPump = (up: number, across: number, dz = 0): Vec3 => [HP_PUMP[0] + UP[0] * up + UP[1] * across, HP_PUMP[1] + UP[1] * up - UP[0] * across, HP_PUMP[2] + dz]; // prettier-ignore

/** Plug on an injector, where its two wires go in. */
export const injectorPlug = (z: number): Vec3 => [-0.1, CHANNEL_Y + 0.33, z];

/** Four injectors with a stack of piezo crystals, upright in the middle of each chamber. */
export function injectors(p: Part): void {
  const inside = p.addHidden();
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, 0, z);
    // Nozzle with its needle, which opens outward, and the long body
    p.mesh('steel', [put(Kit.lathe([[0, TIP_Y - 0.012], [0.02, TIP_Y], [0.028, TIP_Y + 0.012], [0.034, TIP_Y + 0.02], [0.034, TIP_Y + 0.28], [0.06, TIP_Y + 0.31], [0.06, TIP_Y + 0.5], [0, TIP_Y + 0.5]], 16))], inside); // prettier-ignore
    p.mesh('satin', [put(Kit.lathe([[0, TIP_Y + 0.5], [0.072, TIP_Y + 0.5], [0.078, TIP_Y + 0.52], [0.078, CHANNEL_Y - 0.06], [0, CHANNEL_Y - 0.06]], 18))], inside); // prettier-ignore
    // Seal of Teflon at the tip, which is renewed every time
    p.mesh('nylon', [put(Kit.at(Kit.ring(0.033, 0.041, 0.05, 'y', 16), 0, TIP_Y + 0.12, 0))], inside);
    p.add('rubber', put(Kit.at(Kit.torus(0.078, 0.011, 'y', 18, 6), 0, CHANNEL_Y - 0.03, 0)));
    p.add('satin', put(Kit.lathe([[0, CHANNEL_Y - 0.07], [0.074, CHANNEL_Y - 0.07], [0.076, SHOULDER], [0.06, SHOULDER + 0.01], [0.06, CHANNEL_Y + 0.27], [0, CHANNEL_Y + 0.27]], 18))); // prettier-ignore
    p.add('zinc', Kit.at(Kit.cyl(0.034, 0.1, 'x', 12), 0.09, INLET_Y, z), Kit.at(Kit.hex(0.042, 0.05, 'x'), 0.145, INLET_Y, z)); // prettier-ignore
    p.add('black', put(Kit.lathe([[0, CHANNEL_Y + 0.25], [0.066, CHANNEL_Y + 0.25], [0.07, CHANNEL_Y + 0.27], [0.07, CHANNEL_Y + 0.37], [0.055, CHANNEL_Y + 0.39], [0, CHANNEL_Y + 0.39]], 18))); // prettier-ignore
    p.add('black', Kit.at(Kit.box(0.13, 0.08, 0.1, 0.012), -0.07, CHANNEL_Y + 0.33, z));
    p.anchors.push([0, CHANNEL_Y + 0.38, z]);
  }
}

/** Forks that hold two injectors each against the pressure of the fuel. */
export function injectorclamps(p: Part): void {
  for (const z of [0.9, -0.9]) {
    p.add('steel', Kit.at(Kit.box(0.09, 0.03, 0.62, 0.008), -0.02, SHOULDER + 0.035, z));
    for (const s of [-1, 1]) {
      const at = z + s * 0.45;
      const fork = Kit.poly(Kit.circle(28, 0.118));
      Kit.hole(fork, 0, 0, 0.066);
      p.add('steel', Kit.at(Kit.plan(fork, SHOULDER + 0.016, SHOULDER + 0.046, { bevel: 0.004, curve: 8 }), 0, 0, at));
    }
    p.add('zinc', Kit.boltAt(0.036, 0.06, -0.02, SHOULDER + 0.05, z), Kit.at(Kit.cyl(0.03, 0.14, 'y', 12), -0.02, SHOULDER - 0.03, z)); // prettier-ignore
    p.anchors.push([0, SHOULDER + 0.08, z]);
  }
}

/** Soldered pipe of stainless steel that keeps the fuel for all four injectors under pressure. */
export function rail(p: Part): void {
  p.add('polish', Kit.at(Kit.cyl(0.072, RAIL.front - RAIL.rear, 'z', 20, 0.02), RAIL_X, RAIL_Y, 0));
  for (const z of dims.bores) {
    // Short pipe down to the side of the injector
    p.add('polish', Kit.at(Kit.ring(0.07, 0.085, 0.1, 'z', 18, 0.004), RAIL_X, RAIL_Y, z));
    p.add('satin', Kit.tube([[RAIL_X + 0.01, RAIL_Y - 0.06, z], [RAIL_X + 0.06, RAIL_Y - 0.14, z], [RAIL_X + 0.05, INLET_Y + 0.02, z], [RAIL_X - 0.01, INLET_Y, z], [0.16, INLET_Y, z]], 0.02, 20, 9)); // prettier-ignore
  }
  for (const z of [0.9, 0, -0.9]) {
    p.add('polish', Kit.at(Kit.box(0.06, 0.24, 0.1, 0.012), RAIL_X + 0.09, RAIL_Y - 0.08, z), Kit.at(Kit.box(0.16, 0.03, 0.1, 0.01), RAIL_X + 0.17, RAIL_Y - 0.18, z)); // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.07, 'y', 14), RAIL_X + 0.19, 3.85, z));
    p.add('zinc', Kit.boltAt(0.034, 0.05, RAIL_X + 0.19, RAIL_Y - 0.165, z));
  }
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.06, 'z'), RAIL_X, RAIL_Y, RAIL.rear - 0.01));
  p.add('polish', Kit.at(Kit.cyl(0.045, 0.1, 'x', 14), RAIL_X + 0.1, RAIL_Y, UNION_Z));
  p.anchors.push([RAIL_X, RAIL_Y, 0]);
}

/** Pump with one plunger over the rear end of the intake camshaft. */
export function hppump(p: Part): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.aim(g, HP_PUMP, UP);
  // Carrier on the rear of the head, around the cam
  const around = Kit.hull([[CAM_X, CAM_Y, 0.27], [CAM_X + UP[0] * 0.28, CAM_Y + UP[1] * 0.28, 0.2]]).filter((_, i) => i % 2 === 0); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(Kit.poly(around), 0.045, { bevel: 0.01, curve: 1 }), 0, 0, -HALF - 0.38));
  p.add('diecast', Kit.wall(around, Kit.inset(around, 0.035), -HALF - 0.36, -HALF - 0.01, 0));
  for (const [dx, dy] of Kit.circle(3, 0.31, 2.6)) {
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.1, 'z', 12), CAM_X + dx, CAM_Y + dy, -HALF - 0.06));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04, 'z'), CAM_X + dx, CAM_Y + dy, -HALF - 0.12));
  }
  p.add('satin', put(Kit.lathe([[0, -0.18], [0.15, -0.18], [0.16, -0.1], [0.21, -0.08], [0.215, 0.12], [0.2, 0.14], [0, 0.14]], 32))); // prettier-ignore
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
  const base = Kit.poly(Kit.hull([[-0.27, 0, 0.065], [0.27, 0, 0.065], [0, 0, 0.22]]).filter((_, i) => i % 4 === 0)); // prettier-ignore
  p.add('forged', put(Kit.plan(base, -0.17, -0.12, { bevel: 0.008, curve: 2 })));
  for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.038, 0.055, s * 0.27, -0.12, 0).map(put));
  // Plunger with its spring and roller, down to the cam
  p.add('satin', put(Kit.at(Kit.coil(0.1, 0.014, 0.12, 3, 34, 6), 0, -0.3, 0)), put(Kit.at(Kit.cyl(0.035, 0.18, 'y', 12), 0, -0.26, 0))); // prettier-ignore
  // Metering valve, toward the rear
  p.add('zinc', put(Kit.at(Kit.cyl(0.095, 0.2, 'z', 18), 0, 0.02, -0.28)));
  p.add('black', put(Kit.at(Kit.cyl(0.088, 0.05, 'z', 18), 0, 0.02, -0.4)));
  // Inlet for the fuel from the tank, and the union for the pipe to the rail
  p.add('zinc', put(Kit.at(Kit.hex(0.06, 0.08, 'x'), 0.24, 0.02, 0)), put(Kit.at(Kit.hex(0.062, 0.09, 'x'), -0.25, 0.02, 0))); // prettier-ignore
  const [ix, iy, iz] = onPump(0.02, 0.28);
  p.add('satin', Kit.tube([[ix, iy, iz], [ix + 0.1, iy - 0.06, iz], [ix + 0.2, iy - 0.18, iz - 0.06], [ix + 0.22, iy - 0.36, iz - 0.18], [ix + 0.22, iy - 0.5, iz - 0.24]], 0.036, 22, 12)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.056, 0.16, 'y', 12), ix + 0.22, iy - 0.6, iz - 0.27, 0.35));
  p.anchors.push([...HP_PUMP]);
}

/** Steel pipe from the pump forward to the rail, with a union nut at both ends. */
export function hpline(p: Part): void {
  const from = onPump(0.02, -0.3);
  const next = onPump(0.02, -0.4);
  const [x, y, z] = next;
  p.add('satin', Kit.tube([from, next, [x - 0.03, y + 0.02, z + 0.06], [x - 0.04, y + 0.01, z + 0.24], [RAIL_X + 0.32, RAIL_Y + 0.02, UNION_Z - 0.14], [RAIL_X + 0.27, RAIL_Y, UNION_Z - 0.01], [RAIL_X + 0.15, RAIL_Y, UNION_Z]], 0.03, 44, 10)); // prettier-ignore
  p.add('zinc', Kit.aim(Kit.hex(0.052, 0.08), onPump(0.02, -0.34), [-UP[1], UP[0], 0]), Kit.at(Kit.hex(0.052, 0.08, 'x'), RAIL_X + 0.19, RAIL_Y, UNION_Z)); // prettier-ignore
  p.anchors.push([x - 0.04, y + 0.01, z + 0.24]);
}
