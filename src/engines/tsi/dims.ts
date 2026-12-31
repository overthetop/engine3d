import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/** One row of valves: middle of a valve's head from the bore's axis, its radius, and the lean of its stem. */
interface ValveRow {
  x: number;
  z: number;
  r: number;
  tiltDeg: number;
}

/**
 * The numbers everything else follows. Volkswagen has published the bore of 74.5 mm, the stroke of 85.9 mm, the
 * angles of the valves and the firing order. The bores 82 mm apart come from the engine family. Everything else is
 * estimated. Cylinder 1 is at the belt (+Z), the intake on +X and the exhaust on -X.
 */
export const dims = {
  bores: [1.23, 0.41, -0.41, -1.23],
  mains: [1.64, 0.82, 0, -0.82, -1.64],
  crankR: 0.4295,
  rodL: 1.4,
  boreR: 0.3725,
  pinToCrown: 0.27,
  /** Joint of block and gasket. */
  deckY: 2.105,
  headY: 2.115,
  tdcOffset: [0, 540, 180, 360],
  intake: { x: 0.15, z: 0.16, r: 0.142, tiltDeg: 13 } satisfies ValveRow,
  exhaust: { x: 0.17, z: 0.14, r: 0.122, tiltDeg: 18.54 } satisfies ValveRow,
  valveLift: 0.065,
  evoDeg: 150,
  evcDeg: 368,
  ivoDeg: 345,
  /** Early, before the piston reaches the bottom: the Miller cycle. */
  ivcDeg: 485,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * A finger with a roller between cam and valve, in the frame of the valve: u points outward from the bore's axis, and
 * v runs up the stem from the head. The finger rocks on the ball of a hydraulic element at "pivot", outside of the
 * valve. "roller" and "tip" count from there: the middle of the roller, and of the round end that presses on the stem.
 */
const pivot: Vec2 = [0.36, 1.05];
const roller: Vec2 = [-0.2, 0.02];
export const FINGER = { pivot, roller, rollerR: 0.07, tip: 0.36, tipR: 0.045 } as const;

const camBase = 0.15;
export const CAM = {
  base: camBase,
  /** Middle of the camshaft in the frame of the valve, straight above the roller. */
  center: [pivot[0] + roller[0], pivot[1] + roller[1] + FINGER.rollerR + camBase] as Vec2,
};
