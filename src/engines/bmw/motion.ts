import { fourStroke } from '../../motion/four-stroke-motion';
import { type GasWays, withFlow } from '../../motion/flow';
import { dims } from './dims';
import { PLUG_Y } from './parts/ignition';
import { bore, fromValve, headerPath, onIntake, PORT_IN, PORT_OUT } from './shapes';

/** From the funnel to the valves, and from the valves to the collector. */
const ways = dims.bores.map((z, cylinder): GasWays => ({
  intake: [
    [...onIntake(1.75), z],
    [...onIntake(0.9), z],
    [...PORT_IN, z],
    [...fromValve(1, [0, 0.12]), z],
  ],
  exhaust: [[...fromValve(-1, [0, 0.12]), z], [PORT_OUT[0] + 0.15, PORT_OUT[1] - 0.02, z], ...headerPath(cylinder)],
  spark: [0, PLUG_Y - 0.02, z],
}));

/** Four strokes like every piston engine, and the gas on its way in and out: six pulses, in firing order. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
