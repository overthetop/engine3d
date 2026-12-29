import type { Finish } from '../../../modeling/finishes';
import { Path, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { finEdge, finShape, sideOf } from '../shapes';

/** Cylinder heads. */
export function heads(p: Part): void {
  const y0 = dims.headY;
  for (const c of [0, 1]) {
    const S = sideOf(c);
    const add = (k: Finish, ...g: (BufferGeometry | BufferGeometry[])[]) => p.addBank(c, k, ...g);
    const slab = Kit.rect(1.26, 1.22, 0.2);
    const ch = Kit.rectPath(0.93, 0.5, 0.245, 0, 0);
    slab.holes.push(new Path(ch.getPoints(10).reverse())); // bathtub chamber
    add('alu', Kit.plan(slab, y0, dims.seatY, { bevel: 0.006, curve: 12 }));
    const roof = Kit.rect(1.26, 1.22, 0.2);
    for (const x of [-1, 1]) Kit.hole(roof, x * dims.valveX, 0, 0.05);
    add('wrinkle', Kit.plan(roof, dims.seatY + 0.004, 3.3, { bevel: 0.01, curve: 12 }));
    add('bowl', Kit.at(Kit.box(0.92, 0.004, 0.49, 0.001), 0, dims.seatY + 0.003, 0));
    for (const [x, r] of [
      [-S, 0.225],
      [S, 0.19],
    ])
      add('satin', Kit.at(Kit.ring(r - 0.03, r + 0.012, 0.02, 'y', 32, 0.003), x * dims.valveX, dims.seatY + 0.002, 0));
    for (let i = 0; i < 7; i++) {
      const s = 2.68 + i * 0.092;
      const hw = 0.92 - i * 0.012;
      const z1 = 0.62;
      const fin = finShape(s, hw, -hw * 0.96, z1, S);
      const edge = finEdge(s, hw, -hw * 0.96, z1, S);
      fin.holes.push(Kit.rectPath(1.2, 1.16, 0.2, 0, 0));
      add('wrinkle', Kit.plan(fin, s - 0.018, s + 0.018, { bevel: 0.005, curve: 6 }));
      add('deck', Kit.plan(edge, s - 0.0115, s + 0.0115, { bevel: 0, curve: 5 }));
    }
    add('polish', Kit.plan(Kit.rect(1.32, 1.36, 0.16, 0, -0.16), 3.3, 3.34, { bevel: 0.01 }));
    // Ports: exhaust faces away from the V, intake faces into it
    add(
      'alu',
      Kit.at(Kit.ring(0.17, 0.25, 0.34, 'x', 36), S * 0.78, 2.96, 0),
      Kit.at(Kit.ring(0.16, 0.24, 0.18, 'x', 36), -S * 0.68, 2.96, 0),
    );
    add(
      'dark',
      Kit.at(Kit.cyl(0.172, 0.01, 'x', 28, 0), S * 0.9, 2.96, 0),
      Kit.at(Kit.cyl(0.162, 0.01, 'x', 28, 0), -S * 0.745, 2.96, 0),
    );
    for (const z of [-0.3, 0.3]) add('zinc', Kit.at(Kit.cyl(0.026, 0.24, 'x', 12), S * 0.98, 2.96, z));
    add('alu', Kit.at(Kit.cyl(0.13, 0.3, 'y', 24), 0, 3.0, -0.6, 0.98));
    p.anchors.push([S * 1.15, 2.36, 0]);
  }
}
