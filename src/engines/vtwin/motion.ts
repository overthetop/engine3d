import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { onAxis } from './parts/ignition';
import { PIPES } from './parts/exhaust';
import { bore, CYLINDERS, inBank, PLUG_X, PORT, sideOf, THROTTLE_Y } from './shapes';

const ways = CYLINDERS.map((c): GasWays => {
  const s = sideOf(c);
  const at = (up: number, out: number): Vec3 => [...inBank(up, out, s), 0];
  return {
    intake: [[0, THROTTLE_Y, 1.4], [0, THROTTLE_Y, 0.6], [s * 0.1, THROTTLE_Y, 0.15], at(PORT.up, -PORT.inlet), at(PORT.up, -0.4), at(dims.seatY + 0.03, -dims.intakeX)], // prettier-ignore
    exhaust: [at(dims.seatY + 0.03, dims.exhaustX), at(PORT.exhaustUp + 0.08, 0.6), ...PIPES[c].slice(1), [-4.3, -0.98, 1.96]], // prettier-ignore
    spark: onAxis(c, PLUG_X, 0),
  };
});

/** Four strokes like every piston engine, and the gas on its way in and out. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
