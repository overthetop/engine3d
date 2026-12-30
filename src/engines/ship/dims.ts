import type { TwoStrokeCycle } from '../../motion/two-stroke';

/** Real size of one unit: the engine is almost 10 m tall, so it is modeled smaller. */
export const MM_PER_UNIT = 1250;

/** Half the bedplate's width at the split, and how much narrower the frame gets per unit of height. */
export const FRAME = { half: 1.3, taper: 0.162, top: 2.84 };

/** The numbers everything else follows. Bore 500 mm, stroke 2,000 mm, firing order 1-5-3-4-2-6. */
export const dims = {
  /** z of cylinders 1 to 6, front to rear, and of the main bearings between them. */
  bores: [1.7, 1.02, 0.34, -0.34, -1.02, -1.7],
  mains: [2.04, 1.36, 0.68, 0, -0.68, -1.36, -2.04],
  crankR: 0.8,
  rodL: 1.64,
  boreR: 0.2,
  headY: 5.15,
  /** From the crosshead pin to the piston crown. */
  pinToCrown: 2.62,
  portsY: 3.46,
  portsH: 0.105,
  tdcOffset: [0, 240, 120, 180, 60, 300],
  exhaustOpens: 115,
  scavengeOpens: 140,
  closed: 250,
  valveRamp: 40,
  valveLift: 0.064,
  camX: -0.98,
  camY: 3.42,
  camBase: 0.15,
  rollerR: 0.055,
  exhaustCam: { z: -0.16, lift: 0.045 },
  fuelCam: { z: 0.14, lift: 0.04 },
} satisfies TwoStrokeCycle & Record<string, unknown>;

/** Teeth of the turning wheel, and the two pickups that count them, 3¼ teeth apart so that they also tell the direction. */
export const WHEEL_TEETH = 120;
export const PICKUPS = { r: 1.02, angle: 22, apart: 0.0869, z: -3.05 };

/** Roller chain between two wheels of the same size, so that the camshaft turns as fast as the crankshaft. */
const TEETH = 28;
const STRAND = 39; // links in each straight run; a whole number, so that both wheels mesh alike
const PITCH = Math.hypot(dims.camX, dims.camY) / STRAND;
export const chainDims = {
  z: -2.34,
  teeth: TEETH,
  strand: STRAND,
  links: 2 * STRAND + TEETH,
  pitch: PITCH,
  r: PITCH / (2 * Math.sin(Math.PI / TEETH)),
};
