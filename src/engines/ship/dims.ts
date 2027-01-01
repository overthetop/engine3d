import { chainLoop } from '../../modeling/chain';
import type { TwoStrokeCycle } from '../../motion/two-stroke';

/** Real size of one unit: the engine is about 9 m tall, so it is modeled smaller. */
export const MM_PER_UNIT = 1250;

/**
 * The numbers everything else follows: MAN B&W 6S50MC-C8, bore 500 mm, stroke 2,000 mm, firing order 1-5-3-4-2-6.
 * Heights and distances are read from the cross section and the outline in the maker's project guide.
 */
export const dims = {
  /** z of cylinders 1 to 6, front to rear, and of the main bearings between them. */
  bores: [1.7, 1.02, 0.34, -0.34, -1.02, -1.7],
  mains: [2.04, 1.36, 0.68, 0, -0.68, -1.36, -2.04],
  crankR: 0.8,
  rodL: 1.64,
  boreR: 0.2,
  /** Underside of the closed exhaust valve, and the joint between liner and cover below it. */
  headY: 4.945,
  jointY: 4.727,
  /** From the crosshead pin to the piston crown. */
  pinToCrown: 2.4,
  portsY: 3.231,
  portsH: 0.122,
  tdcOffset: [0, 240, 120, 180, 60, 300],
  exhaustOpens: 115,
  scavengeOpens: 140,
  closed: 250,
  valveRamp: 40,
  valveLift: 0.064,
  camX: -0.654,
  camY: 3.597,
  camBase: 0.124,
  rollerR: 0.057,
  exhaustCam: { z: -0.16, lift: 0.055 },
  fuelCam: { z: 0.14, lift: 0.045 },
} satisfies TwoStrokeCycle & Record<string, unknown>;

/** Levels at which the housings part: bedplate, frame box, cylinder frame. */
export const LEVEL = { seating: -0.87, split: 0.46, frame: 2.775, cylinders: 3.851 };
/** Front and rear end of bedplate and frame box. */
export const ENDS = { front: 2.19, rear: -2.72 };
/** Half the width of the frame box at the split, and how much narrower it gets per unit of height. */
export const FRAME = { half: 1.12, taper: 0.2225 };

/** Centers of the large vessels on the exhaust side: x, y and radius. */
export const RECEIVER = { x: 0.988, y: 3.12, r: 0.436 };
export const EXHAUST = { x: 0.988, y: 5.192, r: 0.526 };
export const TURBO = { x: 2.25, y: 4.43 };
/** Pipes along the cylinders on the exhaust side. */
export const MAINS = {
  air: { x: 0.555, y: 4.53, r: 0.088 },
  waterIn: { x: 0.576, y: 4.16, r: 0.05 },
  waterOut: { x: 0.66, y: 5.74, r: 0.05 },
};
/** Shaft that sets the delivery of all fuel pumps. */
export const REGULATOR = { x: -1.12, y: 4.24 };

/** Turning wheel: its teeth, and the two pickups that count them, 3¼ teeth apart so that they also tell the direction. */
export const WHEEL = { teeth: 120, r: 1.19, z: -2.91 };
export const PICKUPS = { r: 1.212, angle: 26, apart: 0.1033, z: WHEEL.z };

/** Chain around the crankshaft wheel, the camshaft wheel of the same size, and the wheel of the tightener. */
export const CHAIN_Z = -2.34;
export const TIGHTENER = { x: -0.47, y: 1.5, teeth: 18 };
export const loop = chainLoop(
  [{ x: 0, y: 0, teeth: 28 }, { x: dims.camX, y: dims.camY, teeth: 28 }, TIGHTENER],
  0.0914,
);
