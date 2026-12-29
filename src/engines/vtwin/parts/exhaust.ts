import type { Vec3 } from '../../../types';
import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import { inBank } from '../shapes';
import type { Part } from '../../../modeling/part';

/** Exhaust pipes. */
export function exhaust(p: Part): void {
  const a = (dims.bankDeg * Math.PI) / 180;
  const port = (S: 1 | -1, t = 0.92): Vec3 => [...inBank(2.96, t, S), 0];
  const F = port(1);
  const B = port(-1);
  const F2 = port(1, 1.12);
  const B2 = port(-1, 1.12);
  const pipe = (pts: readonly Vec3[], x1: number) => {
    // first stretch tinted, then chrome, muffler and slash-cut tip
    const c = new CatmullRomCurve3(
      pts.map((q) => new Vector3(...q)),
      false,
      'centripetal',
    );
    const P = c.getSpacedPoints(80);
    const sub = (i: number, j: number) =>
      new TubeGeometry(new CatmullRomCurve3(P.slice(i, j + 1)), (j - i) * 2, 0.15, 28).toNonIndexed();
    p.add('blued', sub(0, 13));
    p.add('chrome', sub(13, 80));
    const e = pts[pts.length - 1];
    const L = e[0] - x1;
    p.add(
      'chrome',
      Kit.at(
        Kit.lathe(
          [
            [0.1, 0],
            [0.155, 0],
            [0.165, 0.06],
            [0.215, 0.22],
            [0.215, L - 0.06],
            [0.205, L],
            [0.18, L],
            [0.18, L - 0.2],
            [0.1, L - 0.2],
          ],
          44,
        ).rotateZ(Math.PI / 2),
        e[0],
        e[1],
        e[2],
      ),
    );
    p.add('dark', Kit.at(Kit.cyl(0.179, 0.01, 'x', 32, 0), x1 + 0.12, e[1], e[2]));
    p.add(
      'chrome',
      Kit.at(Kit.ring(0.21, 0.232, 0.05, 'x', 44), e[0] - 0.3, e[1], e[2]),
      Kit.at(Kit.ring(0.21, 0.232, 0.05, 'x', 44), x1 + 0.35, e[1], e[2]),
    );
    for (let i = 0; i < Math.floor((L - 1.1) / 0.14); i++)
      p.add(
        'gloss',
        Kit.at(Kit.box(0.09, 0.014, 0.05, 0.004), e[0] - 0.62 - i * 0.14, e[1], e[2] + 0.214, Math.PI / 2, 0, 0),
      );
  };
  pipe(
    [
      F,
      F2,
      [2.62, 1.98, 0.12],
      [2.72, 1.4, 0.42],
      [2.42, 0.62, 1.05],
      [1.95, -0.1, 1.55],
      [1.3, -0.58, 1.78],
      [0.5, -0.72, 1.8],
      [-0.7, -0.74, 1.8],
    ],
    -3.1,
  );
  pipe(
    [
      B,
      B2,
      [-2.58, 1.95, 0.16],
      [-2.72, 1.5, 0.5],
      [-2.55, 0.9, 1.1],
      [-2.42, 0.45, 1.5],
      [-2.55, -0.02, 1.74],
      [-2.8, -0.24, 1.8],
    ],
    -4.3,
  );
  for (const [S, q] of [
    [1, F],
    [-1, B],
  ] as const) {
    p.add('chrome', Kit.at(Kit.ring(0.15, 0.24, 0.05, 'x', 40), q[0] + S * 0.05, q[1] - 0.02, 0, 0, 0, -S * a));
    p.add(
      'chrome',
      Kit.at(
        Kit.at(Kit.ext(Kit.rect(0.76, 0.2, 0.09), 0.035).rotateY(Math.PI / 2)),
        q[0] + S * 0.07,
        q[1] - 0.03,
        0,
        0,
        0,
        -S * a,
      ),
    );
    for (const z of [-0.3, 0.3])
      p.add('zinc', Kit.at(Kit.cyl(0.045, 0.05, 'x', 6), q[0] + S * 0.1, q[1] - 0.045, z, 0, 0, -S * a));
  }
  p.add(
    'gloss',
    Kit.at(Kit.box(0.5, 0.1, 0.05), -1.55, -0.74, 1.58),
    Kit.at(Kit.box(0.08, 0.5, 0.05), -1.55, -0.52, 1.56),
  );
  p.anchors.push([2.12, 2.26, 0], [-2.12, 2.26, 0]);
}
