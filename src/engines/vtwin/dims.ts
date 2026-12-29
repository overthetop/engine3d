import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/**
 * The numbers everything else follows. Bore 96 mm, stroke 88 mm, 52° between the cylinders.
 * Each cylinder is built in its own frame: y runs up the bore, and x points away from the V.
 * Cylinder 0 is the front one, on the +X side.
 */
export const dims = {
  /** Half the angle between the cylinders. */
  bankDeg: 26,
  tdcOffset: [26, 334],
  crankR: 0.44,
  rodL: 1.75,
  boreR: 0.48,
  deckY: 2.6,
  headY: 2.62,
  pinToCrown: 0.4,
  valveX: 0.235,
  seatY: 2.74,
  valveLift: 0.11,
  pivotZ: 0.4,
  tipZ: 0.68,
  tipY: 3.42,
  camY: 0.62,
  camBase: 0.13,
  camLift: 0.077,
  /** z of each cylinder's intake and exhaust lobe. */
  lobeZ: [
    [1.05, 1.31],
    [1.18, 0.92],
  ],
  evoDeg: 130,
  evcDeg: 375,
  ivoDeg: 345,
  ivcDeg: 590,
  /** Centers of the clutch and gearbox main shaft, and of the countershaft. */
  clutch: [-1.85, 0.1] as Vec2,
  counter: [-1.85, -0.5] as Vec2,
} satisfies FourStrokeDims & Record<string, unknown>;
