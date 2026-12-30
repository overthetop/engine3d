import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

const Y = 2.18;

/** Charge-air cooler: coolant in flat tubes takes the heat out of the compressed air. */
export function cooler(p: Part): void {
  p.add('aluDark', Kit.at(Kit.box(1.0, 0.7, 4.5, 0.02), 0, Y, 0));
  for (let i = 0; i < 46; i++) p.add('alu', Kit.at(Kit.box(1.08, 0.76, 0.03, 0.006), 0, Y, -2.16 + i * 0.096));
  for (const y of [-0.39, 0.39]) p.add('satin', Kit.at(Kit.box(1.12, 0.035, 4.56, 0.01), 0, Y + y, 0));
  for (const f of [1, -1]) {
    const tank = Kit.loft(
      [
        { y: 0, w: 1.16, d: 0.84, r: 0.1 },
        { y: 0.12, w: 1.14, d: 0.82, r: 0.12 },
        { y: 0.34, w: 1.02, d: 0.62, r: 0.2 },
        { y: 0.42, w: 0.84, d: 0.44, r: 0.18 },
      ],
      { seg: 6 },
    );
    p.add('alu', Kit.at(tank, 0, Y, f * 2.27, (f * Math.PI) / 2));
    p.add('satin', Kit.at(Kit.box(1.2, 0.88, 0.05, 0.012), 0, Y, f * 2.27));
    for (const x of [-0.56, -0.28, 0, 0.28, 0.56])
      for (const y of [-0.4, 0.4]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.035, 'z'), x, Y + y, f * 2.31));
    // Coolant connections on top
    p.add('satin', Kit.at(Kit.cyl(0.085, 0.16, 'y', 20), f * 0.3, Y + 0.47, f * 1.75));
    p.add('rubber', Kit.at(Kit.ring(0.084, 0.108, 0.1, 'y', 20), f * 0.3, Y + 0.56, f * 1.75));
  }
  p.add(
    'rubber',
    Kit.tube([[0.3, Y + 0.58, 1.75], [0.3, Y + 0.74, 1.82], [0.24, Y + 0.8, 2.1], [0.1, Y + 0.72, 2.5], [0, Y + 0.42, 2.8]], 0.085, 30, 16), // prettier-ignore
  );
  for (const z of [-1.5, 1.5])
    for (const x of [-1, 1]) {
      p.add('forged', Kit.at(Kit.box(0.05, 0.6, 0.2, 0.012), x * 0.5, Y - 0.62, z, 0, 0, x * -0.24));
    }
  // Lifting eyes
  for (const z of [-1.0, 1.0]) p.add('zinc', Kit.at(Kit.torus(0.09, 0.026, 'x', 24, 8), 0, Y + 0.47, z));
  p.label(['CHARGE AIR', 'MAX 3 BAR'], 0.62, 0.22, [0, Y + 0.41, 0, -Math.PI / 2, 0, Math.PI / 2], { background: '#c9a227', color: '#1a1a16', metalness: 0.2, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([0, Y + 0.4, 1.4], [0, Y + 0.4, -1.4]);
}
