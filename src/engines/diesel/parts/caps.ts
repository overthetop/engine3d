import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Main bearing caps. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.46, 0);
    s.lineTo(-0.46, -0.2);
    s.lineTo(-0.4, -0.26);
    s.lineTo(-0.25, -0.26);
    s.lineTo(-0.17, -0.36);
    s.lineTo(0.17, -0.36);
    s.lineTo(0.25, -0.26);
    s.lineTo(0.4, -0.26);
    s.lineTo(0.46, -0.2);
    s.lineTo(0.46, 0);
    s.lineTo(0.24, 0);
    s.absarc(0, 0, 0.24, 0, -Math.PI, true);
    p.add('forged', Kit.at(Kit.ext(s, 0.22, { bevel: 0.016, curve: 20 }), 0, -0.004, z));
    const sh = new Shape();
    sh.absarc(0, 0, 0.242, Math.PI, Math.PI * 2, false);
    sh.absarc(0, 0, 0.215, Math.PI * 2, Math.PI, true);
    p.add('bronze', Kit.at(Kit.ext(sh, 0.2, { bevel: 0, curve: 18 }), 0, -0.004, z));
    for (const x of [-0.345, 0.345]) {
      p.add(
        'bolt',
        Kit.bolt(0.058, 0.085).map((g) => Kit.at(g, x, -0.264, z, Math.PI)),
      );
      p.add('satin', Kit.at(Kit.cyl(0.042, 0.42, 'y', 14), x, 0.2, z));
    }
    p.anchors.push([0, -0.24, z]);
  }
}
