import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { RING_GEAR } from './flywheel';
import { boltAt } from '../shapes';

const TEETH = 11;
const R = (RING_GEAR.r * TEETH) / RING_GEAR.teeth;
/** Its shaft lies beside the ring gear. The pinion waits in front of it, as it does while the engine runs. */
export const STARTER = { x: 1.3, y: 0.34 };

/** Starter motor on the intake side, with its nose in the flange of the gearbox. */
export function starter(p: Part): void {
  const { x, y } = STARTER;
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, x, y, z);
  p.add('steel', put(Kit.gear(R + 0.004, TEETH, 0.09, { bore: 0.02, depth: 0.036 }), -2.07), put(Kit.cyl(0.035, 0.26, 'z', 8), -2.02)); // prettier-ignore
  p.add('alu', put(Kit.lathe([[0, -0.18], [0.12, -0.18], [0.16, -0.1], [0.175, 0.02], [0.175, 0.18], [0, 0.18]], 24, 'z'), -1.84)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(Kit.rect(0.34, 0.62, 0.12), 0.07), x, y + 0.1, -1.895));
  for (const s of [-0.25, 0.25]) p.add('zinc', boltAt(0.034, 0.05, x, y + 0.1 + s, -1.86, Math.PI / 2));
  p.add('satin', put(Kit.cyl(0.17, 0.56, 'z', 30), -1.39));
  p.add('zinc', put(Kit.lathe([[0, -0.03], [0.172, -0.03], [0.176, -0.01], [0.15, 0.05], [0.08, 0.07], [0, 0.07]], 24, 'z'), -1.1)); // prettier-ignore
  for (const s of [-1, 1]) p.add('bolt', Kit.at(Kit.hex(0.022, 0.04, 'z'), x + s * 0.11, y + s * 0.08, -1.04));
  // Solenoid above, with its two terminals
  const top = y + 0.295;
  p.add('satin', Kit.at(Kit.cyl(0.11, 0.38, 'z', 14), x - 0.02, top, -1.62));
  p.add('black', Kit.at(Kit.cyl(0.096, 0.09, 'z', 14), x - 0.02, top, -1.4));
  p.add('copper', Kit.at(Kit.cyl(0.022, 0.1, 'z', 8), x + 0.03, top + 0.03, -1.32), Kit.at(Kit.cyl(0.022, 0.1, 'z', 8), x - 0.04, top - 0.04, -1.32), Kit.tube([[x - 0.04, top - 0.04, -1.3], [x - 0.05, top - 0.09, -1.22], [x - 0.02, top - 0.15, -1.14]], 0.02, 10, 8)); // prettier-ignore
  p.label('12 V', 0.22, 0.12, [x + 0.1715, y, -1.4, 0, Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, -1.5]);
}
