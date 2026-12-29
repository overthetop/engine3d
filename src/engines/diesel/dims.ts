import type { FourStrokeDims } from '../../motion/four-stroke';

/** The numbers everything else follows. Bore 81 mm, stroke 95.5 mm, firing order 1-3-4-2. */
export const dims = {
  /** z of cylinders 1 to 4, front to rear, and of the main bearings. */
  bores: [1.5, 0.5, -0.5, -1.5],
  mains: [2, 1, 0, -1, -2],
  crankR: 0.4775,
  rodL: 1.5,
  boreR: 0.405,
  headY: 2.47,
  pinToCrown: 0.455,
  tdcOffset: [0, 540, 180, 360],
  valveX: 0.18,
  valveZ: 0.17,
  camX: 0.32,
  camY: 3.455,
  camBase: 0.095,
  camLift: 0.065,
  valveLift: 0.13,
  pivotX: 0.46,
  evoDeg: 140,
  evcDeg: 360,
  ivoDeg: 360,
  ivcDeg: 580,
} satisfies FourStrokeDims & Record<string, unknown>;
