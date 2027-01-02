import { sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import { PUMP, PUMP_DRIVE, PUMP_TEETH } from '../chain';
import type { AudiMoving } from '../moving';

/** Where the pump draws its oil, in the deep part of the pan. */
const SUMP: Vec3 = [0.05, -1.54, -0.5];
/** Valve that switches between the two pressures, in the side of the upper oil pan. */
export const PRESSURE_VALVE: Vec3 = [0.97, -0.74, 2.0];

/** Pump with two outer gears. A slider changes how far they overlap, and so how much oil they move. */
export function oilpump(p: Part, moving: AudiMoving): void {
  const [x, y] = PUMP;
  const { z, loop } = PUMP_DRIVE;
  const body = Kit.poly(
    Kit.hull([
      [0, 0, 0.17],
      [0.27, 0, 0.17],
    ]).filter((_, i) => i % 3 === 0),
  );
  p.add('diecast', Kit.at(Kit.ext(body, 0.44, { bevel: 0.016, curve: 2 }), x, y, 1.83));
  p.add('satin', Kit.at(Kit.ext(body, 0.03, { bevel: 0.004, curve: 2 }), x, y, 2.07));
  p.add('diecast', Kit.at(Kit.ring(0.05, 0.1, 0.1, 'z', 24), x, y, 2.12), Kit.at(Kit.cyl(0.09, 0.3, 'z', 22), x + 0.27, y, 1.5)); // prettier-ignore
  for (const [dx, dy] of [[-0.08, 0.13], [0.35, 0.13], [-0.08, -0.13], [0.35, -0.13], [0.135, 0.15], [0.135, -0.15]]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 2.1)); // prettier-ignore
  // Legs up to the block
  for (const [lx, lz] of [
    [-0.3, 1.8],
    [0.72, 1.8],
    [0.72, 1.5],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.box(0.1, 0.44, 0.1, 0.02), lx, -0.78, lz));
    p.add('zinc', Kit.boltAt(0.034, 0.05, lx, -1.0, lz, Math.PI));
  }
  p.add('diecast', Kit.at(Kit.box(0.36, 0.09, 0.1, 0.02), x + 0.42, y + 0.04, 1.8), Kit.at(Kit.box(0.4, 0.09, 0.1, 0.02), x - 0.34, y + 0.04, 1.8)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), PUMP_TEETH.crank / PUMP_TEETH.pump);
  p.mesh('forged', [Kit.at(sprocket(loop, 0, 0.03, false), 0, 0, z)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.34, 'z', 16), 0, 0, 2.12)], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.06, 0.05, 'z'), 0, 0, z + 0.03)], spin);
  p.anchors.push([x, y, 1.85]);
}

/** The pump draws its oil through this pipe, from the deepest part of the pan. */
export function pickup(p: Part): void {
  const [x, y] = PUMP;
  p.add('plastic', Kit.tube([[x + 0.1, y - 0.12, 1.66], [x + 0.08, -1.16, 1.45], [x, -1.2, 1.05], [0.12, -1.24, 0.4], [SUMP[0], -1.36, -0.2], [SUMP[0], -1.5, -0.46], SUMP], 0.085, 54, 16)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.lathe([[0.22, -0.07], [0.24, -0.065], [0.23, -0.03], [0.12, 0.03], [0.09, 0.06]], 32), ...SUMP)); // prettier-ignore
  p.add('forged', Kit.at(Kit.cyl(0.22, 0.01, 'y', 30, 0), SUMP[0], SUMP[1] - 0.064, SUMP[2]));
  for (let i = -3; i <= 3; i++) {
    const reach = Math.sqrt(0.215 ** 2 - (i * 0.058) ** 2) * 2;
    p.add('bolt', Kit.at(Kit.box(0.008, 0.008, reach, 0), SUMP[0] + i * 0.058, SUMP[1] - 0.072, SUMP[2]), Kit.at(Kit.box(reach, 0.008, 0.008, 0), SUMP[0], SUMP[1] - 0.072, SUMP[2] + i * 0.058)); // prettier-ignore
  }
  p.anchors.push([...SUMP]);
}

/** Solenoid that switches the pump between its two levels. */
export function pressurevalve(p: Part): void {
  const [x, y, z] = PRESSURE_VALVE;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('satin', put(Kit.lathe([[0, -0.24], [0.036, -0.24], [0.04, -0.23], [0.04, -0.12], [0.055, -0.11], [0.055, 0.08], [0, 0.08]], 18, 'x'))); // prettier-ignore
  p.add('rubber', put(Kit.at(Kit.torus(0.056, 0.008, 'x', 20, 6), -0.02, 0, 0)));
  p.add('zinc', put(Kit.lathe([[0, 0.08], [0.085, 0.08], [0.095, 0.09], [0.095, 0.3], [0.085, 0.31], [0, 0.31]], 26, 'x'))); // prettier-ignore
  p.add('forged', put(Kit.at(Kit.box(0.02, 0.22, 0.07, 0.005), 0.09, -0.07, 0)));
  p.add('zinc', Kit.boltAt(0.026, 0.035, x + 0.1, y - 0.14, z, 0, 0, -Math.PI / 2));
  p.anchors.push([x + 0.25, y, z]);
}
