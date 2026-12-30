import type { Vec2 } from '../../types';

interface Gear {
  teeth: number;
  /** Radius of the pitch circle, where two gears roll on each other. */
  r: number;
}

/** Teeth and pitch radii of a gear pair for a module, the pitch diameter per tooth. */
const pair = (module: number, small: number, large: number): readonly [Gear, Gear] => [
  { teeth: small, r: (small * module) / 2 },
  { teeth: large, r: (large * module) / 2 },
];

const [pinion, wheel] = pair(0.0145, 31, 81);
const [finalPinion, finalWheel] = pair(0.0245, 24, 83);

/** Center of the wheels' axle, seen from the rotor. */
const axle: Vec2 = [1.85, -0.35];

/** Where the counter shaft must sit to touch both the rotor's pinion and the axle's gear. The upper one of two places. */
function idlerCenter(): Vec2 {
  const [a, b] = [pinion.r + wheel.r, finalPinion.r + finalWheel.r];
  const d = Math.hypot(...axle);
  const forward = (a * a - b * b + d * d) / (2 * d);
  const up = Math.sqrt(a * a - forward * forward);
  const [x, y] = [axle[0] / d, axle[1] / d];
  return [x * forward - y * up, y * forward + x * up];
}

/**
 * The numbers everything else follows. The rotor turns on the Z axis. From +Z to -Z come the motor, the gears and
 * the inverter, and the axle to the wheels passes beside the motor on the +X side. 1 unit = 100 mm.
 */
export const dims = {
  slots: 54,
  polePairs: 3,
  /** Half the length of the stator and rotor cores: 134 mm in all. */
  stackZ: 0.67,
  statorR: 1.125,
  boreR: 0.7565,
  slotR: 0.9265,
  rotorR: 0.7495,
  shaftR: 0.35,
  /** Radius of the oil channels in the stator. */
  oilR: 1.07,
  caseR: 1.26,
  gears: { pinion, wheel, finalPinion, finalWheel },
  /** Middle of each gear pair. */
  gearZ: [-1.5, -1.93],
  /** Joint of the motor and the gear housing, the joint of its two halves, and its far end. */
  motorZ: -1.16,
  splitZ: -1.72,
  coverZ: -2.42,
  idler: idlerCenter(),
  axle,
  diffZ: -1.7,
} as const;

/** Turns of the counter shaft and of the wheels for one turn of the rotor. */
export const idlerRatio = pinion.teeth / wheel.teeth;
export const axleRatio = (idlerRatio * finalPinion.teeth) / finalWheel.teeth;
