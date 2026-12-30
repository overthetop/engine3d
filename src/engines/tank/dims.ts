import type { FourStrokeDims } from '../../motion/four-stroke';

/** When each cylinder of the right bank fires, front to rear: 1-5-3-6-2-4. */
const RIGHT = [0, 480, 240, 600, 120, 360];

/**
 * The numbers everything else follows, in units of 200 mm. Bore 165 mm, stroke 175 mm, 90° between the banks.
 * Cylinders 0 to 5 are the right bank (+X) from front to rear, 6 to 11 the left one. Each is built in its own
 * frame: y runs up the bore, and x points away from the V on the right bank and into it on the left.
 */
export const dims = {
  /** Half the angle between the banks. */
  bankDeg: 45,
  /** z of the crank throws, each shared by one cylinder of either bank, and of the main bearings. */
  throws: [2.5, 1.5, 0.5, -0.5, -1.5, -2.5],
  mains: [3, 2, 1, 0, -1, -2, -3],
  /** The banks are staggered, so that two rods fit side by side on a crankpin. */
  stagger: 0.1,
  tdcOffset: [...RIGHT, ...RIGHT.map((degrees) => (degrees + 270) % 720)],
  crankR: 0.4375,
  rodL: 1.62,
  boreR: 0.4125,
  pinToCrown: 0.42,
  deckY: 2.48,
  headY: 2.5,
  headTopY: 3.05,
  valveX: 0.215,
  valveZ: 0.15,
  valveR: 0.135,
  valveLift: 0.07,
  /** Top of the closed valve's bucket, where the cam touches it. */
  bucketY: 3.199,
  camY: 3.304,
  camBase: 0.105,
  evoDeg: 130,
  evcDeg: 372,
  ivoDeg: 350,
  ivcDeg: 590,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * Gears between crankshaft and camshafts: radius of the pitch circle, teeth, and distance up the bank.
 * Module 0.02 throughout. The large wheel and the small one behind it share a shaft and halve the speed.
 */
export const GEARS = {
  crank: { r: 0.36, teeth: 36, up: 0 },
  large: { r: 0.72, teeth: 72, up: 1.08 },
  small: { r: 0.19, teeth: 19, up: 1.08 },
  lower: { r: 0.47, teeth: 47, up: 1.74 },
  upper: { r: 0.47, teeth: 47, up: 2.68 },
  cam: { r: 0.19, teeth: 19, up: 3.304 },
  /** z of the crank gear with the large wheels, and of the others. */
  z: [3.42, 3.6],
} as const;
