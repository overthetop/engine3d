import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { headBoltZ } from '../shapes';

/** Head gasket. */
export function gasket(p: Part): void {
  const sheet = (inset: number, r: number) => {
    const s = Kit.rect(1.24 - inset, 4.44 - inset, 0.08);
    dims.bores.forEach((z) => Kit.hole(s, 0, z, r));
    for (const z of dims.mains)
      for (const x of [-1, 1]) {
        Kit.hole(s, x * 0.5, headBoltZ(z), 0.05);
        if (Math.abs(z) < 2) {
          Kit.hole(s, x * 0.14, z, 0.032);
          Kit.hole(s, x * 0.32, z, 0.028);
        }
      }
    return s;
  };
  p.add('gloss', Kit.plan(sheet(0, 0.425), 2.4515, 2.4685, { bevel: 0, curve: 22 }));
  for (const z of dims.bores) p.add('copper', Kit.at(Kit.ring(0.41, 0.442, 0.0186, 'y', 56, 0.002), 0, 2.46, z));
  p.add('satin', Kit.at(Kit.box(0.16, 0.016, 0.24, 0.003), 0.68, 2.46, 1.85));
  for (let i = 0; i < 3; i++) p.add('dark', Kit.at(Kit.cyl(0.018, 0.0175, 'y', 12, 0), 0.71, 2.46, 1.78 + i * 0.065));
  p.anchors.push([0.5, 2.46, 1.97], [-0.5, 2.46, 1.97], [0.5, 2.46, -1.97], [-0.5, 2.46, -1.97]);
}
