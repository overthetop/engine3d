import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/** One row of valves: middle of a valve's head from the bore's axis, and its radius. */
interface ValveRow {
  x: number;
  z: number;
  r: number;
}

/**
 * The numbers everything else follows. Bore 82.5 mm, stroke 92.8 mm, cylinders 88 mm apart, rods 144 mm long,
 * firing order 1-3-4-2. Cylinder 1 is at the front (+Z), the intake on +X and the exhaust on -X.
 */
export const dims = {
  bores: [1.32, 0.44, -0.44, -1.32],
  mains: [1.76, 0.88, 0, -0.88, -1.76],
  crankR: 0.464,
  rodL: 1.44,
  boreR: 0.4125,
  pinToCrown: 0.296,
  /** Joint of block and gasket. */
  deckY: 2.2,
  headY: 2.21,
  tdcOffset: [0, 540, 180, 360],
  /** Lean of the valves from the bore. The roof of the chamber has the same slope. */
  tiltDeg: 22,
  intake: { x: 0.16, z: 0.177, r: 0.17 } satisfies ValveRow,
  exhaust: { x: 0.16, z: 0.15, r: 0.14 } satisfies ValveRow,
  valveLift: 0.1,
  evoDeg: 130,
  evcDeg: 372,
  ivoDeg: 348,
  ivcDeg: 588,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * A finger with a roller between cam and valve, in the frame of the valve: u points outward from the bore's axis, and
 * v runs up the stem from the head. The finger rocks on the ball of a hydraulic element at "pivot". "roller" and
 * "tip" count from there: the middle of the roller, and of the round end that presses on the stem.
 */
const pivot: Vec2 = [-0.36, 1.05];
const roller: Vec2 = [0.2, 0.02];
export const FINGER = { pivot, roller, rollerR: 0.09, tip: 0.36, tipR: 0.045 } as const;

const camBase = 0.15;
export const CAM = {
  base: camBase,
  /** Middle of the camshaft in the frame of the valve, straight above the roller. */
  center: [pivot[0] + roller[0], pivot[1] + roller[1] + FINGER.rollerR + camBase] as Vec2,
};
