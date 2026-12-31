import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { HEAD_W } from '../shapes';
import { CHANNEL_Y } from './cover';

/** Middle and ends of the common rail, along the intake side. */
export const RAIL = { x: 0.95, y: 3.68, r: 0.085, from: -1.62, to: 1.46 } as const;
/** Height of the thread where the fuel enters an injector, and of the top of its solenoid. */
const INLET_Y = 4.0;
export const PLUG_Y = 4.17;
/** z on the rail of the line to each injector, and of the one from the pump. */
const outletOf = (z: number) => z * 0.9 + 0.1;
export const RAIL_INLET = 0.82;

/** Four injectors in the middle of the cylinders, and the rail that keeps fuel ready for them at high pressure. */
export function injectors(p: Part): void {
  for (const z of dims.bores) {
    injector(p, z);
    line(p, z);
    clamp(p, z);
    p.anchors.push([0, 2.8, z]);
  }
  leakLine(p);
  rail(p);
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
  p.add('zinc', Kit.at(Kit.hex(0.05, 0.075, 'x'), 0.19, INLET_Y, z));
}

/** Steel line of equal length for every cylinder, so that each gets the same amount. */
function line(p: Part, z: number): void {
  const to = outletOf(z);
  const path: Vec3[] = [[0.21, INLET_Y, z], [0.33, INLET_Y + 0.02, z], [0.44, 4.12, z + (to - z) * 0.2], [0.58, 4.18, z + (to - z) * 0.5], [0.76, 4.16, z + (to - z) * 0.8], [0.9, 4.06, to], [RAIL.x, 3.92, to], [RAIL.x, 3.82, to]]; // prettier-ignore
  p.add('zinc', Kit.tube(path, 0.03, 36, 10));
  p.add('satin', Kit.at(Kit.cyl(0.04, 0.1, 'y', 14), RAIL.x, RAIL.y + 0.1, to));
  p.add('zinc', Kit.at(Kit.hex(0.052, 0.075), RAIL.x, RAIL.y + 0.17, to));
}

/** Forked bracket that one bolt presses down on the injector. */
function clamp(p: Part, z: number): void {
  const y = CHANNEL_Y + 0.1;
  p.add('forged', Kit.at(Kit.box(0.11, 0.05, 0.2, 0.012), 0, y + 0.015, z - 0.2));
  for (const x of [-0.105, 0.105]) p.add('forged', Kit.at(Kit.box(0.045, 0.05, 0.24, 0.01), x, y + 0.015, z - 0.05));
  p.add('zinc', Kit.boltAt(0.038, 0.055, 0, y + 0.04, z - 0.2), Kit.at(Kit.cyl(0.028, 0.16, 'y', 12), 0, y - 0.07, z - 0.2)); // prettier-ignore
}

/** Hose for the fuel that the injectors use to move their needles. It flows back to the tank. */
function leakLine(p: Part): void {
  const y = PLUG_Y + 0.05;
  const bow = dims.bores.slice(1).flatMap((z, i): Vec3[] => [
    [0.05, y + 0.03, (z + dims.bores[i]) / 2],
    [0, y, z],
  ]);
  p.add('rubber', Kit.tube([[0, y, dims.bores[0]], ...bow, [-0.02, y - 0.01, -1.62], [-0.08, y - 0.06, -1.86], [-0.2, 4.0, -2.1], [-0.42, 3.84, -2.2], [-0.72, 3.78, -2.2]], 0.022, 80, 8)); // prettier-ignore
  for (const z of dims.bores) p.add('plastic', Kit.at(Kit.cyl(0.032, 0.08, 'y', 12), 0, PLUG_Y + 0.02, z), Kit.at(Kit.cyl(0.032, 0.12, 'z', 12), 0, y, z)); // prettier-ignore
}

function rail(p: Part): void {
  const { x, y, r, from, to } = RAIL;
  p.add('forged', Kit.at(Kit.cyl(r, to - from, 'z', 30, 0.02), x, y, (from + to) / 2));
  for (const z of [...dims.bores.map(outletOf), RAIL_INLET]) p.add('forged', Kit.at(Kit.ring(r - 0.01, r + 0.022, 0.12, 'z', 26), x, y, z)); // prettier-ignore
  // Pressure sensor in front, and the valve that lets surplus fuel out at the rear
  p.add('zinc', Kit.at(Kit.hex(0.095, 0.07, 'z'), x, y, to), Kit.at(Kit.hex(0.095, 0.07, 'z'), x, y, from));
  p.add('zinc', Kit.at(Kit.cyl(0.08, 0.18, 'z', 26), x, y, from - 0.12));
  p.add('black', Kit.at(Kit.cyl(0.075, 0.05, 'z', 24), x, y, from - 0.23));
  p.add('satin', Kit.tube([[x, y - 0.06, from - 0.08], [x + 0.01, y - 0.2, from - 0.08], [x + 0.06, y - 0.36, from - 0.12], [x + 0.08, y - 0.5, from - 0.2]], 0.026, 18, 10)); // prettier-ignore
  // Brackets on the head
  for (const z of [1.092, -1.092]) {
    p.add('satin', Kit.at(Kit.ring(r, r + 0.03, 0.1, 'z', 28), x, y, z), Kit.at(Kit.box(0.05, 0.3, 0.1, 0.012), x - 0.09, y - 0.21, z)); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.034, 0.05, x - 0.065, 3.4, z, 0, 0, -Math.PI / 2));
    p.add('alu', Kit.at(Kit.box(0.08, 0.14, 0.12, 0.012), HEAD_W + 0.11, 3.4, z));
  }
}
