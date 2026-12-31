/* The timing belt, the belt of the coolant pump, and the chain of the oil pump. */
import { chainLoop } from '../../modeling/chain';
import { beltLoop } from '../../modeling/toothed-belt';
import type { Vec2 } from '../../types';
import { camCenter, PUMP, PUMP_BELT_Z } from './shapes';

const [intakeX, intakeY] = camCenter(1);
const [exhaustX, exhaustY] = camCenter(-1);

export const TEETH = { crank: 22, cam: 44 } as const;
/** Smooth rollers that press on the back of the belt: one sets its tension, the other guides it. */
export const TENSIONER = { x: -0.63, y: 1.98, r: 0.27 } as const;
export const IDLER = { x: 0.52, y: 1.34, r: 0.17 } as const;
export const TIMING = {
  z: 2.07,
  width: 0.2,
  loop: beltLoop(
    [
      { x: 0, y: 0, teeth: TEETH.crank },
      { x: IDLER.x, y: IDLER.y, roller: IDLER.r },
      { x: intakeX, y: intakeY, teeth: TEETH.cam },
      { x: exhaustX, y: exhaustY, teeth: TEETH.cam },
      { x: TENSIONER.x, y: TENSIONER.y, roller: TENSIONER.r },
    ],
    0.08,
  ),
};
/** Places in the list of wheels above. */
export const WHEEL = { crank: 0, intake: 2, exhaust: 3 } as const;

export const PUMP_TEETH = { cam: 34, pump: 22 } as const;
export const PUMP_BELT = {
  z: PUMP_BELT_Z,
  width: 0.12,
  loop: beltLoop(
    [
      { x: PUMP[0], y: PUMP[1], teeth: PUMP_TEETH.pump },
      { x: exhaustX, y: exhaustY, teeth: PUMP_TEETH.cam },
    ],
    0.05,
  ),
};

/** Middle of the oil pump's shaft. */
export const OIL_PUMP: Vec2 = [0.16, -0.82];
export const OIL_TEETH = { crank: 25, pump: 25 } as const;
export const OIL_DRIVE = {
  z: 1.85,
  loop: chainLoop(
    [
      { x: OIL_PUMP[0], y: OIL_PUMP[1], teeth: OIL_TEETH.pump },
      { x: 0, y: 0, teeth: OIL_TEETH.crank },
    ],
    0.0635,
  ),
};
