import { cylinderReadout } from './cylinder-readout';
import { type BoreFrame, createGas } from './gas';
import { sinceFired, type Stage, stageOf, STAGES, TURN_DEG, type TwoStrokeCycle } from './two-stroke';
import type { Motion } from './types';

const RPM = 20;
const GAS_COLORS: Record<Stage, number> = {
  power: 0xff7a2a,
  exhaust: 0x7d8896,
  scavenge: 0x3f97ff,
  compression: 0xe8bd3a,
};

export interface TwoStrokeChamber {
  boreR: number;
  bore: BoreFrame;
  /** Lower and upper end of the gas along the bore. The upper end is a cylinder cover, or a second piston. */
  ends: (phase: number, cylinder: number) => readonly [bottom: number, top: number];
}

/** Motion of a two-stroke piston engine: crank angle, the stage of each cylinder, and gas in the bores. */
export function twoStroke(cycle: TwoStrokeCycle, { boreR, bore, ends }: TwoStrokeChamber): Motion {
  return {
    degreesPerSecond: RPM * 6,
    period: TURN_DEG,
    stepsTitle: 'twoStrokes',
    ...cylinderReadout(cycle.tdcOffset.length, TURN_DEG, STAGES, (phase, i) => stageOf(cycle, phase, i)),
    createEffect: (assembly) =>
      createGas(
        assembly,
        boreR * 0.965,
        cycle.tdcOffset.map((_, i) => bore(i)),
        (phase, i) => {
          const stage = stageOf(cycle, phase, i);
          const [bottom, top] = ends(phase, i);
          return { bottom, top, color: GAS_COLORS[stage], glow: glow(cycle, stage, sinceFired(cycle, phase, i)) };
        },
      ),
  };
}

/** Brightness of the gas: a flash that fades after firing, and a build-up while it is compressed. */
function glow({ closed }: TwoStrokeCycle, stage: Stage, local: number): number {
  if (stage === 'power') return 2.6 * Math.exp(-local / 45) + 0.5;
  if (stage === 'compression') return 0.35 + 1.1 * ((local - closed) / (TURN_DEG - closed)) ** 2;
  return 0.7;
}
