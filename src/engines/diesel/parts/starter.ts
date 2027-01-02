import type { Part } from '../../../modeling/part';
import { starterMotor } from '../../../modeling/starter-motor';
import { RING_GEAR } from './flywheel';

/** Middle of its shaft. */
export const STARTER = { x: 1.29, y: -0.28 };

/** Starter motor low on the intake side. */
export const starter = (p: Part): void => starterMotor(p, [STARTER.x, STARTER.y], RING_GEAR, ['12 V', '2.0 kW']);
