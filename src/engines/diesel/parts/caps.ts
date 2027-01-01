import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';

/** Lowest point of a cap, where the stiffening plate is bolted on. */
const CAP_Y = -0.46;
/** The bearing that holds the crankshaft endways, the fourth from the front. */
const THRUST = 3;

/** Five main bearing caps, each held by two long bolts. */
export function caps(p: Part): void {
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.6, 0);
    for (const [x, y] of [[-0.6, -0.34], [-0.55, -0.4], [-0.3, -0.4], [-0.24, CAP_Y], [0.24, CAP_Y], [0.3, -0.4], [0.55, -0.4], [0.6, -0.34], [0.6, 0], [0.339, 0]]) s.lineTo(x, y); // prettier-ignore
    s.absarc(0, 0, 0.339, 0, -Math.PI, true);
    p.add('iron', Kit.at(Kit.ext(s, 0.165, { bevel: 0.014, curve: 14 }), 0, -0.004, z));
    for (const x of [-0.45, 0.45]) {
      p.add('bolt', Kit.boltAt(0.066, 0.09, x, -0.405, z, Math.PI));
      p.add('satin', Kit.at(Kit.cyl(0.05, 0.44, 'y', 12), x, 0.21, z));
    }
    p.anchors.push([0, -0.3, z]);
  }
}

/** Ten half shells around the main journals. Those of one bearing have collars that hold the crankshaft endways. */
export function mainbearings(p: Part): void {
  const half = (r0: number, r1: number, from: number) => {
    const s = new Shape();
    s.absarc(0, 0, r1, from + 0.012, from + Math.PI - 0.012, false);
    s.absarc(0, 0, r0, from + Math.PI - 0.012, from + 0.012, true);
    return s;
  };
  for (const [i, z] of dims.mains.entries()) {
    for (const [from, finish] of [
      [0, 'satin'],
      [Math.PI, 'bronze'],
    ] as const) {
      const collar = i === THRUST;
      p.add(finish, Kit.at(Kit.ext(half(0.303, 0.334, from), collar ? 0.2 : 0.155, { bevel: 0, curve: 16 }), 0, -0.002, z)); // prettier-ignore
      if (collar) for (const s of [-1, 1]) p.add(finish, Kit.at(Kit.ext(half(0.303, 0.4, from), 0.012, { bevel: 0, curve: 16 }), 0, -0.002, z + s * 0.106)); // prettier-ignore
    }
    // Groove and hole for the oil in the upper shell
    p.add('dark', Kit.at(Kit.cyl(0.024, 0.006, 'y', 10, 0), 0, 0.333, z));
    p.anchors.push([0, 0.32, z]);
  }
}

/** Baffle of plastic below the crankshaft. It keeps the oil in the pan from foaming on the turning webs. */
export function baffle(p: Part): void {
  const trough = new Shape();
  const [from, to] = [Math.PI + 0.5, Math.PI * 2 - 0.5];
  trough.absarc(0, 0, 0.92, from, to, false);
  trough.absarc(0, 0, 0.895, to, from, true);
  for (const z of dims.bores.slice(1)) {
    p.add('plastic', Kit.at(Kit.ext(trough, 0.5, { bevel: 0, curve: 8 }), 0, 0, z));
    for (const a of [-0.6, 0, 0.6]) p.add('plastic', Kit.at(Kit.box(0.025, 0.05, 0.5, 0.006), Math.sin(a) * 0.935, -Math.cos(a) * 0.935, z, 0, 0, a)); // prettier-ignore
    for (const s of [-1, 1]) p.add('plastic', Kit.at(Kit.ext(trough, 0.03, { bevel: 0, curve: 8 }), 0, -0.02, z + s * 0.25)); // prettier-ignore
    p.anchors.push([0, -0.9, z]);
  }
  // Rails that join the troughs, with feet on the bearing caps
  for (const x of [-0.815, 0.815]) p.add('plastic', Kit.at(Kit.box(0.08, 0.04, 2.3, 0.01), x, -0.45, -0.44));
  for (const z of [0, -0.88]) {
    p.add('plastic', Kit.at(Kit.box(1.56, 0.03, 0.14, 0.008), 0, -0.475, z));
    for (const x of [-0.16, 0.16]) p.add('zinc', Kit.boltAt(0.04, 0.05, x, -0.492, z, Math.PI));
  }
}
