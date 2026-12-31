/* The three chains at the front, and the balance shafts that one of them drives. */
import { chainLoop } from '../../modeling/chain';
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

const [intakeX, intakeY] = camCenter(1);
const [exhaustX, exhaustY] = camCenter(-1);

export const CRANK_TEETH = 18;
/** Chain from the crankshaft to both camshafts: 8 mm from joint to joint. */
export const TIMING = {
  z: 2.16,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: CRANK_TEETH },
      { x: intakeX, y: intakeY, teeth: CRANK_TEETH * 2 },
      { x: exhaustX, y: exhaustY, teeth: CRANK_TEETH * 2 },
    ],
    0.08,
  ),
};

/** The balance shaft on the exhaust side turns with the crankshaft, the one on the intake side against it. */
export const BALANCER = { exhaust: [-0.84, 1.06] as Vec2, intake: [0.84, 0.74] as Vec2, r: 0.16 };
/** Two equal gears between the chain and the intake shaft turn its direction around. */
export const GEAR = { teeth: 24, r: 0.2, z: 1.965 };
const LEAN = -1.396;
const IDLER: Vec2 = [BALANCER.intake[0] + Math.cos(LEAN) * GEAR.r * 2, BALANCER.intake[1] + Math.sin(LEAN) * GEAR.r * 2]; // prettier-ignore
const STEP = (Math.PI * 2) / GEAR.teeth;
/** Turn of the driven gear: it has a gap where the idler has a tooth, seen from the point where they touch. */
export const GEAR_TURN = LEAN + ((((LEAN + Math.PI) / STEP) % 1) - 0.5) * STEP;

export const BALANCER_TEETH = 40;
/** Chain to the balance shafts, which turn twice as fast as the crankshaft: 6.35 mm from joint to joint. */
export const BALANCE = {
  z: 2.05,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: BALANCER_TEETH },
      { x: IDLER[0], y: IDLER[1], teeth: BALANCER_TEETH / 2 },
      { x: BALANCER.exhaust[0], y: BALANCER.exhaust[1], teeth: BALANCER_TEETH / 2 },
    ],
    0.0635,
  ),
};

/** Middle of the oil pump's shaft. */
export const PUMP: Vec2 = [0.24, -0.98];
export const PUMP_TEETH = { crank: 23, pump: 24 };
/** Chain from the crankshaft to the oil pump, which runs at 0.96 times its speed. */
export const PUMP_DRIVE = {
  z: 2.27,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: PUMP_TEETH.crank },
      { x: PUMP[0], y: PUMP[1], teeth: PUMP_TEETH.pump },
    ].toReversed(),
    0.0635,
  ),
};
