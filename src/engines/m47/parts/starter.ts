import type { Part } from '../../../modeling/part';
import { starterMotor } from '../../../modeling/starter-motor';
import { RING_GEAR } from './flywheel';

/** Middle of its shaft. */
const STARTER = { x: 1.27, y: 0.36 };

/** Starter motor on the intake side, below the engine computer. */
export const starter = (p: Part): void => starterMotor(p, [STARTER.x, STARTER.y], RING_GEAR, ['12 V', '2.0 kW']);
