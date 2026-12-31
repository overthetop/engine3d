import type { Vec3 } from '../../types';
import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import { dims } from './dims';
import { PLUG_Y } from './parts/ignition';
import { bore, ductPath, fromValve, PORT_IN, runnerPath, TURBO } from './shapes';

/** Around the turbine wheel and on to the catalyst. */
const TURBINE: Vec3[] = [
  [TURBO.x, TURBO.y + 0.38, TURBO.turbine],
  [TURBO.x - 0.36, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y, -0.4],
  [TURBO.x, TURBO.y - 0.02, -0.9],
];

const ways = dims.bores.map((z, cylinder): GasWays => ({
  intake: [...runnerPath(z).toReversed(), [...PORT_IN, z], [...fromValve(1, [0, 0.12]), z]],
  exhaust: [[...fromValve(-1, [0, 0.12]), z], ...ductPath(cylinder), ...TURBINE],
  spark: [0, PLUG_Y - 0.02, z],
}));

/** Four strokes like every piston engine, and the gas on its way in and out: all four pulses drive one turbine. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
