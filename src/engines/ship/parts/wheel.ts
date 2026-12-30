import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { PICKUPS, WHEEL_TEETH as TEETH } from '../dims';
import type { ShipMoving } from '../moving';
import { nuts } from '../shapes';

const Z = -3.05;
const R = 1.0;
/** The pinion of the turning gear: same tooth size, moved forward out of mesh while the engine runs. */
const PINION_TEETH = 14;
const PINION_R = (R * PINION_TEETH) / TEETH;

/** Turning wheel on the rear flange, the first piece of the propeller shaft, and the turning gear. */
export function wheel(p: Part, moving: ShipMoving): void {
  const spin = (moving.wheel = p.addGroup());
  const holes = { bore: 0.2, holes: 8, holeR: 0.17, holeAt: 0.64, depth: 0.045, bevel: 0.006 };
  p.mesh('forged', [Kit.at(Kit.gear(R, TEETH, 0.1, holes), 0, 0, Z)], spin);
  p.mesh('satin', [Kit.at(Kit.cyl(0.4, 0.08, 'z', 44), 0, 0, Z - 0.1), Kit.at(Kit.cyl(0.19, 0.5, 'z', 36), 0, 0, Z - 0.36)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.12, 0.191, 0.012, 'z', 36, 0), 0, 0, Z - 0.606)], spin);
  const bolts = Kit.circle(12, 0.31).map(([x, y]) => [x, y, Z - 0.138] as const);
  p.mesh('bolt', nuts(0.034, bolts, [0, 0, -1], 0.05), spin);
  // Marks for reading the crank angle
  p.mesh('yellow', Kit.circle(12, 0.9).map(([x, y], i) => Kit.at(Kit.box(0.06, 0.012, 0.004, 0.001), x, y, Z - 0.051, 0, 0, (i * Math.PI) / 6)), spin); // prettier-ignore
  turningGear(p);
  pickupBracket(p);
  p.anchors.push([0, 0, Z], [0, R, Z]);
}

/** Electric motor and gearbox that turn the engine slowly for maintenance. They stand on the engine's foot. */
function turningGear(p: Part): void {
  const [x, y] = [1.13, -0.32];
  p.add('forged', Kit.at(Kit.gear(PINION_R, PINION_TEETH, 0.1, { depth: 0.045 }), x, y, Z + 0.11));
  p.add('steel', Kit.at(Kit.cyl(0.035, 0.3, 'z', 16), x, y, Z));
  p.add('enamel', Kit.at(Kit.box(0.3, 0.34, 0.22, 0.03), x + 0.1, y, Z - 0.16));
  p.add('enamel', Kit.at(Kit.box(0.34, 0.05, 0.4, 0.01), x + 0.12, y - 0.2, Z - 0.1), Kit.at(Kit.box(0.26, 0.44, 0.3, 0.02), x + 0.14, y - 0.44, Z - 0.1)); // prettier-ignore
  p.add('anod', Kit.at(Kit.cyl(0.12, 0.34, 'y', 28), x + 0.12, y + 0.36, Z - 0.16));
  p.add('anod', Kit.circle(16, 0.125).map(([a, b], i) => Kit.at(Kit.box(0.02, 0.28, 0.006, 0.001), x + 0.12 + a, y + 0.36, Z - 0.16 + b, 0, (-i * Math.PI) / 8))); // prettier-ignore
  p.add('black', Kit.at(Kit.cyl(0.11, 0.05, 'y', 28), x + 0.12, y + 0.55, Z - 0.16), Kit.at(Kit.box(0.08, 0.1, 0.1, 0.01), x + 0.27, y + 0.36, Z - 0.16)); // prettier-ignore
}

/** Holds the speed pickups in front of the teeth. It stands on the bedplate. */
function pickupBracket(p: Part): void {
  const plate = Kit.at(Kit.box(0.02, 0.34, 0.32, 0.005), 1.07, 0, -2.95).rotateZ(PICKUPS.angle * RAD);
  p.add('enamel', plate, Kit.at(Kit.box(0.04, 0.3, 0.1, 0.006), 1.07, 0.15, -2.8));
  p.add('enamel', Kit.at(Kit.box(0.2, 0.025, 0.12, 0.005), 1.12, 0.012, -2.79));
  p.add('bolt', nuts(0.018, [[1.18, 0.024, -2.79]])); // prettier-ignore
}
