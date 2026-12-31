import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { CASE_Z } from './timingcase';

/** Shaft of the coolant pump. The belt turns it. */
export const COOLANT_PUMP: Vec2 = [-0.34, 1.62];
/** Middle of the thermostat's housing. */
const THERMOSTAT = { x: 0.3, y: 2.36 };

/** Coolant pump on the front, and the thermostat that decides when the radiator gets hot coolant. */
export function cooling(p: Part): void {
  const [x, y] = COOLANT_PUMP;
  const front = CASE_Z;
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.34, 0], [0.34, 0.04], [0.3, 0.06], [0.28, 0.09], [0.12, 0.12], [0.1, 0.17], [0, 0.17]], 44, 'z'), x, y, front)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(Kit.circle(6, 0.31, 0.3).map(([dx, dy]): Vec2 => [x + dx, y + dy]), front + 0.045, 1, 0.026)); // prettier-ignore
  // Impeller and shaft, behind the wall
  const inside = p.addHidden();
  p.mesh('nylon', Kit.circle(7, 0.13).map(([dx, dy]) => Kit.at(Kit.box(0.17, 0.014, 0.08, 0.003), x + dx, y + dy, front - 0.1, 0, 0, Math.atan2(dy, dx) + 0.6)), inside); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.045, 0.3, 'z', 16), x, y, front - 0.02)], inside);
  // Channel up to the thermostat
  p.add('diecast', Kit.tube([[x + 0.12, y + 0.2, front + 0.02], [x + 0.26, y + 0.42, front + 0.03], [THERMOSTAT.x - 0.16, THERMOSTAT.y - 0.18, front + 0.04], [THERMOSTAT.x, THERMOSTAT.y, front + 0.05]], 0.13, 20, 18)); // prettier-ignore
  thermostat(p);
  p.anchors.push([x, y, front + 0.1], [THERMOSTAT.x, THERMOSTAT.y, front + 0.1]);
}

function thermostat(p: Part): void {
  const { x, y } = THERMOSTAT;
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.26, 0], [0.26, 0.05], [0.22, 0.07], [0.22, 0.16], [0.25, 0.17], [0.25, 0.21], [0, 0.21]], 40, 'z'), x, y, CASE_Z)); // prettier-ignore
  const lid = Kit.poly(Kit.hull([[x - 0.23, y + 0.1, 0.055], [x + 0.23, y - 0.1, 0.055], [x, y, 0.25]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(lid, 0.05, { bevel: 0.01, curve: 2 }), 0, 0, CASE_Z + 0.24));
  p.add('zinc', Kit.boltsOn([[x - 0.23, y + 0.1], [x + 0.23, y - 0.1]], CASE_Z + 0.265, 1, 0.032)); // prettier-ignore
  // Neck for the radiator hose
  const z = CASE_Z + 0.26;
  p.add('alu', Kit.tube([[x, y, z - 0.02], [x + 0.02, y, z + 0.09], [x + 0.12, y - 0.02, z + 0.2], [x + 0.3, y - 0.06, z + 0.26]], 0.15, 20, 24)); // prettier-ignore
  p.add('rubber', Kit.tube([[x + 0.22, y - 0.04, z + 0.24], [x + 0.36, y - 0.08, z + 0.27], [x + 0.54, y - 0.17, z + 0.29], [x + 0.68, y - 0.3, z + 0.3]], 0.19, 18, 24)); // prettier-ignore
  p.add('dark', Kit.aim(Kit.cyl(0.155, 0.008, 'y', 24, 0), [x + 0.6805, y - 0.3005, z + 0.3], [0.14, -0.13, 0.01]));
}
