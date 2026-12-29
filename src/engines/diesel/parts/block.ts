import type { Vec2 } from '../../../types';
import { Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { headBoltZ } from '../shapes';

/** Block and liners. */
export function block(p: Part, moving: DieselMoving): void {
  const B = dims.bores,
    hw = 0.62,
    L = 2.22;
  // Upper block: siamese barrel outline with four bores
  const side: Vec2[] = [];
  for (let i = 0; i <= 72; i++) {
    const z = -L + (2 * L * i) / 72;
    let x = 0.5;
    for (const c of B) {
      const d = Math.abs(z - c);
      if (d < 0.59) x = Math.max(x, Math.sqrt(0.59 * 0.59 - d * d));
    }
    side.push([x, z]);
  }
  const barrel = Kit.poly([...side, ...side.map(([x, z]): Vec2 => [-x, z]).reverse()]);
  B.forEach((z) => Kit.hole(barrel, 0, z, 0.43));
  p.add('iron', Kit.plan(barrel, 0.95, 2.32, { bevel: 0, curve: 20, crease: 0.5 }));
  // Deck flange, then a bright machined face with bolt and coolant holes
  const deck = Kit.rect(hw * 2, L * 2, 0.08);
  B.forEach((z) => Kit.hole(deck, 0, z, 0.43));
  p.add('iron', Kit.plan(deck, 2.29, 2.435, { bevel: 0.012, curve: 20 }));
  const face = Kit.rect(hw * 2 - 0.03, L * 2 - 0.03, 0.07);
  B.forEach((z) => Kit.hole(face, 0, z, 0.435));
  for (const z of dims.mains)
    for (const s of [-1, 1]) {
      const zz = headBoltZ(z);
      Kit.hole(face, s * 0.5, zz, 0.042);
      if (Math.abs(z) < 2)
        p.add(
          'dark',
          Kit.at(Kit.cyl(0.028, 0.004, 'y', 12, 0), s * 0.14, 2.452, z + 0.0),
          Kit.at(Kit.cyl(0.024, 0.004, 'y', 12, 0), s * 0.32, 2.452, z),
        );
    }
  p.add('deck', Kit.plan(face, 2.435, 2.45, { bevel: 0, curve: 24 }));
  // Crankcase: hollow skirt plus five bulkheads with half-round bearing saddles
  // Split between bores so rods have clearance through the crankcase roof
  p.add('iron', Kit.ext(skirtSide(1), L * 2, { bevel: 0.012 }), Kit.ext(skirtSide(-1), L * 2, { bevel: 0.012 }));
  for (const z of dims.mains) {
    const s = Kit.poly([
      [-0.84, 0.56],
      [-0.84, 0],
      [-0.24, 0],
    ]);
    s.absarc(0, 0, 0.24, Math.PI, 0, true);
    s.lineTo(0.84, 0);
    s.lineTo(0.84, 0.56);
    s.lineTo(0.5, 0.97);
    s.lineTo(-0.5, 0.97);
    const end = Math.abs(z) === 2;
    p.add('iron', Kit.at(Kit.ext(s, end ? 0.3 : 0.24), 0, 0, end ? z * 1.035 : z));
    const sh = new Shape();
    sh.absarc(0, 0, 0.242, 0, Math.PI, false);
    sh.absarc(0, 0, 0.215, Math.PI, 0, true);
    p.add('bronze', Kit.at(Kit.ext(sh, 0.2, { bevel: 0, curve: 18 }), 0, 0, z));
    // Vertical webs between barrels
    if (!end) for (const x of [-1, 1]) p.add('iron', Kit.at(Kit.box(0.1, 1.3, 0.07), x * 0.52, 1.7, z));
  }
  for (const x of [-1, 1]) {
    p.add('iron', Kit.at(Kit.box(0.05, 0.07, L * 2 - 0.1), x * 0.95, 0.2, 0));
    for (const z of [-1.5, -0.5, 0.5, 1.5]) p.add('iron', Kit.at(Kit.box(0.06, 0.95, 0.06), x * 0.95, 0.1, z));
    for (const z of B)
      p.add(
        'satin',
        Kit.at(
          Kit.lathe(
            [
              [0, 0.012],
              [0.09, 0.012],
              [0.11, 0.03],
              [0.13, 0.03],
              [0.13, 0],
              [0, 0],
            ]
              .reverse()
              .map(([r, y]) => [r, y]),
            24,
            'x',
          ),
          x > 0 ? 0.578 : -0.608,
          1.72,
          z,
        ),
      );
    for (const z of [-0.85, 0.85]) {
      // engine mount bosses
      p.add('iron', Kit.at(Kit.box(0.14, 0.34, 0.42), x * 0.98, 0.36, z));
      for (const o of [-0.12, 0.12]) p.add('dark', Kit.at(Kit.cyl(0.036, 0.01, 'x', 12, 0), x * 1.052, 0.36, z + o));
    }
  }
  // Oil filter and cooler on the intake side
  p.add('satin', Kit.at(Kit.cyl(0.24, 0.12, 'x', 32), 1.09, 0.42, -0.05));
  p.add(
    'filter',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.2, 0],
          [0.215, 0.02],
          [0.215, 0.43],
          [0.18, 0.49],
          [0, 0.5],
        ],
        32,
        'x',
      ),
      1.14,
      0.42,
      -0.05,
    ),
  );
  p.add('anod', Kit.at(Kit.ring(0.2, 0.2225, 0.12, 'x', 32, 0.003), 1.4, 0.42, -0.05));
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    p.add(
      'filter',
      Kit.at(
        Kit.box(0.09, 0.02, 0.03, 0.005),
        1.595,
        0.42 + Math.cos(a) * 0.196,
        -0.05 + Math.sin(a) * 0.196,
        -a + Math.PI / 2,
      ),
    );
  }
  p.label('OIL FILTER', 0.3, 0.09, [1.27, 0.5722, 0.1022, 0, 0, 0].slice(0, 3).concat([-Math.PI / 4, 0, 0]), {
    color: '#2f6ea8',
    metalness: 0,
    roughness: 0.5,
  });
  // Front and rear crank seal housings
  for (const f of [1, -1]) {
    const s = Kit.poly([
        [-0.8, -0.48],
        [0.8, -0.48],
        [0.8, 0.5],
        [0.45, 0.92],
        [-0.45, 0.92],
        [-0.8, 0.5],
      ]),
      r = f > 0 ? 0.17 : 0.3;
    Kit.hole(s, 0, 0, r);
    p.add('alu', Kit.at(Kit.ext(s, 0.05, { curve: 20 }), 0, 0, f * 2.245));
    p.add('rubber', Kit.at(Kit.ring(r - 0.035, r, 0.045, 'z', 40), 0, 0, f * 2.25));
    for (const [x, y] of [
      [-0.72, -0.38],
      [0.72, -0.38],
      [-0.72, 0.42],
      [0.72, 0.42],
      [0, 0.84],
      [-0.72, 0.02],
      [0.72, 0.02],
    ])
      p.add(
        'zinc',
        Kit.bolt(0.03, 0.042).map((g) => Kit.at(g, x, y, f * 2.27, (f * Math.PI) / 2)),
      );
    for (const x of [-0.42, -0.21, 0, 0.21, 0.42])
      p.add('alu', Kit.at(Kit.box(0.03, 0.34, 0.03, 0.008), x, 0.56, f * 2.275));
  }
  // Cast ribs, oil gallery, plugs, casting marks
  for (const x of [-1, 1]) {
    for (const z of [-1.95, -1.25, -0.75, -0.25, 0.25, 0.75, 1.25, 1.95]) {
      const g = Kit.box(0.045, 0.62, 0.05, 0.014);
      p.add('iron', Kit.at(g, x * 0.76, 0.86, z, 0, 0, x * 0.67));
    }
    p.add(
      'iron',
      Kit.at(Kit.cyl(0.085, 4.3, 'z', 20), x * 0.6, 1.22, 0),
      Kit.at(Kit.box(0.05, 0.06, 4.3), x * 0.585, 2.12, 0),
    );
    for (const z of [-2.16, 2.16]) p.add('brass', Kit.at(Kit.cyl(0.05, 0.02, 'z', 6), x * 0.6, 1.22, z * 1.002));
    for (const z of [-1, 0, 1]) p.add('iron', Kit.at(Kit.cyl(0.055, 0.6, 'y', 14), x * 0.6, 2.0, z));
  }
  p.label('2.0 CR  GJV-450', 1.1, 0.13, [0.977, 0.03, 1.05, 0, Math.PI / 2, 0], {
    color: '#7b848e',
    metalness: 0.6,
    roughness: 0.6,
  });
  p.label('81.0', 0.3, 0.1, [-0.9775, 0.05, 0.3, 0, -Math.PI / 2, 0], {
    color: '#7b848e',
    metalness: 0.6,
    roughness: 0.6,
  });
  // Dipstick, oil pressure switch, knock sensor, crank sensor
  p.add(
    'satin',
    Kit.tube(
      [
        [0.9, 0.5, -0.75],
        [0.84, 1.0, -0.75],
        [0.84, 1.7, -0.78],
        [0.8, 2.3, -0.98],
        [0.79, 2.5, -1.02],
      ],
      0.028,
      40,
      10,
    ),
  );
  p.add(
    'yellow',
    Kit.at(Kit.ring(0.028, 0.034, 0.05), 0.79, 2.5, -1.02),
    Kit.at(Kit.torus(0.06, 0.016, 'x', 24, 8), 0.79, 2.59, -1.03),
  );
  p.add('brass', Kit.at(Kit.cyl(0.055, 0.05, 'x', 6), 0.7, 1.22, 0.75));
  p.add(
    'plastic',
    Kit.at(Kit.cyl(0.05, 0.12, 'x', 18), 0.78, 1.22, 0.75),
    Kit.at(Kit.cyl(0.085, 0.07, 'x', 24), -0.645, 1.72, 0),
  );
  p.add('zinc', Kit.at(Kit.cyl(0.04, 0.05, 'x', 6), -0.7, 1.72, 0));
  // Liners sit in their own group so they can rise slightly when exploded
  moving.liners = new Group();
  p.content.add(moving.liners);
  const lin = B.map((z) =>
    Kit.at(
      Kit.lathe(
        [
          [dims.boreR, 0.9],
          [0.43, 0.9],
          [0.43, 2.36],
          [0.45, 2.36],
          [0.45, 2.455],
          [dims.boreR + 0.012, 2.455],
          [dims.boreR, 2.44],
          [dims.boreR, 0.9],
        ],
        56,
      ),
      0,
      0,
      z,
    ),
  );
  p.mesh('liner', lin, moving.liners);
  B.forEach((z) => p.anchors.push([0, 2.45, z]));
}

/** One side wall of the crankcase. */
function skirtSide(side: 1 | -1): Shape {
  const outline: Vec2[] = [
    [0.47, 1.14],
    [0.6, 1.1],
    [0.95, 0.66],
    [0.95, -0.38],
    [1.03, -0.42],
    [1.03, -0.5],
    [0.83, -0.5],
    [0.83, 0.56],
    [0.47, 0.96],
  ];
  return Kit.poly(side > 0 ? outline.reverse() : outline.map(([x, y]): Vec2 => [-x, y]));
}
