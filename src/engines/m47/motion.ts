import type { Vec3 } from '../../types';
import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import { dims } from './dims';
import { bore, LOG, PLENUM, PORT_Y, PORT_Z, runnerPath, SCROLL, TURBO } from './shapes';

/** Down into the turbine, around its wheel and on to the exhaust pipe. */
const TURBINE: Vec3[] = [
  [LOG.x, LOG.y - 0.1, LOG.down],
  [TURBO.x + SCROLL, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y - 0.36, TURBO.turbine],
  [TURBO.x - 0.36, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y, TURBO.turbine - 0.3],
  [TURBO.x, TURBO.y - 0.1, TURBO.turbine - 0.9],
];

const ways = dims.bores.map((z): GasWays => ({
  intake: [[PLENUM.x, PLENUM.y, PLENUM.to], [PLENUM.x, PLENUM.y, z], ...runnerPath(z + PORT_Z).toReversed(), [0.4, PORT_Y - 0.06, z + 0.16], [dims.valveX, dims.headY + 0.1, z + dims.valveZ]], // prettier-ignore
  exhaust: [[-dims.valveX, dims.headY + 0.1, z], [-0.5, PORT_Y - 0.04, z], [-0.8, PORT_Y, z], [LOG.x, LOG.y, z * 0.8], ...TURBINE], // prettier-ignore
}));

/** Four strokes like every piston engine, and the gas on its way in and out. There is no spark. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
