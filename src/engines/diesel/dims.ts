import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/**
 * The numbers everything else follows. Published by the maker: bore 81 mm, stroke 95.5 mm, cylinders 88 mm apart,
 * firing order 1-3-4-2. Estimated: the rods of 144 mm, and the sizes and timing of the valves. Cylinder 1 is at the
 * front (+Z), where the belts are. The intake is on +X and the exhaust on -X.
 */
export const dims = {
  bores: [1.32, 0.44, -0.44, -1.32],
  mains: [1.76, 0.88, 0, -0.88, -1.81],
  crankR: 0.4775,
  rodL: 1.44,
  boreR: 0.405,
  pinToCrown: 0.45,
  /** Joint of block and gasket. */
  deckY: 2.37,
  headY: 2.385,
  tdcOffset: [0, 540, 180, 360],
  /** All 16 valves stand upright: this far from the bore's axis along X and Z. */
  valveX: 0.17,
  valveZ: 0.165,
  valveR: 0.126,
  valveLift: 0.085,
  evoDeg: 138,
  evcDeg: 363,
  ivoDeg: 357,
  ivcDeg: 580,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * A finger with a roller between cam and valve, in the frame of the valve: u points outward from the bore's axis, and
 * v runs up the stem from the head. The finger rocks on the ball of a hydraulic element at "pivot", outside of the
 * valve. "roller" and "tip" count from there: the middle of the roller, and of the round end that presses on the stem.
 */
const pivot: Vec2 = [0.36, 1.05];
const roller: Vec2 = [-0.2, 0.02];
export const FINGER = { pivot, roller, rollerR: 0.09, tip: 0.36, tipR: 0.045 } as const;

const camBase = 0.15;
export const CAM = {
  base: camBase,
  /** Middle of the camshaft in the frame of the valve, straight above the roller. */
  center: [pivot[0] + roller[0], pivot[1] + roller[1] + FINGER.rollerR + camBase] as Vec2,
};
