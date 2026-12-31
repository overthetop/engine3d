import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/**
 * The numbers everything else follows. Bore 84 mm, stroke 90 mm, cylinders 91 mm apart, rods 136 mm long, firing
 * order 1-3-4-2. Cylinder 1 is at the front (+Z), the intake on +X and the exhaust on -X.
 */
export const dims = {
  bores: [1.365, 0.455, -0.455, -1.365],
  mains: [1.82, 0.91, 0, -0.91, -1.82],
  crankR: 0.45,
  rodL: 1.36,
  boreR: 0.42,
  pinToCrown: 0.45,
  /** Joint of block and gasket. */
  deckY: 2.265,
  headY: 2.28,
  tdcOffset: [0, 540, 180, 360],
  /** All 16 valves stand upright and are alike: this far from the bore's axis along X and Z, with heads of 25.9 mm. */
  valveX: 0.17,
  valveZ: 0.17,
  valveR: 0.1295,
  valveLift: 0.085,
  evoDeg: 138,
  evcDeg: 366,
  ivoDeg: 354,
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
