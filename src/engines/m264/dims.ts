import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/** One row of valves: middle of a valve's head from the bore's axis, and its radius. */
interface ValveRow {
  x: number;
  z: number;
  r: number;
}

/**
 * The numbers everything else follows. Bore 83 mm, stroke 92 mm, cylinders 90 mm apart, rods 138.6 mm long, firing
 * order 1-3-4-2. Cylinder 1 is at the front (+Z), the intake on +X and the exhaust on -X.
 */
export const dims = {
  bores: [1.35, 0.45, -0.45, -1.35],
  mains: [1.8, 0.9, 0, -0.9, -1.8],
  crankR: 0.46,
  rodL: 1.386,
  boreR: 0.415,
  pinToCrown: 0.298,
  /** Joint of block and gasket. */
  deckY: 2.15,
  headY: 2.16,
  tdcOffset: [0, 540, 180, 360],
  /** Lean of the valves from the bore. The roof of the chamber has the same slope. */
  tiltDeg: 13,
  intake: { x: 0.175, z: 0.185, r: 0.155 } satisfies ValveRow,
  exhaust: { x: 0.175, z: 0.19, r: 0.122 } satisfies ValveRow,
  valveLift: 0.1,
  evoDeg: 130,
  evcDeg: 372,
  ivoDeg: 348,
  ivcDeg: 588,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * A finger with a roller between cam and valve, in the frame of the valve: u points outward from the bore's axis, and
 * v runs up the stem from the head. The finger rocks on the ball of a hydraulic element at "pivot", outside of the
 * valve. "roller" and "tip" count from there, back toward the stem: the middle of the roller, and of the round end that
 * presses on the stem.
 */
const pivot: Vec2 = [0.34, 1.1];
const roller: Vec2 = [-0.19, 0.02];
export const FINGER = { pivot, roller, rollerR: 0.085, tip: 0.34, tipR: 0.045 } as const;

const camBase = 0.15;
export const CAM = {
  base: camBase,
  /** Middle of the camshaft in the frame of the valve, straight above the roller. */
  center: [pivot[0] + roller[0], pivot[1] + roller[1] + FINGER.rollerR + camBase] as Vec2,
};

/** Spark plug and coil lean toward the exhaust side, past the camshaft. Tip of the plug, and the way up along its axis. */
const lean = (33 * Math.PI) / 180;
export const PLUG = { tip: [-0.13, 2.2] as Vec2, up: [-Math.sin(lean), Math.cos(lean)] as Vec2 };
