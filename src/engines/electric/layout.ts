/* Places that several parts agree on. */
import type { Vec2, Vec3 } from '../../types';
import { dims } from './dims';

const { idler, axle } = dims;

/** Outside of the gearbox as circles around its three shafts. The highest leaves room for the oil collector. */
export const caseCircles: readonly Vec3[] = [
  [0, 0, 0.62],
  [...idler, 0.82],
  [...axle, 1.21],
];
/** Long bolts that clamp the stator housing between its two neighbors. */
export const tieBolts: readonly Vec2[] = [20, 58, 122, 160, 200, 222, 258, 290, 312].map((degrees) => {
  const a = (degrees * Math.PI) / 180;
  return [Math.cos(a) * 1.42, Math.sin(a) * 1.42];
});
/** Wall of the bearing shield, and the chamber for connections behind it. */
export const SHIELD = { wallZ: 1.27, chamberZ: [1.31, 1.78], coverZ: 1.85 } as const;
export const chamberCircles: readonly Vec3[] = [
  [0, 0, 0.66],
  [-0.84, 0.4, 0.3],
  [0.25, 0.85, 0.28],
  [-0.94, 1.4, 0.06],
  [-0.06, 1.4, 0.06],
];
/** Size of the inverter's tray in x and z, and the thickness of its walls. */
export const TRAY = { x: 1.04, z0: -1.14, z1: 1.9, wall: 0.06 } as const;
/** x and z of the feet of the tray. */
export const feet: readonly Vec2[] = [[-0.94, -1.0], [0.94, -1.0], [-0.94, 1.08], [0.94, 1.08]]; // prettier-ignore
/** Opening in the floor of the tray that the phase bars pass: middle and size in x and z. */
export const PASSAGE = { x: -0.5, z: 1.54, w: 0.74, d: 0.36 } as const;
/** Heights inside the tray, from the capacitor at the bottom to the control board on top. */
export const LEVEL = { capacitor: 1.56, cooler: 1.77, module: 1.945, bars: 2.02, driver: 2.08, screen: 2.13, control: 2.185 } as const; // prettier-ignore
/** Middle of the power module in x and z. */
export const MODULE: Vec2 = [-0.3, -0.15];
/** x of the three phases at the power module. */
export const PHASES = [-0.66, -0.3, 0.06] as const;
/** Screws in the bearing shield where the bars of the inverter meet the ends of the windings. */
export const TERMINALS: readonly Vec2[] = [[-0.74, 0.34], [-0.54, 0.62], [-0.34, 0.88]]; // prettier-ignore
export const TERMINAL_Z = 1.415;
/** Where the coolant flows from the inverter into the bearing shield. */
export const LINK: Vec2 = [0.55, 1.08];
/** Hole in the bearing shield through which the temperature sensor reaches the windings. */
export const PROBE: Vec2 = [-0.408, -0.33];
