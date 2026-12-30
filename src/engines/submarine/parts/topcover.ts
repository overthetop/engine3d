import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { bolts, onBothSides } from '../shapes';
import { doorZ, FRAME } from './block';

const { rim, wide, front, back, rear } = FRAME;
const PEAK = rim + 0.46;

/** Arched profile of the cover, "grow" outside its inner face. */
function arch(half: number, grow: number): Shape {
  const s = new Shape();
  s.moveTo(half + grow, rim);
  s.lineTo(half + grow, rim + 0.2);
  s.quadraticCurveTo(half + grow, PEAK + grow, half * 0.42, PEAK + grow);
  s.lineTo(-half * 0.42, PEAK + grow);
  s.quadraticCurveTo(-half - grow, PEAK + grow, -half - grow, rim + 0.2);
  s.lineTo(-half - grow, rim);
  return s;
}

/** An arched shell between two z, closed at both ends. */
function tunnel(p: Part, half: number, z0: number, z1: number): void {
  const inside = arch(half - 0.03, 0)
    .getPoints(10)
    .toReversed()
    .map(({ x, y }): Vec2 => [x, y]);
  const shell = arch(half, 0);
  for (const [x, y] of inside) shell.lineTo(x, Math.min(y, PEAK - 0.03));
  p.add('aluDark', Kit.at(Kit.ext(shell, z1 - z0, { bevel: 0.006, curve: 10 }), 0, 0, (z0 + z1) / 2));
}

/** Cover over the upper crankshaft, with hinged lids, a breather and grab rails. */
export function topcover(p: Part): void {
  tunnel(p, wide, rear, front);
  tunnel(p, 0.43, back, rear - 0.005);
  for (const [half, z] of [
    [wide - 0.01, front - 0.016],
    [wide - 0.01, rear + 0.016],
    [0.42, back + 0.016],
  ]) {
    p.add('aluDark', Kit.at(Kit.ext(arch(half, 0), 0.03, { bevel: 0.006, curve: 8 }), 0, 0, z));
  }
  for (const z of Array.from({ length: 4 }, (_, i) => 2.85 - i * 1.2)) {
    const band = arch(wide, 0.022);
    for (const { x, y } of arch(wide, -0.004).getPoints(8).toReversed()) band.lineTo(x, y);
    p.add('aluDark', Kit.at(Kit.ext(band, 0.06, { bevel: 0.006, curve: 8 }), 0, 0, z));
  }
  onBothSides((s) => {
    p.add(
      'aluDark',
      Kit.at(Kit.box(0.07, 0.035, front - rear, 0.007), s * (wide + 0.022), rim + 0.02, (front + rear) / 2),
    );
    p.add('bolt', ...bolts(Array.from({ length: 21 }, (_, i): Vec3 => [s * (wide + 0.034), rim + 0.037, 3.95 - i * 0.29]), [0, 1, 0], 0.017)); // prettier-ignore
    p.add('steel', Kit.at(Kit.cyl(0.014, 5.5, 'z', 10), s * 0.4, PEAK + 0.07, 1.05));
    for (const z of [3.7, 2.4, 1.05, -0.3, -1.6])
      p.add('satin', Kit.at(Kit.cyl(0.012, 0.1, 'y', 8), s * 0.4, PEAK + 0.02, z));
  });
  for (const z of doorZ) {
    // Inspection lid with hinges and two catches
    p.add('alu', Kit.at(Kit.box(0.56, 0.03, 0.8, 0.008), 0, PEAK + 0.013, z), Kit.at(Kit.box(0.42, 0.024, 0.62, 0.01), 0, PEAK + 0.036, z)); // prettier-ignore
    for (const o of [-0.27, 0.27]) {
      p.add('satin', Kit.at(Kit.cyl(0.018, 0.12, 'z', 12), -0.285, PEAK + 0.03, z + o));
      p.add('zinc', Kit.at(Kit.cyl(0.022, 0.03, 'y', 12), 0.25, PEAK + 0.042, z + o), Kit.at(Kit.box(0.09, 0.014, 0.024, 0.003), 0.25, PEAK + 0.062, z + o)); // prettier-ignore
    }
    p.add('bolt', ...bolts([-0.18, 0.18].flatMap((x) => [-0.27, 0, 0.27].map((o): Vec3 => [x, PEAK + 0.048, z + o])), [0, 1, 0], 0.012)); // prettier-ignore
  }
  // Breather on the box of the vertical drive
  const z = (back + rear) / 2;
  p.add('pan', Kit.at(Kit.lathe([[0, 0], [0.1, 0], [0.1, 0.02], [0.06, 0.03], [0.06, 0.09], [0.13, 0.1], [0.13, 0.2], [0.1, 0.23], [0, 0.24]], 32), 0, PEAK - 0.005, z)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.125, 0.134, 0.012, 'y', 32), 0, PEAK + 0.145, z));
  p.anchors.push([0, PEAK, 1.05], [0, PEAK, 3.45]);
}
