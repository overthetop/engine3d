import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { camCenter, HALF, boltAt, box } from '../shapes';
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
    p.mesh('nylon', [put(Kit.at(Kit.ring(0.033, 0.041, 0.05, 'y', 10), 0, TIP_Y + 0.12, 0))], inside);
    p.add('rubber', put(Kit.at(Kit.torus(0.078, 0.011, 'y', 12, 6), 0, CHANNEL_Y - 0.03, 0)));
    p.add('satin', put(Kit.lathe([[0, CHANNEL_Y - 0.07], [0.074, CHANNEL_Y - 0.07], [0.076, SHOULDER], [0.06, SHOULDER + 0.01], [0.06, CHANNEL_Y + 0.27], [0, CHANNEL_Y + 0.27]], 18))); // prettier-ignore
    p.add('zinc', Kit.at(Kit.cyl(0.034, 0.1, 'x', 8), 0.09, INLET_Y, z), Kit.at(Kit.hex(0.042, 0.05, 'x'), 0.145, INLET_Y, z)); // prettier-ignore
    p.add('black', put(Kit.lathe([[0, CHANNEL_Y + 0.25], [0.066, CHANNEL_Y + 0.25], [0.07, CHANNEL_Y + 0.27], [0.07, CHANNEL_Y + 0.37], [0.055, CHANNEL_Y + 0.39], [0, CHANNEL_Y + 0.39]], 18))); // prettier-ignore
    p.add('black', Kit.at(box(0.13, 0.08, 0.1, 0.012), -0.07, CHANNEL_Y + 0.33, z));
    p.anchors.push([0, CHANNEL_Y + 0.38, z]);
  }
}

/** Forks that hold two injectors each against the pressure of the fuel. */
export function injectorclamps(p: Part): void {
  for (const z of [0.9, -0.9]) {
    p.add('steel', Kit.at(box(0.09, 0.03, 0.62, 0.008), -0.02, SHOULDER + 0.035, z));
    for (const s of [-1, 1]) {
      const at = z + s * 0.45;
      const fork = Kit.poly(Kit.circle(28, 0.118));
      Kit.hole(fork, 0, 0, 0.066);
      p.add('steel', Kit.at(Kit.plan(fork, SHOULDER + 0.016, SHOULDER + 0.046, { bevel: 0.004, curve: 8 }), 0, 0, at));
    }
    p.add('zinc', boltAt(0.036, 0.06, -0.02, SHOULDER + 0.05, z), Kit.at(Kit.cyl(0.03, 0.14, 'y', 8), -0.02, SHOULDER - 0.03, z)); // prettier-ignore
    p.anchors.push([0, SHOULDER + 0.08, z]);
  }
}

