import { crankAt } from './crank';
import { cylinderReadout } from './cylinder-readout';
import { CYCLE_DEG, type FourStrokeDims, sinceFiring, type Stroke, strokeOf, STROKES } from './four-stroke';
import { type BoreFrame, createGas } from './gas';
import type { Motion } from './types';

const RPM = 26;
const GAS_COLORS: Record<Stroke, number> = {
  power: 0xff7a2a,
  exhaust: 0x7d8896,
  intake: 0x3f97ff,
  compression: 0xe8bd3a,
};

/** Motion of a four-stroke piston engine: crank angle, the stroke of each cylinder, and gas in the bores. */
export function fourStroke(dims: FourStrokeDims, bore: BoreFrame): Motion {
  return {
    degreesPerSecond: RPM * 6,
    period: CYCLE_DEG * 2, // so that the camshaft and other slow parts do not jump
    stepsTitle: 'fourStrokes',
    ...cylinderReadout(dims.tdcOffset.length, CYCLE_DEG, STROKES, (phase, i) => strokeOf(dims, phase, i)),
    createEffect: (assembly) =>
      createGas(
        assembly,
        dims.boreR - 0.015,
        dims.tdcOffset.map((_, i) => bore(i)),
        (phase, i) => {
          const stroke = strokeOf(dims, phase, i);
          return {
            bottom: crankAt(dims, phase, i).pin + dims.pinToCrown,
            top: dims.headY,
            color: GAS_COLORS[stroke],
            glow: glow(stroke, sinceFiring(dims, phase, i)),
          };
        },
      ),
  };
}

/** Brightness of the gas: a flash that fades after firing, and a build-up while it is compressed. */
function glow(stroke: Stroke, sinceFired: number): number {
  if (stroke === 'power') return 2.6 * Math.exp(-sinceFired / 70) + 0.5;
  if (stroke === 'compression') return 0.35 + 1.1 * ((sinceFired - 540) / 180) ** 2;
  return 0.7;
}
