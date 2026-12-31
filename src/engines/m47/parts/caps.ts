import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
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
    p.add('iron', Kit.at(Kit.ext(s, 0.19, { bevel: 0.014, curve: 14 }), 0, -0.004, z));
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
      p.add(finish, Kit.at(Kit.ext(half(0.303, 0.334, from), collar ? 0.2 : 0.18, { bevel: 0, curve: 16 }), 0, -0.002, z)); // prettier-ignore
      if (collar) for (const s of [-1, 1]) p.add(finish, Kit.at(Kit.ext(half(0.303, 0.4, from), 0.012, { bevel: 0, curve: 16 }), 0, -0.002, z + s * 0.106)); // prettier-ignore
    }
    // Groove and hole for the oil in the upper shell
    p.add('dark', Kit.at(Kit.cyl(0.024, 0.006, 'y', 10, 0), 0, 0.333, z));
    p.anchors.push([0, 0.32, z]);
  }
}

/** Plate below the caps, bolted to four of them. Its curved ribs leave room for the crankshaft and shed the oil. */
export function stiffener(p: Part): void {
  const bar: Vec2[] = [[-0.78, -0.47], [-0.57, -0.47], [-0.55, -0.512], [-0.35, -0.512], [-0.33, -0.466], [0.33, -0.466], [0.35, -0.512], [0.55, -0.512], [0.57, -0.47], [0.78, -0.47], [0.78, -0.54], [0.6, -0.58], [-0.6, -0.58], [-0.78, -0.54]]; // prettier-ignore
  const foot = dims.mains.slice(1);
  for (const z of foot) {
    p.add('alu', Kit.at(Kit.ext(Kit.poly(bar.toReversed()), 0.12, { bevel: 0.008 }), 0, 0, z));
    for (const x of [-0.2, 0.2]) p.add('zinc', Kit.boltAt(0.045, 0.055, x, -0.582, z, Math.PI));
  }
  const [front, back] = [foot[0] + 0.06, foot[3] - 0.06];
  for (const x of [-0.75, 0.75]) p.add('alu', Kit.at(Kit.box(0.07, 0.07, front - back, 0.012), x, -0.505, (front + back) / 2)); // prettier-ignore
  const trough = new Shape();
  const [from, to] = [Math.PI + 0.66, Math.PI * 2 - 0.66];
  trough.absarc(0, 0, 0.885, from, to, false);
  trough.absarc(0, 0, 0.85, to, from, true);
  for (const z of dims.bores.slice(1)) {
    for (const s of [-1, 1]) p.add('alu', Kit.at(Kit.ext(trough, 0.07, { bevel: 0, curve: 12 }), 0, 0, z + s * 0.2));
    for (const a of [-0.55, -0.18, 0.18, 0.55]) p.add('alu', Kit.at(Kit.box(0.03, 0.05, 0.86, 0.006), Math.sin(a) * 0.88, -Math.cos(a) * 0.88, z, 0, 0, a)); // prettier-ignore
    p.anchors.push([0, -0.85, z]);
  }
}
