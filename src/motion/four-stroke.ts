/** Pure math of a four-stroke piston engine, for any number of cylinders. */
import { wrap } from '../math';
import type { CrankDims } from './crank';

export interface FourStrokeDims extends CrankDims {
  boreR: number;
  /** Height of the combustion chamber's roof along the bore. */
  headY: number;
  /** From the piston pin to the crown. */
  pinToCrown: number;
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
