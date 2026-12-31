import type { Finish } from '../../../modeling/finishes';
import type { Vec2 } from '../../../types';
import { Euler, Matrix4, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { boltsOn, inBank } from '../shapes';

/** Throttle body, manifold, air cleaner. */
export function fuel(p: Part): void {
  const a = (dims.bankDeg * Math.PI) / 180;
  const y = 2.98;
  for (const S of [1, -1]) {
    const q = inBank(2.96, -0.76, S);
    const k = 0.16;
    p.add(
      'satin',
      Kit.tube(
        [
          [q[0] + S * 0.02, q[1] - 0.01, 0],
          [q[0] - S * k, q[1] + 0.07, 0.02],
          [S * 0.2, y + 0.06, 0.1],
          [S * 0.06, y + 0.03, 0.24],
          [0, y, 0.42],
        ],
        0.155,
        30,
        24,
      ),
    );
    p.add('rubber', Kit.at(Kit.ring(0.15, 0.185, 0.07, 'x', 32), q[0] + S * 0.03, q[1] - 0.015, 0, 0, 0, -S * a));
    p.add('zinc', Kit.at(Kit.ring(0.184, 0.196, 0.024, 'x', 32), q[0] + S * 0.03, q[1] - 0.015, 0, 0, 0, -S * a));
    // Injector aimed at the intake valve, with connector
    const m = new Matrix4().makeRotationFromEuler(new Euler(-0.35, 0, S * 0.55)).setPosition(S * 0.2, y + 0.2, 0.06);
    const put = (key: Finish, g: BufferGeometry) => p.add(key, g.applyMatrix4(m));
    put(
      'satin',
      Kit.lathe(
        [
          [0, -0.08],
          [0.05, -0.08],
          [0.05, 0.06],
          [0.036, 0.08],
          [0, 0.08],
        ],
        20,
      ),
    );
    put(
      'plastic',
      Kit.lathe(
        [
          [0, 0.06],
          [0.06, 0.06],
          [0.06, 0.2],
          [0.04, 0.22],
          [0, 0.22],
        ],
        20,
      ),
    );
    put('plastic', Kit.at(Kit.box(0.07, 0.08, 0.12), 0, 0.14, -0.08));
    put('rubber', Kit.at(Kit.ring(0.03, 0.05, 0.03), 0, 0.24, 0));
  }
  p.add(
    'satin',
    Kit.tube(
      [
        [-0.36, y + 0.42, 0.1],
        [-0.15, y + 0.45, 0.13],
        [0.15, y + 0.45, 0.13],
        [0.36, y + 0.42, 0.1],
      ],
      0.032,
      20,
      12,
    ),
  );
  p.add(
    'rubber',
    Kit.tube(
      [
        [-0.34, y + 0.42, 0.1],
        [-0.5, y + 0.38, -0.02],
        [-0.5, y + 0.3, -0.24],
        [-0.4, y + 0.26, -0.44],
      ],
      0.04,
      24,
      12,
    ),
  );
  p.add('brass', Kit.at(Kit.cyl(0.045, 0.06, 'x', 6), -0.36, y + 0.42, 0.1));
  // Throttle body with butterfly and cable quadrant
  p.add(
    'alu',
    Kit.at(Kit.ring(0.17, 0.22, 0.42, 'z', 44), 0, y, 0.68),
    Kit.at(
      Kit.ext(
        (() => {
          const s = Kit.rect(0.54, 0.5, 0.12);
          Kit.hole(s, 0, 0, 0.17);
          return s;
        })(),
        0.05,
        { curve: 24 },
      ),
      0,
      y,
      0.48,
    ),
    Kit.at(Kit.box(0.14, 0.16, 0.24, 0.02), 0.25, y - 0.02, 0.7),
  );
  p.add('brass', Kit.at(Kit.cyl(0.168, 0.01, 'z', 40, 0.002), 0, y, 0.7, 0, 0.35, 0));
  p.add('steel', Kit.at(Kit.cyl(0.018, 0.6, 'y', 14), 0, y, 0.7));
  p.add('zinc', Kit.at(Kit.gear(0.12, 30, 0.02, { depth: 0.006 }).rotateX(Math.PI / 2), 0, y - 0.29, 0.7));
  p.add('plastic', Kit.at(Kit.box(0.16, 0.12, 0.2, 0.02), 0, y + 0.3, 0.7));
  p.add(
    'gloss',
    Kit.tube(
      [
        [0.1, y - 0.3, 0.62],
        [0.24, y - 0.3, 0.5],
        [0.34, y - 0.16, 0.22],
        [0.34, y + 0.2, -0.1],
        [0.4, y + 0.5, -0.2],
      ],
      0.02,
      30,
      8,
    ),
  );
  for (const [x, yy] of [
    [-0.2, -0.19],
    [0.2, -0.19],
    [-0.2, 0.19],
    [0.2, 0.19],
  ])
    p.add('zinc', Kit.at(Kit.cyl(0.03, 0.04, 'z', 6), x, y + yy, 0.52));
  // Air cleaner: back plate, pleated filter, chrome lid
  const cz = 1.18;
  p.add(
    'gloss',
    Kit.at(
      Kit.lathe(
        [
          [0.17, -0.28],
          [0.3, -0.28],
          [0.52, -0.2],
          [0.56, -0.18],
          [0.56, -0.14],
          [0.17, -0.14],
          [0.17, -0.28],
        ],
        56,
        'z',
      ),
      0,
      y,
      cz,
    ),
  );
  const pl: Vec2[] = [];
  for (let i = 0; i < 144; i++) {
    const r = i % 2 ? 0.52 : 0.475;
    const q = (i / 144) * Math.PI * 2;
    pl.push([Math.cos(q) * r, Math.sin(q) * r]);
  }
  p.add('red', Kit.at(Kit.ext(Kit.poly(pl), 0.24, { bevel: 0, crease: 0.2 }), 0, y, cz - 0.02));
  p.add(
    'chrome',
    Kit.at(
      Kit.lathe(
        [
          [0.5, 0.06],
          [0.575, 0.06],
          [0.585, 0.08],
          [0.58, 0.14],
          [0.55, 0.19],
          [0.48, 0.225],
          [0.4, 0.235],
          [0.39, 0.225],
          [0.36, 0.225],
          [0.35, 0.235],
        ],
        72,
        'z',
      ),
      0,
      y,
      cz,
    ),
  );
  // Brushed, so that the marking stays readable: on chrome it would drown in reflections
  p.add('satin', Kit.at(Kit.lathe([[0.35, 0.235], [0, 0.245]], 72, 'z'), 0, y, cz)); // prettier-ignore
  p.add('gloss', Kit.at(Kit.ring(0.355, 0.395, 0.012, 'z', 64), 0, y, cz + 0.225));
  boltsOn(
    p,
    'chrome',
    [
      [0, y + 0.29],
      [0.251, y - 0.145],
      [-0.251, y - 0.145],
    ],
    cz + 0.23,
    1,
    0.03,
  );
  p.label(['52°', 'AIR COOLED'], 0.42, 0.21, [0, y + 0.02, cz + 0.248], {
    color: '#17181a',
    metalness: 0.2,
    roughness: 0.4,
  });
  p.anchors.push([0.5, 2.99, 0], [-0.5, 2.99, 0]);
}
