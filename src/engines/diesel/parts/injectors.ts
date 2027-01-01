/* The common rail system on top of the engine, and the hoses for the fuel at low pressure. */
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { COVER_TOP } from './cover';
import { PUMP_PORTS } from './hpump';

/** Middle and ends of the common rail, along the intake side. */
export const RAIL = { x: 0.52, y: 4.42, r: 0.08, from: -1.42, to: 1.3 } as const;
/** Height of the thread where the fuel enters an injector, and of the top of its solenoid. */
const INLET_Y = 4.33;
export const PLUG_Y = 4.53;
/** z on the rail of the line to each injector, and of the one from the pump. */
const outletOf = (z: number) => z * 0.86;
const RAIL_INLET = 0.72;
/** Sensor in the supply of the high-pressure pump. */
export const FUEL_TEMP: Vec3 = [1.72, 3.34, 1.02];

/** Four injectors in the middle of the cylinders. Two clamps hold them down, each with one bolt between its two. */
export function injectors(p: Part): void {
  for (const z of dims.bores) {
    injector(p, z);
    p.anchors.push([0, 2.9, z]);
  }
  for (const z of [0.88, -0.88]) clamp(p, z);
}

function injector(p: Part, z: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, 0, z);
  p.add('steel', put(Kit.lathe([[0, 2.345], [0.012, 2.345], [0.02, 2.36], [0.034, 2.38], [0.034, 2.53], [0.07, 2.56], [0.07, 2.73], [0.08, 2.76], [0.08, 3.0]], 14))); // prettier-ignore
  p.add('copper', put(Kit.at(Kit.ring(0.034, 0.072, 0.016, 'y', 24), 0, 2.55, 0)));
  p.add('satin', put(Kit.lathe([[0.08, 2.99], [0.083, 3.0], [0.083, 4.18], [0.1, 4.2], [0.1, 4.39], [0.07, 4.41], [0, 4.41]], 24))); // prettier-ignore
  p.add('zinc', put(Kit.at(Kit.hex(0.092, 0.05), 0, 4.42, 0)));
  // Solenoid with the socket for its plug
  p.add('black', put(Kit.lathe([[0, 4.44], [0.082, 4.44], [0.088, 4.45], [0.088, PLUG_Y - 0.02], [0.07, PLUG_Y], [0, PLUG_Y]], 24)), Kit.at(Kit.box(0.12, 0.09, 0.15), 0, 4.48, z + 0.11)); // prettier-ignore
  p.add('filter', Kit.at(Kit.box(0.125, 0.095, 0.03, 0.005), 0, 4.48, z + 0.17));
  p.add('satin', Kit.aim(Kit.at(Kit.cyl(0.036, 0.12), 0, 0.06, 0), [0.08, INLET_Y - 0.03, z], [0.8, 0.6, 0]));
}

/** Bridge between two injectors, with a fork at each end. */
function clamp(p: Part, z: number): void {
  const y = COVER_TOP + 0.13;
  p.add('forged', Kit.at(Kit.box(0.13, 0.075, 0.6, 0.016), 0, y + 0.03, z), Kit.at(Kit.cyl(0.085, 0.1, 'y', 22), 0, y + 0.03, z)); // prettier-ignore
  for (const s of [-1, 1]) {
    p.add('forged', Kit.at(Kit.box(0.24, 0.06, 0.05, 0.01), 0, y + 0.02, z + s * 0.3));
    for (const x of [-0.112, 0.112])
      p.add('forged', Kit.at(Kit.box(0.045, 0.06, 0.24, 0.01), x, y + 0.02, z + s * 0.4));
  }
  p.add('zinc', Kit.boltAt(0.045, 0.06, 0, y + 0.08, z), Kit.at(Kit.cyl(0.034, 0.5, 'y', 14), 0, y - 0.16, z));
}

/** Steel lines from the rail to the injectors, and the one from the pump up to the rail. */
export function injectorlines(p: Part): void {
  for (const z of dims.bores) {
    const to = outletOf(z);
    const path: Vec3[] = [[0.17, INLET_Y + 0.045, z], [0.23, INLET_Y + 0.1, z], [0.29, 4.56, z + (to - z) * 0.3], [0.38, 4.68, z + (to - z) * 0.7], [0.47, 4.69, to], [RAIL.x, 4.62, to], [RAIL.x, 4.54, to]]; // prettier-ignore
    p.add('zinc', Kit.tube(path, 0.03, 30, 9), Kit.aim(Kit.at(Kit.hex(0.05, 0.075), 0, 0, 0), [0.175, INLET_Y + 0.045, z], [0.8, 0.6, 0])); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.052, 0.075), RAIL.x, RAIL.y + 0.15, to));
  }
  const [x, y, z] = PUMP_PORTS.high;
  p.add('zinc', Kit.tube([[x, y, z], [x, y + 0.2, z], [x - 0.06, y + 0.46, z - 0.02], [0.98, 4.1, 1.02], [0.8, 4.5, 0.86], [0.62, 4.66, RAIL_INLET], [RAIL.x, 4.62, RAIL_INLET], [RAIL.x, 4.54, RAIL_INLET]], 0.033, 44, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.055, 0.08), x, y + 0.05, z), Kit.at(Kit.hex(0.055, 0.08), RAIL.x, RAIL.y + 0.15, RAIL_INLET)); // prettier-ignore
  p.anchors.push([0.38, 4.68, 0.4], [0.98, 4.1, 1.02]);
}

