import type { TwoStrokeCycle } from '../../motion/two-stroke';

/** Order in which the cylinders fire, one every 36°. */
const FIRING_ORDER = [1, 8, 7, 3, 5, 9, 4, 2, 10, 6];
const tdcOffset = FIRING_ORDER.map((_, i) => FIRING_ORDER.indexOf(i + 1) * 36);
/** The upper crankshaft runs this many degrees behind the lower one. */
const LEAD = 12;

/**
 * The numbers everything else follows. 1 unit = 500 mm. Bore 200 mm, two strokes of 250 mm, 10 cylinders.
 * The lower crankshaft lies at the origin, the upper one at "top". Cylinder 1 is at the front, on +Z.
 * The phase is the angle of the lower crankshaft.
 */
export const dims = {
  cylinders: Array.from({ length: 10 }, (_, i) => 3.75 - i * 0.6),
  mains: Array.from({ length: 11 }, (_, i) => 4.05 - i * 0.6),
  lead: LEAD,
  top: 3.19,
  crankR: 0.25,
  rodL: 1,
  boreR: 0.2,
  pinToCrown: 0.32,
  /** z of the shaft that joins the crankshafts, and the radius of its bevel gears. */
  driveZ: -2.45,
  bevelR: 0.3,
  bevelTeeth: 24,
  /** Edges of the ports, as heights on the liner. */
  exhaustPort: [1.07, 1.1465],
  airPort: [2.06, 2.12],
  /** Gears at the front: on each crankshaft, and what they drive. */
  frontZ: 4.3,
  pumpGear: { r: 0.3, teeth: 36, drivenR: 0.15, drivenTeeth: 18 },
  blowerGear: { r: 0.511, teeth: 46, drivenR: 0.2556, drivenTeeth: 23 },
  /** Rotors of the blower: half the distance between them, and their height. */
  rotorX: 0.2,
  rotorY: 2.45,
  rotorZ: [4.56, 5.44],
  camX: 0.76,
  camY: 2.57,
  camBase: 0.055,
  camLift: 0.03,
  chainZ: 4.2,
  /** Degrees before the crowns meet at which the injection peaks. */
  injectionDeg: 8,
} as const;

/** Lower and upper crankshaft, in the terms of crankAt(). */
export const lower = { crankR: dims.crankR, rodL: dims.rodL, tdcOffset };
export const upper = { ...lower, tdcOffset: tdcOffset.map((offset) => offset + LEAD) };

/** The exhaust ports open first and close first, because the lower crankshaft leads. */
export const cycle: TwoStrokeCycle = { tdcOffset, exhaustOpens: 128, scavengeOpens: 146, closed: 238 };
