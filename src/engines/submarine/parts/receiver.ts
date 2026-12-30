import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides } from '../shapes';

const [FRONT, BACK] = [4.12, -1.97];
const [BOTTOM, TOP] = [1.88, 2.34];
const X = 0.52;

/** Air receivers along both sides: they hold the air of the blower ready at the ports. */
export function receiver(p: Part): void {
  const height = TOP - BOTTOM;
  const y = (TOP + BOTTOM) / 2;
  const length = FRONT - BACK;
  onBothSides((s, bank) => {
    const add = (...args: Parameters<typeof p.add>) => p.addBank(bank, ...args);
    // A welded duct, open toward the ports
    const duct = Kit.poly([
      [-0.14, BOTTOM],
      [0.1, BOTTOM],
      [0.14, BOTTOM + 0.05],
      [0.14, TOP - 0.05],
      [0.1, TOP],
      [-0.14, TOP],
      [-0.14, TOP - 0.03],
      [0.09, TOP - 0.03],
      [0.115, TOP - 0.06],
      [0.115, BOTTOM + 0.06],
      [0.09, BOTTOM + 0.03],
      [-0.14, BOTTOM + 0.03],
    ]);
    const flipped = (g: ReturnType<typeof Kit.ext>) => (s === 1 ? g : g.rotateY(Math.PI));
    add('alu', Kit.at(flipped(Kit.ext(duct, length - 0.02, { bevel: 0.006 })), s * X, 0, (FRONT + BACK) / 2));
    for (const z of [FRONT - 0.01, BACK + 0.01]) add('alu', Kit.at(Kit.box(0.28, height, 0.025, 0.008), s * X, y, z));
    // Flanges against the frame
    for (const edge of [BOTTOM - 0.025, TOP + 0.012]) add('alu', Kit.at(Kit.box(0.03, 0.05, length, 0.006), s * 0.385, edge, (FRONT + BACK) / 2)); // prettier-ignore
    add('bolt', ...bolts(Array.from({ length: 24 }, (_, i): Vec3 => [s * 0.4, BOTTOM - 0.032, 3.95 - i * 0.25]), [s, 0, 0], 0.014)); // prettier-ignore
    for (const z of dims.cylinders) {
      // A hand hole in front of the ports of every cylinder
      const at: Vec3 = [s * (X + 0.14), y, z];
      add('satin', Kit.aim(Kit.lathe([[0, 0], [0.135, 0], [0.135, 0.018], [0.125, 0.024], [0.09, 0.024], [0.08, 0.034], [0, 0.036]], 20), at, [s, 0, 0])); // prettier-ignore
      add('bolt', ...bolts(Kit.circle(8, 0.113).map(([a, b]): Vec3 => [s * (X + 0.162), y + a, z + b]), [s, 0, 0], 0.0115)); // prettier-ignore
    }
    for (const z of dims.mains.slice(1, 10)) add('alu', Kit.at(Kit.box(0.018, height - 0.1, 0.025, 0.004), s * (X + 0.145), y, z)); // prettier-ignore
    // Relief valve at the end
    add('brass', Kit.at(Kit.cyl(0.05, 0.05, 'z', 6), s * X, y + 0.05, BACK - 0.02));
    add('satin', Kit.at(Kit.cyl(0.035, 0.08, 'z', 18), s * X, y + 0.05, BACK - 0.08));
    p.anchors.push([s * (X + 0.14), y, 1.05]);
  });
}
