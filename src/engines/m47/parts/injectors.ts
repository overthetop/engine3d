import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { HP_PUMP } from '../chain';
import { HEAD_W } from '../shapes';
import { CHANNEL_Y } from './cover';

/** Middle and ends of the common rail, along the intake side. */
export const RAIL = { x: 0.95, y: 3.88, r: 0.085, from: -1.62, to: 1.46 } as const;
/** Height of the thread where the fuel enters an injector, and of the top of its solenoid. */
const INLET_Y = 4.0;
export const PLUG_Y = 4.17;
/** z on the rail of the line to each injector, and of the one from the pump. */
const outletOf = (z: number) => z * 0.9 + 0.1;
const RAIL_INLET = 0.82;
/** Sensor in the supply of the high-pressure pump. */
export const FUEL_TEMP: Vec3 = [1.12, 1.76, 0.72];

/** Four injectors in the middle of the cylinders, each held down by a forked bracket. */
export function injectors(p: Part): void {
  for (const z of dims.bores) {
    injector(p, z);
    clamp(p, z);
    p.anchors.push([0, 2.8, z]);
  }
}

function injector(p: Part, z: number): void {
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, 0, 0, z);
  p.add('steel', put(Kit.lathe([[0, 2.235], [0.012, 2.235], [0.02, 2.25], [0.034, 2.27], [0.034, 2.42], [0.07, 2.45], [0.07, 2.62], [0.082, 2.65], [0.082, 2.9]], 24))); // prettier-ignore
  p.add('copper', put(Kit.at(Kit.ring(0.034, 0.072, 0.016, 'y', 24), 0, 2.44, 0)));
  p.add('satin', put(Kit.lathe([[0.082, 2.89], [0.084, 2.9], [0.084, 3.88], [0.098, 3.9], [0.098, 4.05], [0.07, 4.07], [0, 4.07]], 24))); // prettier-ignore
  p.add('zinc', put(Kit.at(Kit.hex(0.092, 0.05), 0, 4.08, 0)));
  // Solenoid with the socket for its plug
  p.add('black', put(Kit.lathe([[0, 4.09], [0.082, 4.09], [0.088, 4.1], [0.088, PLUG_Y - 0.02], [0.07, PLUG_Y], [0, PLUG_Y]], 24)), Kit.at(Kit.box(0.12, 0.09, 0.17), 0, 4.13, z + 0.12)); // prettier-ignore
  p.add('filter', Kit.at(Kit.box(0.125, 0.095, 0.03, 0.005), 0, 4.13, z + 0.19));
  p.add('satin', Kit.at(Kit.cyl(0.036, 0.1, 'x', 16), 0.12, INLET_Y, z));
}

/** Steel lines from the rail to the injectors, and the one from the pump up to the rail. */
export function injectorlines(p: Part): void {
  for (const z of dims.bores) line(p, z);
  const [x, y] = HP_PUMP;
  p.add('zinc', Kit.tube([[x + 0.36, y + 0.12, 1.62], [x + 0.44, y + 0.16, 1.62], [x + 0.48, y + 0.36, 1.56], [x + 0.42, y + 0.72, 1.32], [x + 0.18, y + 1.0, 1.02], [RAIL.x, y + 1.3, 0.91], [RAIL.x, y + 1.9, 0.86], [RAIL.x, RAIL.y - 0.2, RAIL_INLET], [RAIL.x, RAIL.y - 0.12, RAIL_INLET]], 0.03, 70, 9)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.052, 0.075), RAIL.x, RAIL.y - 0.14, RAIL_INLET), Kit.at(Kit.hex(0.05, 0.07, 'x'), x + 0.34, y + 0.12, 1.62)); // prettier-ignore
  p.anchors.push([0.6, 4.2, 1.35], [RAIL.x, 3.0, 0.9]);
}

/** Two shapes repeat, so that all four lines are nearly equal in length. */
function line(p: Part, z: number): void {
  const to = outletOf(z);
  const path: Vec3[] = [[0.21, INLET_Y, z], [0.33, INLET_Y + 0.02, z], [0.44, 4.12, z + (to - z) * 0.2], [0.58, 4.18, z + (to - z) * 0.5], [0.76, 4.24, z + (to - z) * 0.8], [0.9, 4.22, to], [RAIL.x, 4.12, to], [RAIL.x, 4.02, to]]; // prettier-ignore
  p.add('zinc', Kit.tube(path, 0.03, 32, 9), Kit.at(Kit.hex(0.05, 0.075, 'x'), 0.21, INLET_Y, z));
  p.add('zinc', Kit.at(Kit.hex(0.052, 0.075), RAIL.x, RAIL.y + 0.17, to));
}

/** Forked bracket that one bolt presses down on the injector. */
function clamp(p: Part, z: number): void {
  const y = CHANNEL_Y + 0.1;
  p.add('forged', Kit.at(Kit.box(0.11, 0.05, 0.2, 0.012), 0, y + 0.015, z - 0.2));
  for (const x of [-0.105, 0.105]) p.add('forged', Kit.at(Kit.box(0.045, 0.05, 0.24, 0.01), x, y + 0.015, z - 0.05));
  p.add('zinc', Kit.boltAt(0.038, 0.055, 0, y + 0.04, z - 0.2), Kit.at(Kit.cyl(0.028, 0.16, 'y', 12), 0, y - 0.07, z - 0.2)); // prettier-ignore
}

