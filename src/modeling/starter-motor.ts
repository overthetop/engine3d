import type { Vec2 } from '../types';
import * as Kit from './kit';
import type { Part } from './part';

/** Teeth of the pinion. */
const TEETH = 11;

/**
 * Starter motor of a car engine, with its shaft at (x, y) beside the ring gear at the rear of a block that ends at
 * z = -1.9. The pinion waits in front of the ring gear, as it does while the engine runs. "lines" is its sticker.
 */
export function starterMotor(
  p: Part,
  [x, y]: Vec2,
  ringGear: { teeth: number; r: number },
  lines: readonly string[],
): void {
  const r = (ringGear.r * TEETH) / ringGear.teeth;
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, x, y, z);
  p.add('steel', put(Kit.gear(r + 0.004, TEETH, 0.09, { bore: 0.02, depth: 0.036 }), -2.08), put(Kit.cyl(0.035, 0.26, 'z', 14), -2.02)); // prettier-ignore
  p.add('alu', put(Kit.lathe([[0, -0.18], [0.12, -0.18], [0.16, -0.1], [0.175, 0.02], [0.175, 0.18], [0, 0.18]], 32, 'z'), -1.8)); // prettier-ignore
  p.add('alu', Kit.at(Kit.ext(Kit.rect(0.3, 0.62, 0.12), 0.06), x, y - 0.1, -1.94));
  for (const s of [-0.25, 0.25]) p.add('zinc', Kit.boltAt(0.034, 0.05, x, y - 0.1 + s, -1.91, Math.PI / 2));
  p.add('gloss', put(Kit.cyl(0.17, 0.56, 'z', 38), -1.35));
  p.add('zinc', put(Kit.lathe([[0, -0.03], [0.172, -0.03], [0.176, -0.01], [0.15, 0.05], [0.08, 0.07], [0, 0.07]], 32, 'z'), -1.06)); // prettier-ignore
  for (const s of [-1, 1]) p.add('bolt', Kit.at(Kit.hex(0.022, 0.04, 'z'), x + s * 0.11, y + s * 0.08, -1.0));
  // Solenoid below, with its two terminals
  p.add('gloss', Kit.at(Kit.cyl(0.105, 0.38, 'z', 30), x + 0.02, y - 0.285, -1.6));
  p.add('plastic', Kit.at(Kit.cyl(0.092, 0.09, 'z', 26), x + 0.02, y - 0.285, -1.38));
  p.add('copper', Kit.at(Kit.cyl(0.022, 0.1, 'z', 8), x - 0.03, y - 0.32, -1.3), Kit.at(Kit.cyl(0.022, 0.1, 'z', 8), x + 0.03, y - 0.24, -1.3), Kit.tube([[x + 0.03, y - 0.24, -1.28], [x + 0.04, y - 0.2, -1.2], [x + 0.02, y - 0.15, -1.12]], 0.02, 10, 8)); // prettier-ignore
  p.label(lines, 0.22, 0.11 + 0.01 * lines.length, [x - 0.1715, y, -1.36, 0, -Math.PI / 2, 0], { background: '#c9ced4', color: '#14171c', metalness: 0.4 }); // prettier-ignore
  p.anchors.push([x, y, -1.5]);
}
