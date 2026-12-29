import type { Finish } from '../../../modeling/finishes';
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { finEdge, finShape, sideOf } from '../shapes';

/** Finned cylinders. */
export function cylinders(p: Part): void {
  for (const c of [0, 1]) {
    const S = sideOf(c);
    const add = (k: Finish, ...g: (BufferGeometry | BufferGeometry[])[]) => p.addBank(c, k, ...g);
    const base = Kit.rect(1.3, 1.34, 0.14);
    Kit.hole(base, 0, 0, 0.53);
    add(
      'wrinkle',
      Kit.plan(base, 1.42, 1.5, { bevel: 0.012, curve: 26 }),
      Kit.lathe(
        [
          [0.53, 1.44],
          [0.6, 1.5],
          [0.57, 1.56],
          [0.57, 2.6],
          [0.53, 2.6],
          [0.53, 1.44],
        ],
        48,
      ),
    );
    for (let i = 0; i < 11; i++) {
      const s = 1.59 + i * 0.09;
      const hw = 0.8 + 0.12 * Math.min(1, i / 4);
      const fin = finShape(s, hw, -hw * 0.98, 0.7, S);
      const edge = finEdge(s, hw, -hw * 0.98, 0.7, S);
      Kit.hole(fin, 0, 0, 0.55);
      for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) Kit.hole(fin, x, z, 0.045);
      add('wrinkle', Kit.plan(fin, s - 0.018, s + 0.018, { bevel: 0.005, curve: 10 }));
      add('deck', Kit.plan(edge, s - 0.0115, s + 0.0115, { bevel: 0, curve: 5 }));
    }
    add(
      'liner',
      Kit.lathe(
        [
          [dims.boreR, 1.12],
          [0.52, 1.12],
          [0.52, 1.42],
          [0.53, 1.42],
          [0.53, dims.deckY],
          [dims.boreR, dims.deckY],
          [dims.boreR, 1.12],
        ],
        60,
      ),
    );
    add('deck', Kit.at(Kit.ring(0.53, 0.64, 0.02, 'y', 48), 0, 2.59, 0));
    add('copper', Kit.at(Kit.ring(0.485, 0.64, 0.016, 'y', 48, 0.003), 0, 2.611, 0));
    p.anchors.push([S * 1.14, 2.34, 0]);
  }
}
