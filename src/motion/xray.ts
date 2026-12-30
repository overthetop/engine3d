import type { Part } from '../modeling/part';
import type { MotionState } from './types';

/** Whether an effect inside the engine can be seen: it runs, it is closed, and the housing around it is glass. */
export const shinesThrough = (housing: Part | undefined, { explode, running }: MotionState): boolean =>
  running && explode < 0.02 && housing !== undefined && housing.ghost > 0.4;
