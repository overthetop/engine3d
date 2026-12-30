import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Seven main bearing caps with their shells and bolts. */
export function caps(p: Part): void {
  for (const [i, z] of dims.mains.entries()) {
    const s = new Shape();
    s.moveTo(-0.56, 0);
    for (const [x, y] of [[-0.56, -0.22], [-0.5, -0.28], [-0.34, -0.28], [-0.24, -0.43], [0.24, -0.43], [0.34, -0.28], [0.5, -0.28], [0.56, -0.22], [0.56, 0], [0.33, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.33, 0, -Math.PI, true);
    p.add('forged', Kit.at(Kit.ext(s, 0.2, { bevel: 0.014, curve: 10 }), 0, -0.004, z));
    const shell = new Shape();
    shell.absarc(0, 0, 0.332, Math.PI, Math.PI * 2, false);
    shell.absarc(0, 0, 0.303, Math.PI * 2, Math.PI, true);
    p.add('bronze', Kit.at(Kit.ext(shell, 0.19, { bevel: 0, curve: 14 }), 0, -0.004, z));
    // The thrust bearing beside the sixth main holds the crankshaft endways
    if (i === 5) for (const side of [-1, 1]) p.add('copper', Kit.at(Kit.ext(thrust(), 0.014, { bevel: 0, curve: 14 }), 0, -0.004, z + side * 0.108)); // prettier-ignore
    for (const x of [-0.43, 0.43]) {
      p.add('bolt', Kit.boltAt(0.058, 0.09, x, -0.284, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.042, 0.42, 'y', 12), x, 0.18, z));
    }
    p.add('dark', Kit.at(Kit.box(0.05, 0.012, 0.09, 0.002), 0, -0.434, z));
    p.anchors.push([0, -0.3, z]);
  }
}

function thrust(): Shape {
  const s = new Shape();
  s.absarc(0, 0, 0.42, Math.PI, Math.PI * 2, false);
  s.absarc(0, 0, 0.335, Math.PI * 2, Math.PI, true);
  return s;
}
