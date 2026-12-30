import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { RING_GEAR } from './flywheel';

const TEETH = 10;
const R = (RING_GEAR.r * TEETH) / RING_GEAR.teeth;
/** Its shaft lies beside the ring gear. The pinion waits in front of it, as it does while the engine runs. */
export const STARTER = { x: 1.16, y: 0.52 };

/** Starter motor on the intake side, under the throttle bodies. */
export function starter(p: Part): void {
  const { x, y } = STARTER;
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, x, y, z);
  p.add('steel', put(Kit.gear(R + 0.004, TEETH, 0.09, { bore: 0.02, depth: 0.038 }), -3.03), put(Kit.cyl(0.035, 0.26, 'z', 14), -3.0)); // prettier-ignore
  p.add('alu', put(Kit.lathe([[0, -0.18], [0.12, -0.18], [0.17, -0.1], [0.185, 0.02], [0.185, 0.2], [0, 0.2]], 30, 'z'), -2.76)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(Kit.rect(0.62, 0.26, 0.12), 0.06), x, y + 0.08, -2.9));
  for (const s of [-0.24, 0.24]) p.add('zinc', Kit.boltAt(0.034, 0.05, x + s, y + 0.1, -2.87, Math.PI / 2));
  p.add('gloss', put(Kit.cyl(0.18, 0.62, 'z', 36), -2.26));
  p.add('zinc', put(Kit.lathe([[0, -0.03], [0.182, -0.03], [0.186, -0.01], [0.16, 0.05], [0.08, 0.075], [0, 0.075]], 30, 'z'), -1.94)); // prettier-ignore
  for (const s of [-1, 1]) p.add('bolt', Kit.at(Kit.hex(0.022, 0.04, 'z'), x + s * 0.12, y + s * 0.08, -1.88));
  // Solenoid on top, with its two terminals
  p.add('gloss', Kit.at(Kit.cyl(0.11, 0.4, 'z', 28), x + 0.05, y + 0.29, -2.56));
  p.add('plastic', Kit.at(Kit.cyl(0.095, 0.09, 'z', 24), x + 0.05, y + 0.29, -2.32));
  p.add('copper', Kit.at(Kit.cyl(0.024, 0.1, 'z', 8), x + 0.08, y + 0.33, -2.24), Kit.at(Kit.cyl(0.024, 0.1, 'z', 8), x + 0.08, y + 0.25, -2.24), Kit.tube([[x + 0.08, y + 0.25, -2.22], [x + 0.1, y + 0.2, -2.16], [x + 0.06, y + 0.16, -2.1]], 0.02, 10, 8)); // prettier-ignore
  p.label(['12 V', '1.4 kW'], 0.2, 0.13, [x + 0.1815, y, -2.26, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, -2.6]);
}