/** Soldered pipe of stainless steel that keeps the fuel for all four injectors under pressure. */
export function rail(p: Part): void {
  p.add('polish', Kit.at(Kit.cyl(0.072, RAIL.front - RAIL.rear, 'z', 10, 0.02), RAIL_X, RAIL_Y, 0));
  for (const z of dims.bores) {
    // Short pipe down to the side of the injector
    p.add('polish', Kit.at(Kit.ring(0.07, 0.085, 0.1, 'z', 12, 0.004), RAIL_X, RAIL_Y, z));
    p.add('satin', Kit.tube([[RAIL_X + 0.01, RAIL_Y - 0.06, z], [RAIL_X + 0.06, RAIL_Y - 0.14, z], [RAIL_X + 0.05, INLET_Y + 0.02, z], [RAIL_X - 0.01, INLET_Y, z], [0.16, INLET_Y, z]], 0.02, 20, 8)); // prettier-ignore
  }
  for (const z of [0.9, 0, -0.9]) {
    p.add('polish', Kit.at(box(0.06, 0.24, 0.1, 0.012), RAIL_X + 0.09, RAIL_Y - 0.08, z), Kit.at(box(0.16, 0.03, 0.1, 0.01), RAIL_X + 0.17, RAIL_Y - 0.18, z)); // prettier-ignore
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.07, 'y', 8), RAIL_X + 0.19, 3.85, z));
    p.add('zinc', boltAt(0.034, 0.05, RAIL_X + 0.19, RAIL_Y - 0.165, z));
  }
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.06, 'z'), RAIL_X, RAIL_Y, RAIL.rear - 0.01));
  p.add('polish', Kit.at(Kit.cyl(0.045, 0.1, 'x', 8), RAIL_X + 0.1, RAIL_Y, UNION_Z));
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
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.1, 'z', 8), CAM_X + dx, CAM_Y + dy, -HALF - 0.06));
    p.add('zinc', Kit.at(Kit.hex(0.03, 0.04, 'z'), CAM_X + dx, CAM_Y + dy, -HALF - 0.12));
  }
  p.add('satin', put(Kit.lathe([[0, -0.18], [0.15, -0.18], [0.16, -0.1], [0.21, -0.08], [0.215, 0.12], [0.2, 0.14], [0, 0.14]], 25))); // prettier-ignore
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
  for (const s of [-1, 1]) p.add('zinc', boltAt(0.038, 0.055, s * 0.27, -0.12, 0).map(put));
  // Plunger with its spring and roller, down to the cam
  p.add('satin', put(Kit.at(Kit.coil(0.1, 0.014, 0.12, 3, 34, 6), 0, -0.3, 0)), put(Kit.at(Kit.cyl(0.035, 0.18, 'y', 8), 0, -0.26, 0))); // prettier-ignore
  // Metering valve, toward the front
  p.add('zinc', put(Kit.at(Kit.cyl(0.095, 0.2, 'z', 14), 0, 0.02, 0.28)));
  p.add('black', put(Kit.at(Kit.cyl(0.088, 0.05, 'z', 10), 0, 0.02, 0.4)));
  // Inlet for the fuel from the tank, and the union for the pipe to the rail
  p.add('zinc', put(Kit.at(Kit.hex(0.06, 0.08, 'x'), 0.24, 0.02, 0)), put(Kit.at(Kit.hex(0.062, 0.09, 'x'), -0.25, 0.02, 0))); // prettier-ignore
  p.anchors.push([...HP_PUMP]);
}

/** Where the sensor for the pressure of the fuel from the tank sits on its pipe. */
export const FUEL_SEAT: Vec3 = [1.16, 3.5, 1.1];

/** Pipe for the fuel from the tank. It runs along the intake side of the head to the high-pressure pump. */
export function fuelline(p: Part): void {
  const [ix, iy, iz] = onPump(0.02, 0.26);
  const out = onPump(0.02, 0.38);
  const y = FUEL_SEAT[1];
  p.add('satin', Kit.tube([[ix, iy, iz], out, [out[0] + 0.07, out[1] - 0.14, iz], [out[0] + 0.06, out[1] - 0.34, iz + 0.04], [1.24, y + 0.02, iz + 0.16], [1.18, y, iz + 0.42], [1.16, y, -1.2], [1.16, y, 0], [1.16, y, 1.5], [1.24, y + 0.02, 1.76], [1.36, y + 0.06, 1.96], [1.5, y + 0.08, 2.14]], 0.042, 65, 8)); // prettier-ignore
  p.add('zinc', Kit.aim(Kit.hex(0.062, 0.09), onPump(0.02, 0.33), [UP[1], -UP[0], 0]));
  // Quick coupling to the line of the car
  p.add('black', Kit.aim(Kit.cyl(0.075, 0.2, 'y', 10), [1.54, y + 0.085, 2.19], [0.6, 0.06, 0.8]), Kit.aim(Kit.ring(0.06, 0.095, 0.04, 'y', 12), [1.5, y + 0.08, 2.14], [0.6, 0.06, 0.8])); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.045, 0.008, 'y', 8, 0), [1.602, y + 0.091, 2.272], [0.6, 0.06, 0.8]));
  // Clips on the head, and the block for the sensor
  for (const z of [1.5, 0.45, -0.75, -1.5]) {
    p.add('black', Kit.at(box(0.12, 0.12, 0.09, 0.012), 1.15, y, z), Kit.at(box(0.16, 0.05, 0.07, 0.008), 1.03, y, z)); // prettier-ignore
  }
  p.add('satin', Kit.at(box(0.13, 0.13, 0.15, 0.014), ...FUEL_SEAT));
  p.anchors.push([1.18, y + 0.04, -0.3]);
}

