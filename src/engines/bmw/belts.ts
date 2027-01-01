/* The two ribbed belts at the front. Their lengths are those of the parts catalog: 1,460 and 829 mm. */
import { type BeltWheel, serpentine } from '../../modeling/serpentine';

/** Planes of the belt for the air conditioning, and of the main belt in front of it. */
export const REAR = 3.46;
export const FRONT = 3.64;
export const CRANK_R = 0.8;

const at = (x: number, y: number, r: number, back = false): BeltWheel => ({ x, y, r, back });

const CRANK = at(0, 0, CRANK_R);
export const STEERING = at(1.7, 0.1, 0.65);
/** Smooth roller that leads the back of the belt around, away from the crankshaft. */
export const DEFLECTION = at(0.72, 1.02, 0.3, true);
export const ALTERNATOR = at(2.01, 1.82, 0.28);
export const WATER = at(0, 1.85, 0.68);
export const TENSIONER = at(-0.62, 0.97, 0.3, true);
export const COMPRESSOR = at(-1.8, -0.63, 0.58);

export const MAIN_BELT = serpentine([CRANK, STEERING, DEFLECTION, ALTERNATOR, WATER, TENSIONER], FRONT, 0.2);
export const AC_BELT = serpentine([CRANK, COMPRESSOR].toReversed(), REAR, 0.16);
