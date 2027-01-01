import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Seven main bearing caps, each with two bolts. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.56, 0);
    for (const [x, y] of [[-0.56, -0.22], [-0.5, -0.28], [-0.34, -0.28], [-0.24, -0.43], [0.24, -0.43], [0.34, -0.28], [0.5, -0.28], [0.56, -0.22], [0.56, 0], [0.33, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.33, 0, -Math.PI, true);
    p.add('forged', Kit.at(Kit.ext(s, 0.2, { bevel: 0.014, curve: 10 }), 0, -0.004, z));
    for (const x of [-0.43, 0.43]) {
      p.add('bolt', Kit.boltAt(0.058, 0.09, x, -0.284, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.042, 0.42, 'y', 8, 0), x, 0.18, z));
    }
    p.add('dark', Kit.at(Kit.box(0.05, 0.012, 0.09, 0.002), 0, -0.434, z));
    p.anchors.push([0, -0.3, z]);
  }
}

/** The sixth bearing from the front also holds the crankshaft endways. */
const THRUST = 5;

/** Fourteen half shells, and the collars of the thrust bearing. */
export function mainbearings(p: Part): void {
  const half = (outer: number, inner: number, width: number, upper: boolean) => {
    const s = new Shape();
    const [from, to] = upper ? [0, Math.PI] : [Math.PI, Math.PI * 2];
    s.absarc(0, 0, outer, from, to, false);
    s.absarc(0, 0, inner, to, from, true);
    return Kit.ext(s, width, { bevel: 0, curve: 9 });
  };
  for (const [i, z] of dims.mains.entries()) {
    for (const upper of [true, false]) {
      const y = upper ? 0.002 : -0.004;
      p.add('bronze', Kit.at(half(0.316, 0.303, 0.19, upper), 0, y, z));
      p.add('satin', Kit.at(half(0.329, 0.316, 0.19, upper), 0, y, z));
      // Tab that keeps the shell from turning
      p.add('satin', Kit.at(Kit.box(0.02, 0.03, 0.05, 0.003), upper ? 0.33 : -0.33, y + (upper ? 0.018 : -0.018), z));
      if (i === THRUST) for (const s of [-1, 1]) p.add('copper', Kit.at(half(0.42, 0.335, 0.014, upper), 0, y, z + s * 0.108)); // prettier-ignore
    }
    p.anchors.push([0.32, 0, z]);
  }
}