/** Dome of cast aluminum over the high-pressure pump. It damps the ticking and protects the pump in a crash. */
export function pumpshield(p: Part): void {
  const arch = (grow: number): Vec2[] => {
    const round = Array.from({ length: 21 }, (_, i): Vec2 => {
      const a = (i / 20) * Math.PI;
      return [HP_PUMP[0] + 0.08 + Math.cos(a) * (0.56 + grow), 4.06 + Math.sin(a) * (0.5 + grow)];
    });
    return [[HP_PUMP[0] + 0.64 + grow, 3.62], ...round, [HP_PUMP[0] - 0.48 - grow, 3.9]];
  };
  const [rear, front] = [-2.58, -1.84];
  p.add('alu', Kit.at(Kit.ext(Kit.poly([...arch(0), ...arch(-0.04).toReversed()]), front - rear, { bevel: 0.01, curve: 1, crease: 0.9 }), 0, 0, (front + rear) / 2)); // prettier-ignore
  // Rounded rear wall
  p.add('alu', Kit.at(Kit.ext(Kit.poly(arch(0)), 0.05, { bevel: 0.02, curve: 1, crease: 0.9, round: 2 }), 0, 0, rear), Kit.at(Kit.ext(Kit.poly(arch(-0.07)), 0.06, { bevel: 0.028, curve: 1, crease: 0.9, round: 2 }), 0, 0, rear - 0.03)); // prettier-ignore
  for (const z of [-2.4, -2.02]) p.add('alu', Kit.at(Kit.ext(Kit.poly([...arch(0.018), ...arch(-0.01).toReversed()]), 0.05, { bevel: 0.01, curve: 1, crease: 0.9 }), 0, 0, z)); // prettier-ignore
  // Feet on the carrier and on the cover
  for (const [x, y, z] of [
    [HP_PUMP[0] + 0.7, 3.66, -2.36],
    [HP_PUMP[0] + 0.7, 3.66, -2.0],
    [HP_PUMP[0] - 0.53, 3.93, -2.08],
  ]) {
    p.add('alu', Kit.at(box(0.16, 0.08, 0.16, 0.014), x, y, z));
    p.add('zinc', boltAt(0.045, 0.055, x + (x > HP_PUMP[0] ? 0.02 : -0.02), y + 0.04, z));
  }
  // Leg down to the sheet metal arm on the rear of the head
  p.add('alu', Kit.at(Kit.ext(Kit.poly([[1.28, 3.2], [1.42, 3.16], [1.69, 3.5], [1.69, 3.64], [1.52, 3.64], [1.48, 3.5]]), 0.05, { bevel: 0.01, curve: 3 }), 0, 0, -2.05)); // prettier-ignore
  p.add('alu', Kit.at(box(0.17, 0.04, 0.5, 0.01), 1.605, 3.62, -2.2));
  p.anchors.push([HP_PUMP[0] + 0.2, 4.56, -2.2]);
}

/** Steel pipe from the pump forward to the rail, with a union nut at both ends. */
export function hpline(p: Part): void {
  const from = onPump(0.02, -0.28);
  const [x, y, z] = onPump(0.02, -0.33);
  p.add('satin', Kit.tube([from, [x, y, z], [x - 0.05, y + 0.02, z + 0.07], [x - 0.06, y + 0.02, z + 0.24], [x - 0.08, y - 0.1, z + 0.42], [RAIL_X + 0.3, RAIL_Y + 0.02, UNION_Z - 0.1], [RAIL_X + 0.26, RAIL_Y, UNION_Z - 0.01], [RAIL_X + 0.15, RAIL_Y, UNION_Z]], 0.03, 32, 8)); // prettier-ignore
  p.add('zinc', Kit.aim(Kit.hex(0.052, 0.07), onPump(0.02, -0.3), [-UP[1], UP[0], 0]), Kit.at(Kit.hex(0.052, 0.08, 'x'), RAIL_X + 0.19, RAIL_Y, UNION_Z)); // prettier-ignore
  p.anchors.push([x - 0.06, y + 0.02, z + 0.24]);
}
