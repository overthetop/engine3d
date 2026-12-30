import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { onIntake } from '../shapes';
import { WATER } from './accessory';
import { CASE_Z } from './timingcase';

/** Pipe that collects the coolant from the head, beside its three outlets. */
const [OUTLET_X, OUTLET_Y] = onIntake(0.02, -0.36);
export const RETURN = { x: OUTLET_X + 0.12, y: OUTLET_Y - 0.02 };

/** Coolant pump, thermostat housing and the pipe that brings the hot coolant forward. */
export function cooling(p: Part): void {
  const [x, y] = WATER;
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.33, 0], [0.33, 0.04], [0.27, 0.06], [0.24, 0.1], [0.12, 0.13], [0.11, 0.2], [0, 0.2]], 36, 'z'), x, y, CASE_Z)); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.05, 0.2, 'z', 16), x, y, CASE_Z + 0.24));
  p.add(
    'zinc',
    Kit.boltsOn(Kit.circle(6, 0.295, 0.5), CASE_Z + 0.04, 1, 0.024).map((g) => Kit.at(g, x, y, 0)),
  );
  // Impeller, on the far side of the housing
  p.add('nylon', ...Kit.circle(7, 0.1).map(([dx, dy]) => Kit.at(Kit.box(0.12, 0.012, 0.06, 0.002), x + dx, y + dy, CASE_Z - 0.09, 0, 0, Math.atan2(dy, dx) + 0.5))); // prettier-ignore
  thermostat(p);
  p.add('satin', Kit.tube([[RETURN.x, RETURN.y, -1.98], [RETURN.x, RETURN.y, 0], [RETURN.x, RETURN.y, 2.75], [RETURN.x - 0.03, RETURN.y, 3.1], [0.86, RETURN.y + 0.01, 3.4], [0.66, 2.52, 3.55]], 0.068, 60, 14)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.066, 0.04, 'z', 16), RETURN.x, RETURN.y, -1.99));
  for (const z of [1.82, 0, -1.82]) {
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.12, 'x', 14), RETURN.x - 0.07, RETURN.y + 0.01, z));
    p.add('zinc', Kit.at(Kit.ring(0.05, 0.075, 0.03, 'x', 16), RETURN.x - 0.075, RETURN.y + 0.01, z));
  }
  p.anchors.push([x, y, CASE_Z + 0.15], [0.45, 2.5, CASE_Z + 0.2], [RETURN.x, RETURN.y, 0]);
}

/** Housing of the thermostat with the necks of both radiator hoses. */
function thermostat(p: Part): void {
  const [x, y] = [0.4, 2.52];
  p.add('diecast', Kit.at(Kit.box(0.46, 0.4, 0.08, 0.02), x, y, CASE_Z + 0.04), Kit.at(Kit.cyl(0.19, 0.24, 'z', 30, 0.03), x, y, CASE_Z + 0.18)); // prettier-ignore
  for (const [dx, dy] of [[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]]) p.add('zinc', Kit.boltAt(0.026, 0.035, x + dx, y + dy, CASE_Z + 0.08, Math.PI / 2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0.1, 0], [0.12, 0], [0.12, 0.17], [0.135, 0.18], [0.12, 0.21], [0.1, 0.21], [0.1, 0]], 26, 'z'), x, y, CASE_Z + 0.29)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.1, 0.01, 'z', 20, 0), x, y, CASE_Z + 0.4));
  p.add('rubber', Kit.tube([[x, y, CASE_Z + 0.4], [x, y + 0.01, CASE_Z + 0.55], [x + 0.06, y + 0.08, CASE_Z + 0.72], [x + 0.2, y + 0.16, CASE_Z + 0.82]], 0.145, 14, 18)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.145, 0.156, 0.04, 'z', 28, 0), x, y, CASE_Z + 0.46));
  p.add('dark', Kit.aim(Kit.cyl(0.115, 0.01, 'y', 20, 0), [x + 0.203, y + 0.162, CASE_Z + 0.823], [0.8, 0.45, 0.6]));
}
