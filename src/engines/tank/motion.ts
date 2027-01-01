import { type GasWays, withFlow } from '../../motion/flow';
import { fourStroke } from '../../motion/four-stroke-motion';
import type { Vec3 } from '../../types';
import { dims } from './dims';
import { HEATER, PLENUM, TURBO } from './parts/air';
import { PORT } from './parts/cylinders';
import { MANIFOLDS, PIPES } from './parts/exhaust';
import { bankOf, bore, CYLINDERS, inBank, sideOf, zOf } from './shapes';

const ways = CYLINDERS.map((c): GasWays => {
  const s = sideOf(bankOf(c));
  const z = zOf(c);
  const at = (up: number, out: number): Vec3 => [...inBank(up, out, s), z];
  const mirror = (points: readonly Vec3[]) => points.map(([x, y, w]): Vec3 => [s * x, y, w]);
  const bank = c % 6 < 3 ? 'front' : 'rear';
  return {
    intake: [
      ...mirror([[TURBO.compressor, 2.2, -3.1], [4.5, 1.62, -2.96], [3.74, 1.22, -2.5], [HEATER.x, HEATER.y, -1.6], [HEATER.x, HEATER.y, -0.6], [PLENUM.x, PLENUM.y, Math.max(-0.4, Math.min(0.4, z))]]), // prettier-ignore
      at(PORT.up, PORT.out + 0.2),
      at(dims.headY + 0.02, dims.valveX),
    ],
    exhaust: [
      at(dims.headY + 0.02, -dims.valveX),
      at(PORT.up, -PORT.out - 0.1),
      ...mirror([...MANIFOLDS[bank].filter(([, , w]) => w < z), ...PIPES[bank].slice(1), [3.6, TURBO.y, TURBO.z], [3.14, 2.77, -4.3]]), // prettier-ignore
    ],
  };
});

/** Four strokes like every piston engine, and the gas on its way in and out. */
export const motion = withFlow(fourStroke(dims, bore), dims, ways);
