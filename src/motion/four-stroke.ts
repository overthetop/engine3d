/** Pure math of a four-stroke piston engine, for any number of cylinders. */
import { RAD, wrap } from '../math';

export interface FourStrokeDims {
  /** Half the stroke. */
  crankR: number;
  rodL: number;
  boreR: number;
  /** Height of the combustion chamber's roof along the bore. */
  headY: number;
  /** From the piston pin to the crown. */
  pinToCrown: number;
  /** Crank degrees at which each cylinder fires at top dead center. */
  tdcOffset: readonly number[];
  /** Valve timing in degrees after firing: exhaust opens and closes, intake opens and closes. */
  evoDeg: number;
  evcDeg: number;
  ivoDeg: number;
  ivcDeg: number;
}

export const CYCLE_DEG = 720;
export const STROKES = ['power', 'exhaust', 'intake', 'compression'] as const;
export type Stroke = (typeof STROKES)[number];

/** Degrees since this cylinder last fired, 0 to 720. */
export const sinceFiring = (dims: Pick<FourStrokeDims, 'tdcOffset'>, phase: number, cylinder: number): number =>
  wrap(phase - dims.tdcOffset[cylinder], CYCLE_DEG);

export const strokeOf = (dims: FourStrokeDims, phase: number, cylinder: number): Stroke =>
  STROKES[Math.floor(sinceFiring(dims, phase, cylinder) / 180) % 4];

/** Crankpin (x, y), height of the piston pin, and tilt of the rod, in the frame of the cylinder's bore. */
export function crankAt(dims: Pick<FourStrokeDims, 'crankR' | 'rodL' | 'tdcOffset'>, phase: number, cylinder: number) {
  const { crankR: r, rodL: l } = dims;
  const a = sinceFiring(dims, phase, cylinder) * RAD;
  const x = r * Math.sin(a);
  const y = r * Math.cos(a);
  return { x, y, pin: y + Math.sqrt(l * l - x * x), tilt: Math.asin(x / l) };
}

/** 0 to 1, rising and falling smoothly between the opening and closing angle. */
export function lift(local: number, open: number, close: number): number {
  let t = (local - open) / (close - open);
  if (t < 0) t += CYCLE_DEG / (close - open);
  return t > 0 && t < 1 ? Math.sin(Math.PI * t) ** 2 : 0;
}

/** 0 to 1 lift of a cylinder's intake or exhaust valves. */
export function valveLift(dims: FourStrokeDims, phase: number, cylinder: number, intake: boolean): number {
  const local = sinceFiring(dims, phase, cylinder);
  return intake ? lift(local, dims.ivoDeg, dims.ivcDeg) : lift(local, dims.evoDeg, dims.evcDeg);
}