/** Forged pipe that keeps fuel ready for all four injectors at high pressure. */
export function rail(p: Part): void {
  const { x, y, r, from, to } = RAIL;
  p.add('forged', Kit.at(Kit.cyl(r, to - from, 'z', 30, 0.02), x, y, (from + to) / 2));
  for (const z of [...dims.bores.map(outletOf), RAIL_INLET]) {
    p.add('forged', Kit.at(Kit.ring(r - 0.01, r + 0.022, 0.12, 'z', 26), x, y, z)); // prettier-ignore
    p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'y', 14), x, y + 0.09, z)); // prettier-ignore
  }
  // Pressure sensor in front, and the valve that lets surplus fuel out at the rear
  p.add('zinc', Kit.at(Kit.hex(0.09, 0.07, 'z'), x, y, to), Kit.at(Kit.hex(0.09, 0.07, 'z'), x, y, from));
  p.add('zinc', Kit.at(Kit.cyl(0.08, 0.18, 'z', 26), x, y, from - 0.12));
  p.add('black', Kit.at(Kit.cyl(0.075, 0.05, 'z', 24), x, y, from - 0.23));
  p.add('satin', Kit.at(Kit.cyl(0.03, 0.14, 'y', 12), x, y - 0.11, from - 0.08));
  // Feet on the cover
  for (const z of [0.44, -0.72]) {
    p.add('satin', Kit.at(Kit.ring(r, r + 0.03, 0.1, 'z', 28), x, y, z), Kit.at(Kit.box(0.1, y - COVER_TOP - r, 0.1, 0.012), x, (y + COVER_TOP - r) / 2, z)); // prettier-ignore
    p.add('satin', Kit.at(Kit.box(0.28, 0.04, 0.12, 0.01), x, COVER_TOP + 0.025, z));
    p.add('zinc', Kit.boltAt(0.032, 0.045, x - 0.1, COVER_TOP + 0.045, z), Kit.boltAt(0.032, 0.045, x + 0.1, COVER_TOP + 0.045, z)); // prettier-ignore
  }
  p.anchors.push([x, y, 0.2], [x, y, -1.0]);
}

/** Hoses for the fuel at low pressure: the supply of the pump, and the return of pump, rail and injectors. */
export function fuelhoses(p: Part): void {
  const y = PLUG_Y + 0.05;
  // The injectors give back what moves their needles, through an elbow on each
  const bow = dims.bores.slice(1).flatMap((z, i): Vec3[] => [
    [-0.06, y + 0.02, (z + dims.bores[i]) / 2],
    [0, y, z],
  ]);
  p.add('rubber', Kit.tube([[0, y, dims.bores[0]], ...bow, [0.04, y - 0.02, -1.56], [0.2, y - 0.14, -1.76], [0.5, 4.28, -1.96], [0.72, 4.02, -2.08]], 0.024, 72, 7)); // prettier-ignore
  for (const z of dims.bores) p.add('plastic', Kit.at(Kit.cyl(0.032, 0.08, 'y', 12), 0, PLUG_Y + 0.02, z), Kit.at(Kit.cyl(0.032, 0.12, 'z', 12), 0, y, z)); // prettier-ignore
  // Valve that keeps about 1 bar in this line
  p.add('zinc', Kit.aim(Kit.cyl(0.04, 0.14, 'y', 16), [0.32, 4.37, -1.83], [0.26, -0.13, -0.14]));
  // Supply, with the sensor for the temperature of the fuel in it, and the return of the pump
  const [sx, sy, sz] = PUMP_PORTS.supply;
  p.add('rubber', Kit.tube([[sx, sy - 0.02, sz], [sx, sy + 0.1, sz], [sx + 0.05, sy + 0.18, sz - 0.05], [FUEL_TEMP[0] - 0.06, FUEL_TEMP[1], FUEL_TEMP[2] + 0.02], FUEL_TEMP, [FUEL_TEMP[0] + 0.14, FUEL_TEMP[1] + 0.02, FUEL_TEMP[2] - 0.1], [1.9, 3.48, 0.6], [1.86, 3.56, 0.2]], 0.045, 40, 11)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.13, 0.13, 0.14, 0.02), ...FUEL_TEMP));
  const [bx, by, bz] = PUMP_PORTS.back;
  p.add('rubber', Kit.tube([[bx, by - 0.02, bz], [bx, by + 0.1, bz], [bx, by + 0.16, bz - 0.08], [1.5, 3.46, 0.72], [1.46, 3.54, 0.2]], 0.04, 26, 11)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.033, 0.006, 'z', 12, 0), 1.86, 3.56, 0.198), Kit.at(Kit.cyl(0.03, 0.006, 'z', 12, 0), 1.46, 3.54, 0.198)); // prettier-ignore
  for (const [x, at, z] of [PUMP_PORTS.supply, PUMP_PORTS.back]) p.add('zinc', Kit.at(Kit.ring(0.045, 0.055, 0.03, 'y', 18, 0), x, at + 0.05, z)); // prettier-ignore
  // Return of the rail
  const back = RAIL.from - 0.08;
  p.add('rubber', Kit.tube([[RAIL.x, RAIL.y - 0.15, back], [RAIL.x + 0.02, RAIL.y - 0.24, back - 0.02], [RAIL.x + 0.18, RAIL.y - 0.25, back - 0.05], [0.84, 4.18, back + 0.04], [0.9, 4.08, back + 0.1]], 0.034, 18, 10)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.026, 0.006, 'y', 12, 0), [0.9005, 4.079, back + 0.101], [0.04, -0.1, 0.04]));
  p.anchors.push([0, y, 0], FUEL_TEMP);
}
