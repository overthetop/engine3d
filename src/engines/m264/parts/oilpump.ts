import { sprocket } from '../../../modeling/chain';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec3 } from '../../../types';
import { PUMP, PUMP_DRIVE, PUMP_TEETH } from '../chain';
import type { M264Moving } from '../moving';
import { boltAt, box } from '../shapes';

/** Where the pump draws its oil, in the deep part of the pan. */
const SUMP: Vec3 = [0.1, -2.16, -1.0];
/** Valve that switches between the two pressures, in the side of the oil pan. */
export const PRESSURE_VALVE: Vec3 = [1.02, -0.98, 1.75];

/** Vane pump. Oil pressure shifts the ring around its vanes, and so changes how much oil it moves. */
export function oilpump(p: Part, moving: M264Moving): void {
  const [x, y] = PUMP;
  const { z, loop } = PUMP_DRIVE;
  const body = Kit.poly(Kit.hull([[0, 0, 0.27], [0.2, 0.06, 0.2], [-0.12, 0.1, 0.22]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(body, 0.4, { bevel: 0.016, curve: 2 }), x, y, 1.72));
  p.add('satin', Kit.at(Kit.ext(body, 0.04, { bevel: 0.006, curve: 2 }), x, y, 1.945));
  p.add('diecast', Kit.at(Kit.ring(0.05, 0.1, 0.07, 'z', 12), x, y, 2.0), Kit.at(box(0.2, 0.3, 0.34, 0.02), x + 0.28, y - 0.02, 1.72)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(7, 0.235, 0.3))
    p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 1.975));
  // Spring of the ring, behind a plug
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.05, 'x'), x - 0.35, y + 0.06, 1.72), Kit.at(Kit.cyl(0.075, 0.1, 'x', 10), x - 0.3, y + 0.06, 1.72)); // prettier-ignore
  // Legs up to the front main bearing
  for (const dx of [-0.48, 0.48]) {
    p.add('diecast', Kit.at(box(0.12, 0.42, 0.14, 0.02), dx, -0.72, 1.8), Kit.at(box(0.34, 0.09, 0.12, 0.02), dx * 0.72, -0.93, 1.8)); // prettier-ignore
    p.add('zinc', boltAt(0.034, 0.05, dx, -0.93, 1.8, Math.PI));
  }
  const spin = turning(moving, p.addGroup(x, y), PUMP_TEETH.crank / PUMP_TEETH.pump);
  p.mesh('forged', [Kit.at(sprocket(loop, 0, 0.03, false), 0, 0, z)], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.3, 'z', 8), 0, 0, 1.98)], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.06, 0.05, 'z'), 0, 0, z + 0.03)], spin);
  p.anchors.push([x, y, 1.75]);
}

/** Pipe of plastic from the deepest part of the pan to the pump, with a sieve at its foot. */
export function pickup(p: Part): void {
  const [x, y] = PUMP;
  const [sx, sy, sz] = SUMP;
  p.add('plastic', Kit.tube([[x + 0.2, y - 0.12, 1.56], [x + 0.2, -1.3, 1.44], [0.16, -1.37, 1.2], [0, -1.38, 1.0], [0, -1.38, 0.6], [0.06, -1.375, 0.2], [sx, -1.375, -0.3], [sx, -1.42, -0.62], [sx, -1.6, -0.9], [sx, -1.9, sz], SUMP], 0.068, 39, 12)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.ring(0.07, 0.12, 0.05, 'y', 18), x + 0.2, y - 0.2, 1.56));
  p.add('plastic', Kit.at(Kit.lathe([[0.22, -0.07], [0.24, -0.065], [0.23, -0.03], [0.12, 0.03], [0.07, 0.06]], 24), ...SUMP)); // prettier-ignore
  p.add('plastic', Kit.at(box(0.16, 0.05, 0.05, 0.01), 0.16, -1.375, 0.1));
  p.add('forged', Kit.at(Kit.cyl(0.22, 0.01, 'y', 24, 0), sx, sy - 0.064, sz));
  for (let i = -3; i <= 3; i++) {
    const reach = Math.sqrt(0.215 ** 2 - (i * 0.058) ** 2) * 2;
    p.add('bolt', Kit.at(box(0.008, 0.008, reach, 0), sx + i * 0.058, sy - 0.072, sz), Kit.at(box(reach, 0.008, 0.008, 0), sx, sy - 0.072, sz + i * 0.058)); // prettier-ignore
  }
  p.anchors.push([...SUMP]);
}

/** Solenoid that switches the pump between its two pressures. */
export function pressurevalve(p: Part): void {
  const [x, y, z] = PRESSURE_VALVE;
  const put = (g: ReturnType<typeof Kit.cyl>) => Kit.at(g, x, y, z);
  p.add('satin', put(Kit.lathe([[0, -0.24], [0.036, -0.24], [0.04, -0.23], [0.04, -0.12], [0.055, -0.11], [0.055, 0.08], [0, 0.08]], 16, 'x'))); // prettier-ignore
  p.add('rubber', put(Kit.at(Kit.torus(0.056, 0.008, 'x', 12, 6), -0.02, 0, 0)));
  p.add('black', put(Kit.lathe([[0, 0.08], [0.085, 0.08], [0.095, 0.09], [0.095, 0.3], [0.085, 0.31], [0, 0.31]], 20, 'x'))); // prettier-ignore
  p.add('forged', put(Kit.at(box(0.02, 0.22, 0.07, 0.005), 0.09, -0.07, 0)));
  p.add('zinc', boltAt(0.026, 0.035, x + 0.1, y - 0.14, z, 0, 0, -Math.PI / 2));
  p.anchors.push([x + 0.25, y, z]);
}
