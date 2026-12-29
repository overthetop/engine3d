import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { sideOf } from '../shapes';

/** Rocker covers. */
export function rockercovers(p: Part): void {
  for (const c of [0, 1]) {
    const S = sideOf(c);
    const add = (k: Finish, ...g: (BufferGeometry | BufferGeometry[])[]) => p.addBank(c, k, ...g);
    const wall = (w: number, d: number, r: number, y0: number, y1: number, key: Finish) => {
      const s = Kit.rect(w, d, r, 0, -0.18);
      s.holes.push(Kit.rectPath(w - 0.1, d - 0.1, r - 0.04, 0, -0.18));
      add(key, Kit.plan(s, y0, y1, { bevel: 0.012 }));
    };
    wall(1.28, 1.36, 0.17, 3.342, 3.46, 'polish');
    wall(1.3, 1.38, 0.18, 3.468, 3.56, 'chrome');
    add(
      'dark',
      Kit.plan(
        (() => {
          const s = Kit.rect(1.27, 1.35, 0.17, 0, -0.18);
          s.holes.push(Kit.rectPath(1.18, 1.26, 0.14, 0, -0.18));
          return s;
        })(),
        3.455,
        3.472,
        { bevel: 0 },
      ),
    );
    const ring = (y: number, w: number, d: number, r: number) => ({ y, w, d, r, z: 0.18 });
    add(
      'chrome',
      Kit.crease(
        Kit.loft(
          [
            ring(3.56, 1.3, 1.38, 0.18),
            ring(3.66, 1.29, 1.37, 0.18),
            ring(3.71, 1.25, 1.33, 0.18),
            ring(3.745, 1.17, 1.25, 0.18),
            ring(3.765, 1.04, 1.12, 0.17),
            ring(3.775, 0.86, 0.94, 0.16),
          ],
          { capBottom: false, seg: 8 },
        ),
        0.7,
      ),
    );
    for (const x of [-0.18, 0, 0.18]) add('gloss', Kit.at(Kit.box(0.05, 0.022, 0.72, 0.008), x, 3.778, 0.18));
    for (const x of [-0.5, 0.5])
      for (const z of [-0.36, 0.72])
        add(
          'chrome',
          Kit.at(
            Kit.lathe(
              [
                [0, 0],
                [0.055, 0],
                [0.055, 0.06],
                [0.045, 0.075],
                [0, 0.085],
              ],
              24,
            ),
            x,
            3.725,
            z,
          ),
        );
    p.anchors.push([S * 1.5, 3.05, 0.18]);
  }
}
