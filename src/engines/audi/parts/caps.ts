import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Five main bearing caps. Each is held by two bolts from below and one from either side. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.84, 0);
    for (const [x, y] of [[-0.84, -0.44], [-0.62, -0.48], [-0.36, -0.4], [-0.22, -0.4], [0.22, -0.4], [0.36, -0.4], [0.62, -0.48], [0.84, -0.44], [0.84, 0], [0.292, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.292, 0, -Math.PI, true);
    for (const x of [-0.64, 0.64]) Kit.hole(s, x, -0.13, 0.08);
    p.add('iron', Kit.at(Kit.ext(s, 0.18, { bevel: 0.014, curve: 14 }), 0, -0.004, z));
    for (const x of [-0.42, 0.42]) {
      p.add('bolt', Kit.boltAt(0.062, 0.09, x, -0.41, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.045, 0.4, 'y', 12), x, 0.19, z));
    }
    // Threads for the bolts from the side, and for the oil pan that ties the caps together
    for (const x of [-1, 1]) p.add('dark', Kit.at(Kit.cyl(0.035, 0.006, 'x', 12, 0), x * 0.842, -0.33, z));
    p.anchors.push([0, -0.3, z]);
  }
}

/** Ten half shells, and the washers at the middle bearing that hold the crankshaft endways. */
export function mainbearings(p: Part): void {
  const half = (from: number, inner: number, outer: number) => {
    const s = new Shape();
    s.absarc(0, 0, outer, from, from + Math.PI, false);
    s.absarc(0, 0, inner, from + Math.PI, from, true);
    return s;
  };
  for (const [i, z] of dims.mains.entries()) {
    for (const from of [0, Math.PI]) {
      const dy = from ? -0.004 : 0;
      p.add('bronze', Kit.at(Kit.ext(half(from, 0.263, 0.292), 0.17, { bevel: 0, curve: 18 }), 0, dy, z));
      if (i === 2) for (const side of [-1, 1]) p.add('copper', Kit.at(Kit.ext(half(from, 0.3, 0.38), 0.014, { bevel: 0, curve: 14 }), 0, dy, z + side * 0.097)); // prettier-ignore
    }
    // Groove in the upper shell that hands the oil on to the crankshaft
    p.add('dark', Kit.at(Kit.ext(half(0, 0.2622, 0.264), 0.03, { bevel: 0, curve: 18 }), 0, 0, z));
    p.anchors.push([0, -0.28, z]);
  }
}
