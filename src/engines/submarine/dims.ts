import type { TwoStrokeCycle } from '../../motion/two-stroke';

/** Order in which the cylinders fire, one every 36°. */
const FIRING_ORDER = [1, 8, 7, 3, 5, 9, 4, 2, 10, 6];
const tdcOffset = FIRING_ORDER.map((_, i) => FIRING_ORDER.indexOf(i + 1) * 36);
/** The upper crankshaft runs this many degrees behind the lower one. */
const LEAD = 12;
/** Distance between two cylinders: 12 in. */
const PITCH = 0.6096;
const FIRST = 3.75;

/**
 * The numbers everything else follows. 1 unit = 500 mm. Bore 8 1/8 in, two strokes of 10 in, 10 cylinders.
 * The lower crankshaft lies at the origin, the upper one at "top". Cylinder 1 is at the control end, on +Z.
 * The phase is the angle of the lower crankshaft.
 */
export const dims = {
  cylinders: Array.from({ length: 10 }, (_, i) => FIRST - i * PITCH),
  /** Main bearings between and beside the cylinders, and the one behind the vertical drive. */
  mains: Array.from({ length: 11 }, (_, i) => FIRST + PITCH / 2 - i * PITCH),
  rearMain: -2.82,
  lead: LEAD,
  top: 3.88,
  crankR: 0.254,
  /** The lower rods are 4 in longer than the upper ones. */
  rodL: 1.4232,
  upperRodL: 1.22,
  boreR: 0.2064,
  pinToCrown: 0.335,
  /** End of the skirt, below the pin. */
  skirt: 0.25,
  mainR: 0.2,
  pinR: 0.172,
  /** Edges of the ports, as heights on the liner. */
  exhaustPort: [1.5042, 1.5877],
  airPort: [2.5152, 2.579],
  injectorY: 2.04,
  /** Vertical drive: the bevel gear on each crankshaft, and the pinions of the shaft between them. */
  driveZ: -2.48,
  ringGear: { r: 0.66, teeth: 50 },
  pinion: { r: 0.264, teeth: 20 },
  /** Gears at the control end: on the lower crankshaft, and what they drive. */
  accessoryZ: 4.72,
  driveGear: { r: 0.37, teeth: 60 },
  pumpGear: { r: 0.185, teeth: 30 },
  idlerGear: { r: 0.1233, teeth: 20 },
  /** Gears between the upper crankshaft and the blower. */
  blowerGear: { z: -3.106, r: 0.533, teeth: 60, drivenR: 0.32, drivenTeeth: 36 },
  /** Rotors of the blower: the lower one is driven, and a pair of gears turns the upper one. */
  rotorY: [3.027, 3.73],
  rotorZ: [-4.87, -3.61],
  timingZ: -3.43,
  camX: 0.56,
  camY: 3.3,
  camBase: 0.06,
  camLift: 0.035,
  chainZ: 4.31,
  /** Degrees before the crowns meet at which the injection peaks. */
  injectionDeg: 8,
} as const;

/** Where the gears at the control end have their shafts. */
export const shafts = {
  fresh: [0.4546, -0.3183],
  sea: [-0.4546, -0.3183],
  oil: [0, 0.555],
  idler: [-0.424, 0.2462],
  fuel: [-0.4509, 0.5533],
} as const;

/** Lower and upper crankshaft, in the terms of crankAt(). */
export const lower = { crankR: dims.crankR, rodL: dims.rodL, tdcOffset };
export const upper = {
  crankR: dims.crankR,
  rodL: dims.upperRodL,
  tdcOffset: tdcOffset.map((offset) => offset + LEAD),
};

/** The exhaust ports open first and close first, because the lower crankshaft leads. */
export const cycle: TwoStrokeCycle = { tdcOffset, exhaustOpens: 128, scavengeOpens: 146, closed: 238 };
