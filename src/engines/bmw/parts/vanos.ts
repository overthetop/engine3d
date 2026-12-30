import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { SIDES, camCenter } from '../shapes';
import { CASE_Z } from './timingcase';

/** Oil under pressure waits here, on the exhaust side of the block. */
export const ACCUMULATOR: Vec3 = [-1.17, 0.62, 2.06];
/** Middle of the four valves, from the exhaust to the intake side. */
export const VALVES = [-0.27, -0.09, 0.09, 0.27] as const;
export const VALVE_Y = 3.72;

/** The unit on the front of the head that turns both camshafts against their wheels while the engine runs. */
export function vanos(p: Part): void {
  const z = CASE_Z + 0.01;
  const [ix, iy] = camCenter(1);
  const [ex, ey] = camCenter(-1);
  const plate = Kit.poly(Kit.hull([[ix, iy, 0.3], [ex, ey, 0.34], [0, 3.2, 0.12]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('case', Kit.at(Kit.ext(plate, 0.13, { bevel: 0.02, curve: 4 }), 0, 0, z + 0.065));
  for (const side of SIDES) {
    // Cylinder in line with each camshaft; its piston pushes a slanted gear
    const [x, y] = camCenter(side);
    const r = side > 0 ? 0.2 : 0.25;
    const long = side > 0 ? 0.36 : 0.26;
    p.add('case', Kit.at(Kit.lathe([[0, 0], [r + 0.03, 0], [r + 0.02, 0.04], [r, 0.06], [r, long - 0.04], [r - 0.03, long], [0, long]], 36, 'z'), x, y, z + 0.12)); // prettier-ignore
    p.add('polish', Kit.at(Kit.cyl(r - 0.05, 0.04, 'z', 32), x, y, z + 0.13 + long));
    p.add('bolt', Kit.at(Kit.hex(0.06, 0.05, 'z'), x, y, z + 0.17 + long));
    for (const [dx, dy] of Kit.circle(side > 0 ? 4 : 6, r - 0.02, 0.4)) {
      p.add('case', Kit.at(Kit.cyl(0.042, long - 0.02, 'z', 12), x + dx * 1.12, y + dy * 1.12, z + 0.11 + long / 2));
      p.add('zinc', Kit.at(Kit.hex(0.026, 0.03, 'z'), x + dx * 1.12, y + dy * 1.12, z + 0.12 + long));
    }
  }
  // Four solenoid valves: advance and retard for each camshaft
  p.add('case', Kit.at(Kit.box(0.78, 0.24, 0.22, 0.03), 0, 3.6, z + 0.2));
  for (const x of VALVES) {
    p.add('zinc', Kit.at(Kit.cyl(0.066, 0.05, 'y', 18), x, VALVE_Y + 0.015, z + 0.2));
    p.add('black', Kit.at(Kit.cyl(0.075, 0.18, 'y', 20), x, VALVE_Y + 0.12, z + 0.2));
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.02, 'y', 14), x, VALVE_Y + 0.215, z + 0.2));
  }
  accumulator(p, [ex, ey - 0.27, z + 0.2]);
  p.label('DOUBLE VANOS', 0.42, 0.07, [0.015, 3.4, z + 0.133, 0, 0, 0], { color: '#3b4148', metalness: 0.4 });
  p.anchors.push([ix, iy, z + 0.4], [ex, ey, z + 0.4]);
}

/** Pressure vessel with its steel line up to the pump. */
function accumulator(p: Part, from: Vec3): void {
  const [x, y, z] = ACCUMULATOR;
  p.add('gloss', Kit.at(Kit.lathe([[0, -0.3], [0.06, -0.29], [0.12, -0.25], [0.135, -0.18], [0.135, 0.18], [0.12, 0.25], [0.06, 0.29], [0, 0.3]], 28, 'z'), x, y, z)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.06, 0.09, 'z'), x, y, z + 0.32));
  for (const dz of [-0.12, 0.12]) {
    p.add('zinc', Kit.at(Kit.ring(0.134, 0.146, 0.05, 'z', 28, 0), x, y, z + dz));
    p.add('forged', Kit.at(Kit.box(0.2, 0.05, 0.07, 0.008), x + 0.17, y + 0.06, z + dz));
  }
  p.add('satin', Kit.tube([[x, y, z + 0.34], [x, y + 0.05, z + 0.6], [x + 0.05, y + 0.5, z + 0.95], [x + 0.13, y + 1.4, z + 1.2], [x + 0.2, y + 2.1, z + 1.3], [from[0] - 0.24, from[1] - 0.1, from[2] + 0.03], [from[0] - 0.02, from[1] - 0.02, from[2]]], 0.03, 54, 9)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(0.055, 0.08), from[0], from[1] + 0.01, from[2]));
}
