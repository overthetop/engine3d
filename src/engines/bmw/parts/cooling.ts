import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { CRANK_R, FRONT, WATER } from '../belts';
import type { BmwMoving } from '../moving';
import { CASE_Z, onIntake } from '../shapes';
import { grooved, spokes } from './accessory';

/** Pipe that collects the coolant from the head, beside its three outlets. */
const [OUTLET_X, OUTLET_Y] = onIntake(0.02, -0.36);
const RETURN = { x: OUTLET_X + 0.12, y: OUTLET_Y - 0.02 };

/** Middle of the thermostat on the front of the head. */
const HOUSING = [0.47, 2.6] as const;

/** Coolant pump in the front of the case, with its pulley and the wheel that moves the coolant. */
export function waterpump(p: Part, moving: BmwMoving): void {
  const { x, y, r } = WATER;
  p.add('steel', Kit.at(Kit.ring(0.18, 0.28, 0.006, 'z', 36, 0), x, y, CASE_Z + 0.021));
  p.add('diecast', Kit.at(Kit.lathe([[0, 0], [0.278, 0], [0.278, 0.04], [0.2, 0.055], [0.18, 0.08], [0.11, 0.1], [0.1, 0.15], [0, 0.15]], 36, 'z'), x, y, CASE_Z + 0.024)); // prettier-ignore
  p.add(
    'zinc',
    Kit.boltsOn(Kit.circle(6, 0.24, 0.5), CASE_Z + 0.064, 1, 0.026).map((g) => Kit.at(g, x, y, 0)),
  );
  const spin = turning(moving, p.addGroup(x, y), CRANK_R / r);
  p.mesh('steel', [Kit.at(Kit.cyl(0.05, 0.62, 'z', 16), 0, 0, CASE_Z + 0.05)], spin);
  p.mesh('nylon', [Kit.at(Kit.cyl(0.17, 0.02, 'z', 28), 0, 0, CASE_Z - 0.075), ...Kit.circle(7, 0.1).map(([dx, dy]) => Kit.at(Kit.box(0.14, 0.014, 0.07, 0.002), dx, dy, CASE_Z - 0.115, 0, 0, Math.atan2(dy, dx) + 0.6))], spin); // prettier-ignore
  p.mesh('satin', [grooved(r, r - 0.05, FRONT, 0.22), Kit.at(spokes(r - 0.03), 0, 0, FRONT - 0.03)], spin);
  p.mesh('bolt', Kit.circle(4, 0.13).map(([dx, dy]) => Kit.at(Kit.hex(0.034, 0.05, 'z'), dx, dy, FRONT + 0.005)), spin); // prettier-ignore
  p.anchors.push([x, y, FRONT]);
}

/** Pipe beside the head that collects the hot coolant and brings it to the thermostat. */
export function coolantpipe(p: Part): void {
  const [x, y] = HOUSING;
  p.add('satin', Kit.tube([[RETURN.x, RETURN.y, -1.98], [RETURN.x, RETURN.y, 0], [RETURN.x, RETURN.y, 2.75], [RETURN.x, RETURN.y, 3.2], [RETURN.x - 0.05, RETURN.y + 0.02, 3.42], [x + 0.3, y, 3.5], [x + 0.14, y, 3.5]], 0.068, 60, 14)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.066, 0.04, 'z', 16), RETURN.x, RETURN.y, -1.99));
  for (const z of [1.82, 0, -1.82]) {
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.12, 'x', 14), RETURN.x - 0.07, RETURN.y + 0.01, z));
    p.add('zinc', Kit.at(Kit.box(0.025, 0.2, 0.12, 0.008), RETURN.x - 0.085, RETURN.y + 0.01, z));
    for (const dy of [-0.075, 0.075]) p.add('zinc', Kit.boltAt(0.024, 0.03, RETURN.x - 0.072, RETURN.y + 0.01 + dy, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  }
  p.anchors.push([RETURN.x, RETURN.y, 0], [RETURN.x, RETURN.y, 2.6]);
}

/** Housing on the head with the thermostat inside, and the hose to the radiator. */
export function thermostat(p: Part): void {
  const [x, y] = HOUSING;
  p.add('diecast', Kit.at(Kit.box(0.44, 0.38, 0.08, 0.02), x, y, CASE_Z + 0.04), Kit.at(Kit.ring(0.1, 0.18, 0.24, 'z', 30, 0.02), x, y, CASE_Z + 0.18)); // prettier-ignore
  for (const [dx, dy] of [[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]]) p.add('zinc', Kit.boltAt(0.026, 0.035, x + dx, y + dy, CASE_Z + 0.08, Math.PI / 2)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.lathe([[0.1, 0], [0.12, 0], [0.12, 0.17], [0.135, 0.18], [0.12, 0.21], [0.1, 0.21], [0.1, 0]], 26, 'z'), x, y, CASE_Z + 0.29)); // prettier-ignore
  // Thermostat: plate, valve and the capsule of wax that pushes it open
  p.add('copper', Kit.at(Kit.cyl(0.098, 0.02, 'z', 24), x, y, CASE_Z + 0.26), Kit.at(Kit.cyl(0.05, 0.12, 'z', 18), x, y, CASE_Z + 0.18)); // prettier-ignore
  p.add('rubber', Kit.tube([[x, y, CASE_Z + 0.4], [x, y + 0.01, CASE_Z + 0.55], [x + 0.06, y + 0.08, CASE_Z + 0.72], [x + 0.2, y + 0.16, CASE_Z + 0.82]], 0.145, 14, 18)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.ring(0.145, 0.156, 0.04, 'z', 28, 0), x, y, CASE_Z + 0.46));
  p.add('dark', Kit.aim(Kit.cyl(0.115, 0.01, 'y', 20, 0), [x + 0.203, y + 0.162, CASE_Z + 0.823], [0.8, 0.45, 0.6]));
  p.anchors.push([x, y, CASE_Z + 0.2]);
}
