/* The route of the twelve high-pressure lines from the pump in the V to the injectors. */
import type { Vec3 } from '../../types';
import { bankOf, CYLINDERS, inBank, sideOf, zOf } from './shapes';

/** z of the pump's twelve outlets, front to rear. They take turns between the banks. */
export const OUTLETS = CYLINDERS.map((i) => 1.5 - i * 0.26);
/** Top of the outlets. */
export const PUMP_Y = 1.68;
/** Where a line meets its injector, up the bore. */
export const INLET_UP = 3.86;

/** Points from the pump up between charge cooler and head, and over the camshaft cover. */
export function fuelLine(cylinder: number): Vec3[] {
  const side = sideOf(bankOf(cylinder));
  const z = zOf(cylinder);
  const from = OUTLETS[(cylinder % 6) * 2 + bankOf(cylinder)];
  const gap = z - 0.46; // between two intake ports
  return [
    [0, PUMP_Y, from],
    [side * 0.12, PUMP_Y + 0.03, from + (gap - from) * 0.1],
    [side * 0.5, PUMP_Y + 0.02, from + (gap - from) * 0.6],
    [side * 0.86, PUMP_Y + 0.15, gap],
    [side * 1.16, 2.08, gap],
    [side * 1.5, 2.36, gap],
    [side * 1.66, 2.68, gap],
    [...inBank(3.55, -0.6, side), gap + 0.06],
    [...inBank(3.83, -0.42, side), z - 0.22],
    [...inBank(INLET_UP, -0.2, side), z],
    [...inBank(INLET_UP, -0.08, side), z],
  ];
}
