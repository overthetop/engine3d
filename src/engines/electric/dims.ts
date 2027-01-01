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

/** Z1 to Z4 of the gearbox with the code UMF, as Volkswagen publishes them. */
const [pinion, wheel] = pair(0.02, 23, 68);
const [finalPinion, finalWheel] = pair(0.0275, 18, 79);

/** Center of the wheels' axle, seen from the rotor. */
const axle: Vec2 = [1.7, -0.75];

/** Where a shaft must sit to touch both the rotor's pinion and the axle's gear. The lower one of two places. */
function idlerCenter(): Vec2 {
  const [a, b] = [pinion.r + wheel.r, finalPinion.r + finalWheel.r];
  const d = Math.hypot(...axle);
  const forward = (a * a - b * b + d * d) / (2 * d);
  const up = Math.sqrt(a * a - forward * forward);
  const [x, y] = [axle[0] / d, axle[1] / d];
  return [x * forward + y * up, y * forward - x * up];
}

/**
 * The numbers everything else follows. The rotor turns on the Z axis, the gears are on the -Z side,
 * and the axle to the wheels runs past the motor on the +X side. 1 unit = 100 mm.
 */
export const dims = {
  slots: 48,
  polePairs: 4,
  /** Half the length of the stator and rotor cores. */
  stackZ: 0.7,
  statorR: 1.1,
  boreR: 0.75,
  slotR: 0.99,
  rotorR: 0.742,
  shaftR: 0.25,
  housingR: 1.36,
  /** Both ends of the stator housing. The bearing shield and the intermediate housing close it. */
  barrelZ: [-0.8, 0.92],
  gears: { pinion, wheel, finalPinion, finalWheel },
  /** Middle of each gear pair. */
  gearZ: [-1.56, -2.16],
  /** The wall between motor and gears, the joint of the gear housing, and its far end. */
  wallZ: -1.26,
  splitZ: -1.9,
  caseZ: -2.52,
  idler: idlerCenter(),
  axle,
  diffZ: -1.72,
  /** Floor and rim of the inverter's tray. */
  trayY: [1.475, 2.3],
} as const;

/** Turns of the counter shaft and of the wheels for one turn of the rotor. */
export const idlerRatio = pinion.teeth / wheel.teeth;
export const axleRatio = (idlerRatio * finalPinion.teeth) / finalWheel.teeth;
