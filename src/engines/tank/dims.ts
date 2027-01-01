import type { FourStrokeDims } from '../../motion/four-stroke';

/** When each cylinder of the right bank fires, front to rear, from the order 1R 2L 5R 4L 3R 1L 6R 5L 2R 3L 4R 6L. */
const RIGHT = [0, 480, 240, 600, 120, 360];

/** An inch in the units of this model, which are 200 mm long. */
export const INCH = 0.127;

/**
 * The numbers everything else follows. Bore, stroke, rods, journals, valves and timing are those of the manual
 * (TM 9-2815-220-24, work packages 0003, 0135, 0139, 0142, 0143 and 0145). The distance of the cylinders, the heights
 * and the angle of the valves are estimates from its drawings.
 * Cylinders 0 to 5 are 1R to 6R (+X) from front to rear, 6 to 11 are 1L to 6L. Each is built in its own frame: y runs
 * up the bore, and x points away from the V.
 */
export const dims = {
  /** Half the angle between the banks. */
  bankDeg: 45,
  /** z of the crank throws, each shared by one cylinder of either bank, and of the main bearings. */
  throws: [2.375, 1.425, 0.475, -0.475, -1.425, -2.375],
  mains: [2.85, 1.9, 0.95, 0, -0.95, -1.9, -2.85],
  /** The rods of the right bank are at the damper end of each crankpin. */
  stagger: 0.1,
  tdcOffset: [...RIGHT, ...RIGHT.map((degrees) => (degrees + 270) % 720)],
  crankR: 2.875 * INCH,
  boreR: 2.875 * INCH,
  rodL: 11 * INCH,
  crankpinR: 1.875 * INCH,
  journalR: 2.125 * INCH,
  pinR: 1.0634 * INCH,
  /** Top of the domed piston and the edge of its dome, above the pin. */
  pinToCrown: 0.61,
  pinToEdge: 0.432,
  /** Where the cylinders stand on the crankcase. */
  baseY: 1.15,
  /** Dome of the combustion chamber: its radius, and its highest point. */
  domeR: 0.463,
  headY: 2.39,
  /** The valves lean away from each other, and sit this far beside the bore's axis. */
  valveDeg: 25.6,
  valveX: 0.2,
  valveLift: 0.46 * INCH,
  intake: { headR: 0.16, stemR: 0.249 * INCH, length: 6.362 * INCH },
  exhaust: { headR: 0.145, stemR: 0.279 * INCH, length: 7.017 * INCH },
  /** Camshaft in the middle of each bank; its bearings are split between cylinder and cover. */
  camY: 2.97,
  camBase: 0.1,
  rollerR: 0.075,
  evoDeg: 135,
  evcDeg: 380,
  ivoDeg: 335,
  ivcDeg: 595,
} satisfies FourStrokeDims & Record<string, unknown>;

/** Gear train at the rear. Ratios are the manual's, tooth counts are estimates that give them. */
export const GEARS = {
  /** Gear on the crankshaft, and the equal one above it that turns the accessory shaft. */
  crank: { r: 0.72, teeth: 77 },
  z: -3.45,
  width: 0.13,
  /** Height of the accessory shaft. */
  accessoryY: 1.44,
  /** Plane of the inclined shafts to the camshafts. */
  quillZ: -3.12,
  /** Bevel gears: on the accessory shaft, at the foot and head of a quill shaft, and on the camshaft. Half speed. */
  bevels: [
    { r: 0.168, teeth: 24 },
    { r: 0.224, teeth: 32 },
    { r: 0.112, teeth: 20 },
    { r: 0.168, teeth: 30 },
  ],
  /** Shaft of the injection pump, turned 1:1 by two equal gears. */
  pump: { x: 0.22, y: 1.821, r: 0.22, teeth: 30, z: -2.14 },
  /** The fans stand on upright shafts and turn twice as fast as the crankshaft. */
  fanZ: [1.5, -1.5],
  fan: [
    { r: 0.28, teeth: 32 },
    { r: 0.14, teeth: 16 },
  ],
} as const;
