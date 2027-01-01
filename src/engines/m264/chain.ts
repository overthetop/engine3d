/* The two toothed chains at the front, and the gears that drive the balance shafts below the crankshaft. */
import { chainLoop } from '../../modeling/chain';
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

const [intakeX, intakeY] = camCenter(1);
const [exhaustX, exhaustY] = camCenter(-1);

export const CRANK_TEETH = 20;
/** Chain from the crankshaft to both camshafts: 8 mm from joint to joint. */
export const TIMING = {
  z: 2.22,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: CRANK_TEETH },
      { x: intakeX, y: intakeY, teeth: CRANK_TEETH * 2 },
      { x: exhaustX, y: exhaustY, teeth: CRANK_TEETH * 2 },
    ],
    0.08,
  ),
};

/** Middle of the oil pump's shaft. */
export const PUMP: Vec2 = [0.14, -1.03];
export const PUMP_TEETH = { crank: 24, pump: 26 };
/** Chain from the crankshaft to the oil pump. */
export const PUMP_DRIVE = {
  z: 2.09,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: PUMP_TEETH.crank },
      { x: PUMP[0], y: PUMP[1], teeth: PUMP_TEETH.pump },
    ].toReversed(),
    0.0635,
  ),
};

/** The two balance shafts lie side by side under the crankshaft. The one on -X is driven by a gear on a crank web. */
export const BALANCER = { driven: [-0.35, -0.99] as Vec2, geared: [0.35, -0.99] as Vec2, r: 0.2 };
/** Gear around a crank web, the one on each shaft, z of the two contacts, and how much their teeth slant. */
const AWAY = Math.hypot(...BALANCER.driven);
export const GEARS = {
  crank: { teeth: 48, r: (AWAY * 2) / 3 },
  shaft: { teeth: 24, r: AWAY / 3 },
  crankZ: 0.675,
  pairZ: 0.985,
  width: 0.06,
  helix: 12,
};

/** Turn of a gear whose teeth fall into the gaps of the one that drives it. "contact" points from that one to it. */
function meshing(driver: { teeth: number; turn?: number }, teeth: number, contact: number): number {
  const tooth = ((contact - (driver.turn ?? 0)) * driver.teeth) / (Math.PI * 2);
  return contact + Math.PI - ((0.5 - tooth) * Math.PI * 2) / teeth;
}
/** Turns of the gear against the crank web, and of the one on the second shaft. */
export const GEAR_TURN = {
  driven: meshing(GEARS.crank, GEARS.shaft.teeth, Math.atan2(BALANCER.driven[1], BALANCER.driven[0])),
  geared: meshing(GEARS.shaft, GEARS.shaft.teeth, 0),
};
