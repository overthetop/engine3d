import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { gearCase } from '../shapes';

/** Valve cover. */
export function cover(p: Part): void {
  const L = 2.2;
  const y0 = 3.382;
  const flange = Kit.rect(1.27, L * 2 + 0.06, 0.1);
  flange.holes.push(Kit.rectPath(1.04, L * 2 - 0.2, 0.06, 0, 0));
  p.add('alu', Kit.plan(flange, y0, y0 + 0.045, { bevel: 0.01 }));
  const wall = Kit.rect(1.14, L * 2 - 0.08, 0.12);
  wall.holes.push(Kit.rectPath(1.04, L * 2 - 0.18, 0.08, 0, 0));
  p.add('alu', Kit.plan(wall, y0 + 0.02, 3.69, { bevel: 0 }));
  const top = Kit.rect(1.14, L * 2 - 0.08, 0.12);
  for (const z of dims.bores) Kit.hole(top, 0, z, 0.128);
  p.add('alu', Kit.plan(top, 3.66, 3.735, { bevel: 0.035, curve: 16, round: 3 }));
  for (const z of dims.bores) {
    // injector wells with rubber seals
    p.add('alu', Kit.at(Kit.ring(0.124, 0.165, 0.1, 'y', 32), 0, 3.745, z));
    p.add('rubber', Kit.at(Kit.ring(0.094, 0.128, 0.05, 'y', 28), 0, 3.775, z));
  }
  // Long cast ribs over each cam, interrupted at the bolts
  for (const x of [-0.42, -0.32, 0.32, 0.42])
    for (const z of [-1.5, -0.5, 0.5, 1.5])
      if (!(x < 0 && z === 1.5)) p.add('alu', Kit.at(Kit.box(0.028, 0.03, 0.76, 0.008), x, 3.745, z));
  for (const x of [-0.6, 0.6])
    for (let i = 0; i < 7; i++) {
      const z = -2.1 + i * 0.7;
      p.add('alu', Kit.at(Kit.cyl(0.052, 0.07, 'y', 16), x * 0.985, y0 + 0.035, z));
      p.add(
        'zinc',
        Kit.bolt(0.03, 0.04).map((g) => Kit.at(g, x * 0.985, y0 + 0.07, z)),
      );
    }
  // Cam gear bulge
  p.add('alu', Kit.at(Kit.ext(gearCase(true), 0.2, { bevel: 0.02 }), 0, 0, 2.295));
  // Oil filler cap, breather, vacuum port
  p.add(
    'plastic',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.13, 0],
          [0.13, 0.05],
          [0.15, 0.06],
          [0.15, 0.13],
          [0.13, 0.15],
          [0, 0.155],
        ],
        32,
      ),
      -0.36,
      3.735,
      1.5,
    ),
    Kit.at(Kit.box(0.2, 0.05, 0.036), -0.36, 3.905, 1.5),
  );
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    p.add(
      'plastic',
      Kit.at(Kit.cyl(0.014, 0.075, 'y', 8, 0), -0.36 + Math.cos(a) * 0.15, 3.832, 1.5 + Math.sin(a) * 0.15),
    );
  }
  p.add('plastic', Kit.at(Kit.box(0.22, 0.13, 0.62, 0.03), -0.38, 3.8, -1.0));
  p.add(
    'rubber',
    Kit.tube(
      [
        [-0.38, 3.8, -1.28],
        [-0.4, 3.84, -1.5],
        [-0.42, 3.9, -1.72],
        [-0.38, 3.92, -1.96],
      ],
      0.055,
      26,
      14,
    ),
  );
  p.add('zinc', Kit.at(Kit.ring(0.054, 0.066, 0.03, 'z', 24), -0.385, 3.812, -1.36, -0.2));
  p.label('DOHC 16V', 0.72, 0.16, [0.37, 3.7375, 0.98, -Math.PI / 2, 0, Math.PI / 2], { color: '#e8ecf0' });
  p.label(['OIL'], 0.12, 0.05, [-0.27, 3.8935, 1.5, -Math.PI / 2, 0, Math.PI / 2], {
    color: '#e9b31f',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([-0.6, y0, 2.1], [0.6, y0, 2.1], [0.6, y0, -2.1], [-0.6, y0, -2.1]);
}
