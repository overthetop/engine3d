import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { PLUG_Y } from './parts/fuel';
import { bore, CATALYST, ductPath, fromValve, PLUG_X, PORT_IN, runnerPath, TURBO } from './shapes';

/** Up from the head, around the turbine wheel and down into the converter. */
const TURBINE: Vec3[] = [
  [TURBO.x + 0.1, TURBO.y - 0.36, 0.08],
  [TURBO.x - 0.32, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y, 0.4],
  [CATALYST.x, TURBO.y - 0.1, 0.9],
  [CATALYST.x, 2.2, CATALYST.z],
];

const ways = dims.bores.map((z, cylinder): GasWays => ({
  intake: [...runnerPath(z).toReversed(), [...PORT_IN, z], [...fromValve(1, [0, 0.1]), z]],
  exhaust: [[...fromValve(-1, [0, 0.1]), z], ...ductPath(cylinder), ...TURBINE],
  spark: [PLUG_X, PLUG_Y - 0.02, z],
}));

/** Four strokes like every piston engine, and the gas on its way in and out. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
