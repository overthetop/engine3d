import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { nuts } from '../shapes';

const above = (r: number, n = 20): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

/** Main bearing caps with four hydraulically tightened studs each, and the thrust bearing. */
export function mains(p: Part): void {
  for (const z of dims.mains) {
    const cap = Kit.poly([
      ...above(0.262).reverse(),
      [0.4, 0.004],
      [0.4, 0.2],
      [0.24, 0.33],
      [0.12, 0.39],
      [-0.12, 0.39],
      [-0.24, 0.33],
      [-0.4, 0.2],
      [-0.4, 0.004],
    ]);
    p.add('forged', Kit.at(Kit.ext(cap, 0.18, { bevel: 0.012, crease: 0.4 }), 0, 0, z));
    const shell = Kit.poly([...above(0.264), ...above(0.238).reverse()]);
    p.add('ringB', Kit.at(Kit.ext(shell, 0.19, { bevel: 0, crease: 0.4 }), 0, 0.002, z));
    const studs = [-1, 1].flatMap((x) => [-1, 1].map((s) => [x * 0.345, 0.225, z + s * 0.045] as const));
    p.add('bolt', nuts(0.032, studs, [0, 1, 0], 0.06));
    p.add(
      'satin',
      studs.map(([x, , zz]) => Kit.at(Kit.cyl(0.018, 0.12, 'y', 10), x, 0.33, zz)),
    );
    p.add('copper', Kit.tube([[0, 0.38, z], [0, 0.46, z], [0.12, 0.5, z], [0.4, 0.5, z]], 0.016, 14, 8)); // prettier-ignore
    p.anchors.push([0, 0.39, z]);
  }
  // Thrust bearing: segments on both sides of the collar take the push of the propeller
  const cover = Kit.poly([...above(0.56, 28), ...above(0.5, 28).reverse()]);
  p.add('enamel', Kit.at(Kit.ext(cover, 0.34, { bevel: 0.01, crease: 0.4 }), 0, 0.004, -2.64));
  for (const s of [-1, 1]) {
    const cheek = Kit.poly([...above(0.52, 24), ...above(0.27, 24).reverse()]);
    p.add('enamel', Kit.at(Kit.ext(cheek, 0.02, { bevel: 0, crease: 0.4 }), 0, 0.004, -2.64 + s * 0.158));
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) / 6) * Math.PI;
      const pad = Kit.poly([
        [0.26, -0.06],
        [0.42, -0.1],
        [0.42, 0.1],
        [0.26, 0.06],
      ]);
      p.add('ringB', Kit.at(Kit.ext(pad, 0.05, { bevel: 0.006 }).rotateZ(a), 0, 0, -2.64 + s * 0.08));
    }
  }
}
