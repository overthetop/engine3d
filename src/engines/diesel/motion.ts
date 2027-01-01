import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { bore, COOLER, DOC, DPF, FUNNEL, LOG, PORT_Y, PORT_Z, SCROLL, TURBO } from './shapes';

/** Around the turbine wheel, through the converter, and back through the filter below it. */
const TREATMENT: Vec3[] = [
  [TURBO.x + SCROLL, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y - 0.36, TURBO.turbine],
  [TURBO.x - 0.36, TURBO.y, TURBO.turbine],
  [TURBO.x, TURBO.y, TURBO.turbine + 0.3],
  [DOC.x, DOC.y, DOC.from + 0.2],
  [DOC.x, DOC.y, FUNNEL.from],
  [DOC.x, DOC.y - 0.5, FUNNEL.to - 0.24],
  [DPF.x, DPF.y, FUNNEL.from],
  [DPF.x, DPF.y, DPF.from],
];

const ways = dims.bores.map((z): GasWays => ({
  intake: [[COOLER.x + 0.5, COOLER.y, z * 0.5 - 0.2], [COOLER.x, COOLER.y, z * 0.6 - 0.15], [0.94, PORT_Y, z + PORT_Z], [0.6, PORT_Y, z + PORT_Z], [0.3, PORT_Y - 0.06, z + PORT_Z], [dims.valveX, dims.headY + 0.1, z + dims.valveZ]], // prettier-ignore
  exhaust: [[-dims.valveX, dims.headY + 0.1, z - dims.valveZ], [-0.5, PORT_Y - 0.04, z - PORT_Z], [LOG.x, LOG.y, z - PORT_Z], [LOG.x, LOG.y, TURBO.turbine], ...TREATMENT], // prettier-ignore
}));

/** Four strokes like every piston engine, and the gas on its way in and out. There is no spark. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
