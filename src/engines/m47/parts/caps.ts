import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Lowest point of a cap, where the feet of the balance shafts rest. */
export const CAP_Y = -0.46;

/** Five main bearing caps, each held by two long bolts. */
export function caps(p: Part): void {
  for (const [i, z] of dims.mains.entries()) {
    const s = new Shape();
    s.moveTo(-0.6, 0);
    for (const [x, y] of [[-0.6, -0.34], [-0.55, -0.4], [-0.3, -0.4], [-0.24, CAP_Y], [0.24, CAP_Y], [0.3, -0.4], [0.55, -0.4], [0.6, -0.34], [0.6, 0], [0.335, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.335, 0, -Math.PI, true);
    p.add('iron', Kit.at(Kit.ext(s, 0.19, { bevel: 0.014, curve: 14 }), 0, -0.004, z));
    const shell = new Shape();
    shell.absarc(0, 0, 0.337, Math.PI, Math.PI * 2, false);
    shell.absarc(0, 0, 0.303, Math.PI * 2, Math.PI, true);
    p.add('bronze', Kit.at(Kit.ext(shell, 0.18, { bevel: 0, curve: 16 }), 0, -0.004, z));
    // The middle bearing holds the crankshaft endways
    if (i === 2) for (const side of [-1, 1]) p.add('copper', Kit.at(Kit.ext(thrust(), 0.012, { bevel: 0, curve: 14 }), 0, -0.004, z + side * 0.101)); // prettier-ignore
    for (const x of [-0.45, 0.45]) {
      p.add('bolt', Kit.boltAt(0.066, 0.09, x, -0.405, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.05, 0.44, 'y', 12), x, 0.21, z));
    }
    p.anchors.push([0, -0.3, z]);
  }
}

function thrust(): Shape {
  const s = new Shape();
  s.absarc(0, 0, 0.42, Math.PI, Math.PI * 2, false);
  s.absarc(0, 0, 0.34, Math.PI * 2, Math.PI, true);
  return s;
}
