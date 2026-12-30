import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { TRAY } from '../layout';

const Y = 1.75;
/** Where the cables are cut. */
const END = -1.95;

/** High-voltage plug with its two orange cables, and the small plug for signals. */
export function connectors(p: Part): void {
  const { x: X, z1 } = TRAY;
  p.add('alu', Kit.at(Kit.box(0.05, 0.4, 0.74, 0.012), X + 0.04, Y, -0.75));
  p.add('orange', Kit.at(Kit.box(0.24, 0.3, 0.6, 0.03), X + 0.17, Y, -0.75));
  p.add('orange', Kit.at(Kit.box(0.12, 0.36, 0.1, 0.02), X + 0.2, Y + 0.04, -0.75)); // latch
  for (const dy of [-0.16, 0.16])
    for (const dz of [-0.32, 0.32])
      p.add(
        'zinc',
        Kit.bolt(0.024, 0.03).map((g) => Kit.at(g, X + 0.065, Y + dy, -0.75 + dz, 0, 0, -Math.PI / 2)),
      );
  // The front cable bends farther out, so that both run side by side
  for (const [dz, reach] of [
    [-0.15, 0.62],
    [0.15, 0.9],
  ]) {
    const z = -0.75 + dz;
    const x = X + reach;
    const path: Vec3[] = [
      [X + 0.28, Y, z],
      [x - 0.26, Y, z],
      [x - 0.07, Y - 0.03, z - 0.07],
      [x, Y - 0.07, z - 0.3],
      [x, Y - 0.1, END + 0.5],
      [x, Y - 0.1, END],
    ];
    p.add('orange', Kit.tube(path, 0.075, 48, 18));
    p.add('black', Kit.at(Kit.cyl(0.105, 0.14, 'x', 28), X + 0.34, Y, z));
    // Cut end: screen, insulation, copper core
    p.add('satin', Kit.at(Kit.cyl(0.062, 0.12, 'z', 24), x, Y - 0.1, END - 0.04));
    p.add('porcelain', Kit.at(Kit.cyl(0.052, 0.2, 'z', 24), x, Y - 0.1, END - 0.06));
    p.add('copper', Kit.at(Kit.cyl(0.04, 0.32, 'z', 20), x, Y - 0.1, END - 0.08));
    p.add('black', Kit.at(Kit.ring(0.074, 0.105, 0.08, 'z', 28), x, Y - 0.1, END + 0.4));
  }
  p.add('black', Kit.at(Kit.box(0.16, 0.05, 0.07, 0.01), X + 0.76, Y - 0.1, END + 0.4));
  // Signal plug on the front
  p.add('black', Kit.at(Kit.box(0.46, 0.24, 0.16, 0.016), 0.55, Y + 0.02, z1 + 0.07));
  p.add('plastic', Kit.at(Kit.box(0.4, 0.18, 0.2, 0.014), 0.55, Y + 0.02, z1 + 0.18));
  p.add('filter', Kit.at(Kit.box(0.48, 0.035, 0.08, 0.008), 0.55, Y + 0.02, z1 + 0.22)); // lever
  for (let i = 0; i < 7; i++) {
    const [dx, dy] = Kit.circle(6, 0.032)[i] ?? [0, 0];
    p.add('black', Kit.tube([[0.55 + dx, Y + dy, z1 + 0.26], [0.55 + dx, Y - 0.02 + dy, z1 + 0.4], [0.72 + dx, Y - 0.1 + dy, z1 + 0.52], [1.0 + dx, Y - 0.12 + dy, z1 + 0.55]], 0.016, 16, 6)); // prettier-ignore
  }
  p.add('black', Kit.at(Kit.cyl(0.056, 0.1, 'x', 20), 0.96, Y - 0.12, z1 + 0.55));
  p.anchors.push([X + 0.3, Y + 0.1, -0.75], [0.55, Y, z1 + 0.2]);
}
