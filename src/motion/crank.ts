/** Pure math of a crank, a rod and what they push, for any cycle. */
import { RAD } from '../math';

export interface CrankDims {
  /** Half the stroke. */
  crankR: number;
  rodL: number;
  /** Crank degrees at which each cylinder fires at top dead center. */
  tdcOffset: readonly number[];
}

/** Crankpin (x, y), height of the piston pin, and tilt of the rod, in the frame of the cylinder's bore. */
export function crankAt({ crankR: r, rodL: l, tdcOffset }: CrankDims, phase: number, cylinder: number) {
  const a = (phase - tdcOffset[cylinder]) * RAD;
  const x = r * Math.sin(a);
  const y = r * Math.cos(a);
  return { x, y, pin: y + Math.sqrt(l * l - x * x), tilt: Math.asin(x / l) };
}
