import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Seven main bearing caps, each held by two bolts from below and one from either side. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.62, -0.004);
    s.lineTo(-0.62, -0.3);
    s.lineTo(-0.46, -0.52);
    s.lineTo(0.46, -0.52);
    s.lineTo(0.62, -0.3);
    s.lineTo(0.62, -0.004);
    s.lineTo(0.3, -0.004);
    s.absarc(0, 0, 0.3, 0, -Math.PI, true);
    p.add('forged', Kit.at(Kit.ext(s, 0.22, { bevel: 0.014, curve: 14 }), 0, 0, z));
    const shell = new Shape();
    shell.absarc(0, 0, 0.301, Math.PI, Math.PI * 2, false);
    shell.absarc(0, 0, 0.274, Math.PI * 2, Math.PI, true);
    p.add('bronze', Kit.at(Kit.ext(shell, 0.2, { bevel: 0, curve: 18 }), 0, 0, z));
    for (const x of [-0.43, 0.43]) {
      p.add('bolt', Kit.at(Kit.hex(0.062, 0.08), x, -0.555, z), Kit.at(Kit.cyl(0.035, 0.5, 'y', 10, 0), x, -0.22, z));
      p.add('steel', Kit.at(Kit.cyl(0.08, 0.016, 'y', 14, 0), x, -0.52, z));
      p.add('bolt', Kit.at(Kit.cyl(0.028, 0.34, 'x', 10, 0), x * 1.75, -0.15, z));
    }
    p.add('dark', Kit.at(Kit.cyl(0.018, 0.004, 'z', 10, 0), 0, -0.42, z + 0.111));
    p.anchors.push([0, -0.5, z]);
  }
}
