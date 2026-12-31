/* The two chains of the BMW. */
import { chainLoop } from '../../modeling/chain';
import type { Vec2 } from '../../types';
import { camCenter } from './shapes';

const [intakeX, intakeY] = camCenter(1);
const [exhaustX, exhaustY] = camCenter(-1);
export const CRANK_TEETH = 14;
export const PUMP_TEETH = 16;

/** Double roller chain from the crankshaft to both camshafts: 8 mm from joint to joint. */
export const TIMING = {
  z: 3.13,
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
export const PUMP: Vec2 = [0, -1.04];
/** Single chain from the crankshaft to the oil pump. */
export const PUMP_DRIVE = {
  z: 2.985,
  loop: chainLoop(
    [
      { x: 0, y: 0, teeth: PUMP_TEETH },
      { x: PUMP[0], y: PUMP[1], teeth: PUMP_TEETH },
    ].toReversed(),
    0.08,
  ),
};
