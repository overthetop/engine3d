/* Places that several parts agree on. */
import type { Vec3 } from '../../types';
import { dims } from './dims';

const { idler, axle } = dims;

/** Outside of the gear housing as circles around its three shafts. */
export const caseCircles: readonly Vec3[] = [
  [0, 0, 0.5],
  [...idler, 0.8],
  [...axle, 1.15],
];
/** Axis and radius of the electric oil pump, below the motor. */
export const PUMP: Vec3 = [0.62, -1.47, 0.24];
/** Size of the inverter's tray in x and z, and the thickness of its walls. */
export const TRAY = { x: 1.02, z0: -1.14, z1: 1.2, wall: 0.06 } as const;
/** x of the three phases: at the power modules, and where they enter the motor. */
export const PHASES = [-0.6, 0, 0.6] as const;
export const LEADS = [-0.33, 0, 0.33] as const;
/** z of the bars on their way down to the motor. */
export const LEAD_Z = 0.93;
