/** Math of a two-stroke engine that is scavenged from end to end: fresh air enters at one end of the bore, burnt gas leaves at the other. */
import { smooth, wrap } from '../math';

export interface TwoStrokeCycle {
  /** Crank degrees at which each cylinder fires. */
  tdcOffset: readonly number[];
  /** Degrees after firing at which the exhaust opens, the air ports open, and everything is closed again. */
  exhaustOpens: number;
  scavengeOpens: number;
  closed: number;
}

export const TURN_DEG = 360;
export const STAGES = ['power', 'exhaust', 'scavenge', 'compression'] as const;
export type Stage = (typeof STAGES)[number];

/** Degrees since this cylinder last fired, 0 to 360. */
export const sinceFired = ({ tdcOffset }: TwoStrokeCycle, phase: number, cylinder: number): number =>
  wrap(phase - tdcOffset[cylinder], TURN_DEG);

export function stageOf(cycle: TwoStrokeCycle, phase: number, cylinder: number): Stage {
  const local = sinceFired(cycle, phase, cylinder);
  if (local < cycle.exhaustOpens) return 'power';
  if (local < cycle.scavengeOpens) return 'exhaust';
  return local < cycle.closed ? 'scavenge' : 'compression';
}

/** 0 to 1 opening of a valve that snaps open and shut within "ramp" degrees and stays open between. */
export const dwell = (local: number, open: number, close: number, ramp: number): number =>
  smooth(open, open + ramp, local) * (1 - smooth(close - ramp, close, local));