/** Hoses for the fuel at low pressure: the supply of the pump, and the return of pump, rail and injectors. */
export function fuelhoses(p: Part): void {
  leakLine(p);
  const [x, y] = [HP_PUMP[0] - 0.08, HP_PUMP[1]];
  const clip = (at: number, z: number) => Kit.at(Kit.ring(0.05, 0.058, 0.03, 'z', 18, 0), x, at, z);
  // Supply, with the sensor for the temperature of the fuel in it
  p.add('rubber', Kit.tube([[x, y + 0.02, 1.08], [x, y + 0.02, 0.98], [x + 0.06, y + 0.1, 0.84], [x + 0.18, y + 0.3, 0.76], [FUEL_TEMP[0], FUEL_TEMP[1], FUEL_TEMP[2] + 0.02]], 0.048, 20, 11)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.box(0.12, 0.16, 0.12, 0.02), ...FUEL_TEMP));
  p.add('zinc', clip(y + 0.02, 1.05), clip(y - 0.15, 1.05));
  // Return, with a branch for the rail
  p.add('rubber', Kit.tube([[x, y - 0.15, 1.08], [x, y - 0.15, 0.96], [x + 0.04, y - 0.24, 0.82], [x + 0.02, y - 0.42, 0.7], [x - 0.02, y - 0.5, 0.5]], 0.048, 20, 11)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.036, 0.006, 'y', 12, 0), [x - 0.021, y - 0.503, 0.496], [-0.04, -0.08, -0.2]));
  const back = RAIL.from - 0.08;
  p.add('rubber', Kit.tube([[RAIL.x, RAIL.y - 0.16, back], [RAIL.x + 0.02, RAIL.y - 0.34, back - 0.02], [RAIL.x + 0.08, RAIL.y - 0.6, back - 0.12], [RAIL.x + 0.1, RAIL.y - 0.8, back - 0.26]], 0.04, 18, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.04, 0.05, 0.03, 'y', 16, 0), RAIL.x, RAIL.y - 0.2, back));
  p.add('dark', Kit.aim(Kit.cyl(0.03, 0.006, 'y', 12, 0), [RAIL.x + 0.1, RAIL.y - 0.8, back - 0.262], [0.02, -0.2, -0.14])); // prettier-ignore
  p.anchors.push([x, y, 1.0], [0, PLUG_Y + 0.05, 0]);
}

/** Hose for the fuel that the injectors use to move their needles, with a small elbow on each of them. */
function leakLine(p: Part): void {
  const y = PLUG_Y + 0.05;
  const bow = dims.bores.slice(1).flatMap((z, i): Vec3[] => [
    [0.05, y + 0.03, (z + dims.bores[i]) / 2],
    [0, y, z],
  ]);
  p.add('rubber', Kit.tube([[0, y, dims.bores[0]], ...bow, [-0.02, y - 0.01, -1.62], [-0.08, y - 0.06, -1.86], [-0.06, 4.0, -2.1], [0.02, 3.8, -2.24], [0.08, 3.6, -2.28]], 0.022, 72, 7)); // prettier-ignore
  for (const z of dims.bores) p.add('plastic', Kit.at(Kit.cyl(0.032, 0.08, 'y', 12), 0, PLUG_Y + 0.02, z), Kit.at(Kit.cyl(0.032, 0.12, 'z', 12), 0, y, z)); // prettier-ignore
}

/** Forged pipe that keeps fuel ready for all four injectors at high pressure. */
export function rail(p: Part): void {
  const { x, y, r, from, to } = RAIL;
  p.add('forged', Kit.at(Kit.cyl(r, to - from, 'z', 30, 0.02), x, y, (from + to) / 2));
  for (const z of [...dims.bores.map(outletOf), RAIL_INLET]) p.add('forged', Kit.at(Kit.ring(r - 0.01, r + 0.022, 0.12, 'z', 26), x, y, z)); // prettier-ignore
  // Pressure sensor in front, and the valve that lets surplus fuel out at the rear
  p.add('zinc', Kit.at(Kit.hex(0.095, 0.07, 'z'), x, y, to), Kit.at(Kit.hex(0.095, 0.07, 'z'), x, y, from));
  p.add('zinc', Kit.at(Kit.cyl(0.08, 0.18, 'z', 26), x, y, from - 0.12));
  p.add('black', Kit.at(Kit.cyl(0.075, 0.05, 'z', 24), x, y, from - 0.23));
  p.add('satin', Kit.at(Kit.cyl(0.03, 0.16, 'y', 12), x, y - 0.12, from - 0.08));
  for (const z of dims.bores.map(outletOf)) p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'y', 14), x, y + 0.1, z));
  // Brackets on the head
  for (const z of [1.05, -0.8]) {
    p.add('satin', Kit.at(Kit.ring(r, r + 0.03, 0.1, 'z', 28), x, y, z), Kit.at(Kit.box(0.05, 0.46, 0.1, 0.012), x - 0.09, y - 0.26, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.034, 0.05, x - 0.065, 3.46, z, 0, 0, -Math.PI / 2));
    p.add('alu', Kit.at(Kit.box(0.11, 0.14, 0.12, 0.012), HEAD_W + 0.045, 3.46, z));
  }
  p.anchors.push([x, y, 0.4], [x, y, -1.2]);
}
