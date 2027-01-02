import type { Vec3 } from '../../types';
import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import { dims, PLUG } from './dims';
import { bore, ductPath, fromValve, PORT_IN, runnerPath, TURBO } from './shapes';

/** Around the turbine wheel and on into the catalyst. */
const TURBINE: Vec3[] = [
  [TURBO.x + 0.34, TURBO.y - 0.2, TURBO.turbine],
  [TURBO.x - 0.1, TURBO.y - 0.34, TURBO.turbine],
  [TURBO.x, TURBO.y, TURBO.turbine - 0.5],
  [TURBO.x, TURBO.y - 0.1, 0.2],
  [TURBO.x, 1.2, -0.4],
];

const ways = dims.bores.map((z, cylinder): GasWays => ({
  intake: [...runnerPath(z).toReversed(), [...PORT_IN, z], [...fromValve(1, [0, 0.12]), z]],
  exhaust: [[...fromValve(-1, [0, 0.12]), z], ...ductPath(cylinder), ...TURBINE],
  spark: [PLUG.tip[0], PLUG.tip[1] - 0.02, z],
}));

/** Four strokes like every piston engine, and the gas on its way in and out: two pairs of pulses drive one turbine. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
