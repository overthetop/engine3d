import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

const ROCKER = { pivotZ: 0.55, tipZ: 0.89 };
/** .640 inch. */
const VALVE_LIFT = 0.16256;

/**
 * The numbers everything else follows, in units of 100 mm: bore 4⅛ inch, stroke 4⅝ inch, 45° between the cylinders,
 * and the valve timing of the 640 camshaft. Each cylinder is built in its own frame: y runs up the bore, and x points
 * away from the V. Cylinder 0 is the front one, on the +X side. The cam side is +Z, the drive side -Z.
 */
export const dims = {
  /** Half the angle between the cylinders. */
  bankDeg: 22.5,
  tdcOffset: [22.5, 337.5],
  crankR: 0.587375,
  rodL: 1.89,
  boreR: 0.523875,
  deckY: 2.835,
  headY: 2.845,
  pinToCrown: 0.352,
  /** Distance of each valve from the middle of the bore: the intake valve towards the V, the exhaust valve away from it. */
  intakeX: 0.24,
  exhaustX: 0.28,
  seatY: 2.965,
  valveLift: VALVE_LIFT,
  ...ROCKER,
  /** Height of the rocker shafts, and of the cups in which the pushrods end. */
  rockerY: 3.91,
  tipY: 3.84,
  camY: 0.49,
  camBase: 0.15,
  camLift: (VALVE_LIFT * (ROCKER.tipZ - ROCKER.pivotZ)) / ROCKER.pivotZ,
  /** Lean of the tappets to either side. Both of a cylinder stand parallel in their guide. */
  tappetDeg: 18,
  tappetLength: 0.66,
  /** z of each cylinder's intake and exhaust lobe. */
  lobeZ: [
    [0.99, 1.23],
    [0.87, 1.11],
  ],
  evoDeg: 115,
  evcDeg: 380,
  ivoDeg: 335,
  ivcDeg: 600,
  /** Radius of the flywheels. */
  flywheelR: 1.0478,
} satisfies FourStrokeDims & Record<string, unknown>;

/** Centers of the clutch and gearbox main shaft, and of the countershaft. */
export const CLUTCH: Vec2 = [-2.85, 0.12];
export const COUNTER: Vec2 = [-2.85, -0.48];

/** Planes along the crankshaft, from the gear cover to the primary cover. */
export const PLANES = {
  coverTip: 2.4,
  /** Joint between the right crankcase half and the gear cover. */
  joint: 1.45,
  gears: 1.365,
  pumpDrive: 1.05,
  rightWall: 0.7,
  /** Inside of the flywheel chamber, on both sides. */
  chamber: 0.56,
  leftWall: -0.74,
  /** Face of the left half, where the inner primary cover seats. */
  driveFace: -0.9,
  chain: -1.24,
  primaryJoint: -1.32,
  primaryCover: -1.98,
};
