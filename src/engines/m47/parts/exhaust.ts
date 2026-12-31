import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { HEAD_W, LOG, PORT_Y, SCROLL, TURBO } from '../shapes';
import { STUDS } from './head';

/** Joint of the manifold with the turbocharger. */
export const FLANGE_Y = TURBO.y + 0.45;

/** Cast manifold that gathers the exhaust of all four cylinders for the turbocharger below it. */
export function exhaust(p: Part): void {
  const { x, y, down } = LOG;
  p.add(
    'heat',
    Kit.tube(
      [
        [x, y, 1.5],
        [x, y, 0.75],
        [x, y, 0],
        [x, y, -0.75],
        [x, y, -1.4],
      ],
      0.17,
      40,
      22,
    ),
  );
  for (const end of [1.5, -1.4]) p.add('heat', Kit.at(Kit.cyl(0.171, 0.05, 'z', 28), x, y, end));
  for (const z of dims.bores) {
    const flange = Kit.rect(0.46, 0.52, 0.12);
    p.add('heat', Kit.at(Kit.ext(flange, 0.07, { bevel: 0.012 }).rotateY(Math.PI / 2), -HEAD_W - 0.085, PORT_Y, z));
    p.add('satin', Kit.at(Kit.ext(Kit.rect(0.48, 0.54, 0.12), 0.01, { bevel: 0 }).rotateY(Math.PI / 2), -HEAD_W - 0.045, PORT_Y, z)); // prettier-ignore
    const lean = Math.sign(down - z) * 0.1;
    p.add('heat', Kit.tube([[-HEAD_W - 0.08, PORT_Y, z], [-HEAD_W - 0.16, PORT_Y + 0.02, z + lean * 0.3], [x + 0.02, y, z + lean]], 0.155, 12, 20)); // prettier-ignore
  }
  for (const [sy, z] of STUDS) p.add('copper', Kit.at(Kit.hex(0.046, 0.055, 'x'), -HEAD_W - 0.145, sy, z));
  // Bellows, because the hot casting grows more than the head
  for (const z of [0.86, -0.86]) for (let i = 0; i < 4; i++) p.add('heat', Kit.at(Kit.torus(0.172, 0.02, 'z', 30, 8), x, y, z - 0.06 + i * 0.04)); // prettier-ignore
  // Neck and flange of the turbocharger
  const neck = TURBO.x + SCROLL;
  p.add(
    'heat',
    Kit.tube(
      [
        [x, y, down],
        [(x + neck) / 2, y - 0.1, down],
        [neck, FLANGE_Y + 0.03, down],
      ],
      0.18,
      12,
      24,
    ),
  );
  p.add('heat', Kit.at(Kit.box(0.52, 0.06, 0.46, 0.016), neck, FLANGE_Y + 0.03, down));
  for (const [dx, dz] of [[-0.2, -0.17], [0.2, -0.17], [-0.2, 0.17], [0.2, 0.17]]) p.add('copper', Kit.at(Kit.hex(0.042, 0.05), neck + dx, FLANGE_Y + 0.085, down + dz)); // prettier-ignore
  p.anchors.push(...dims.bores.map((z) => [x, y, z] as const));
}
