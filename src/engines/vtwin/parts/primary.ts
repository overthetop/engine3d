import { Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Primary chain, clutch, alternator. */
export function primary(p: Part, moving: VTwinMoving): void {
  const [cx, cy] = dims.clutch;
  const z = -1.08;
  const A = { x: 0, y: 0, r: 0.3 };
  const B = { x: cx, y: cy, r: 0.6 };
  const G = (x: number, y: number) => {
    const g = new Group();
    g.position.set(x, y, 0);
    p.content.add(g);
    return g;
  };
  // Alternator: fixed coils inside a spinning magnet cup
  const fins = [];
  const wire = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    fins.push(Kit.at(Kit.box(0.2, 0.055, 0.12, 0.008), Math.cos(a) * 0.29, Math.sin(a) * 0.29, -0.8, 0, 0, a));
    wire.push(Kit.at(Kit.box(0.13, 0.11, 0.17, 0.03), Math.cos(a) * 0.275, Math.sin(a) * 0.275, -0.8, 0, 0, a));
  }
  p.add('satin', ...fins, Kit.at(Kit.ring(0.13, 0.19, 0.12, 'z', 36), 0, 0, -0.8));
  p.add('copperwire', ...wire);
  const c0 = (moving.sprocket = G(0, 0));
  const c1 = (moving.clutch = G(cx, cy));
  p.mesh(
    'forged',
    [
      Kit.at(Kit.ring(0.405, 0.47, 0.2, 'z', 48), 0, 0, -0.83),
      Kit.at(Kit.ring(0.11, 0.47, 0.03, 'z', 48), 0, 0, -0.935),
    ],
    c0,
  );
  p.mesh(
    'satin',
    [-0.045, 0.045].map((o) =>
      Kit.at(Kit.gear(0.315, 20, 0.04, { bore: 0.11, holes: 4, holeR: 0.045, holeAt: 0.2, depth: 0.05 }), 0, 0, z + o),
    ),
    c0,
  );
  p.mesh(
    'bolt',
    [
      Kit.at(Kit.cyl(0.13, 0.12, 'z', 6), 0, 0, -1.22),
      Kit.at(
        Kit.lathe(
          [
            [0.1, -0.03],
            [0.24, -0.03],
            [0.24, 0],
            [0.18, 0.05],
            [0.1, 0.05],
          ],
          32,
          'z',
        ).rotateY(Math.PI),
        0,
        0,
        -1.15,
      ),
    ],
    c0,
  );
  // Clutch: ring gear, basket fingers, plate stack, diaphragm spring
  p.mesh(
    'forged',
    [
      Kit.at(Kit.gear(0.69, 78, 0.08, { bore: 0.5, depth: 0.04, bevel: 0.004 }), 0, 0, -0.93),
      Kit.at(Kit.ring(0.16, 0.56, 0.05, 'z', 56), 0, 0, -0.98),
    ],
    c1,
  );
  const bas = [-0.045, 0.045].map((o) => Kit.at(Kit.gear(0.615, 39, 0.04, { bore: 0.52, depth: 0.05 }), 0, 0, z + o));
  for (let i = 0; i < 12; i++)
    bas.push(
      Kit.at(
        Kit.ext(
          (() => {
            const s = new Shape();
            s.absarc(0, 0, 0.56, -0.17, 0.17, false);
            s.absarc(0, 0, 0.5, 0.17, -0.17, true);
            return s;
          })(),
          0.44,
          { bevel: 0.006 },
        ).rotateZ((i * Math.PI) / 6),
        0,
        0,
        -1.2,
      ),
    );
  p.mesh('satin', bas, c1);
  const fr = [];
  const st = [];
  for (let i = 0; i < 7; i++) {
    fr.push(Kit.at(Kit.gear(0.535, 12, 0.026, { bore: 0.3, depth: 0.04, bevel: 0.003 }), 0, 0, -1.05 - i * 0.047));
    st.push(Kit.at(Kit.ring(0.28, 0.485, 0.014, 'z', 48, 0.002), 0, 0, -1.0735 - i * 0.047));
  }
  p.mesh('friction', fr, c1);
  p.mesh(
    'steel',
    [
      ...st,
      Kit.at(
        Kit.lathe(
          [
            [0.14, 0.05],
            [0.2, 0.055],
            [0.43, 0.0],
            [0.45, 0.0],
            [0.45, 0.02],
            [0.2, 0.075],
            [0.14, 0.07],
            [0.14, 0.05],
          ],
          48,
          'z',
        ).rotateY(Math.PI),
        0,
        0,
        -1.37,
      ),
    ],
    c1,
  );
  const sl = [];
  for (let i = 0; i < 12; i++) {
    const s = Kit.box(0.2, 0.014, 0.012, 0.002);
    s.translate(0.29, 0, -1.418);
    s.rotateZ((i * Math.PI) / 6);
    sl.push(s);
  }
  p.mesh('dark', sl, c1);
  p.mesh(
    'zinc',
    [
      Kit.at(Kit.cyl(0.1, 0.06, 'z', 6), 0, 0, -1.44),
      ...Array.from({ length: 6 }, (_, i) =>
        Kit.at(
          Kit.cyl(0.03, 0.03, 'z', 6),
          Math.cos(i * 1.0472 + 0.26) * 0.4,
          Math.sin(i * 1.0472 + 0.26) * 0.4,
          -1.41,
        ),
      ),
    ],
    c1,
  );
  // Duplex chain: links placed along the exact belt path
  const dx = B.x;
  const dy = B.y;
  const d = Math.hypot(dx, dy);
  const th = Math.atan2(dy, dx);
  const k = Math.acos((A.r - B.r) / d);
  const T = Math.PI * 2;
  const arcB = 2 * k;
  const arcA = T - 2 * k;
  const line = Math.sqrt(d * d - (A.r - B.r) ** 2);
  const len = A.r * arcA + B.r * arcB + 2 * line;
  moving.chain = {
    links: Math.round(len / 0.0945 / 2) * 2,
    length: len,
    at: (distance) => {
      // Counterclockwise from the end of the small wheel's arc
      let s = ((distance % len) + len) % len;
      const P = (w: typeof A, q: number) =>
        [w.x + Math.cos(q) * w.r, w.y + Math.sin(q) * w.r, q + Math.PI / 2] as const;
      const a0 = th - k;
      const b0 = th + k;
      if (s < line) {
        const u = P(A, a0);
        const v = P(B, a0);
        return [
          u[0] + ((v[0] - u[0]) * s) / line,
          u[1] + ((v[1] - u[1]) * s) / line,
          Math.atan2(v[1] - u[1], v[0] - u[0]),
        ];
      }
      s -= line;
      if (s < B.r * arcB) return P(B, a0 + s / B.r);
      s -= B.r * arcB;
      if (s < line) {
        const u = P(B, b0);
        const v = P(A, b0);
        return [
          u[0] + ((v[0] - u[0]) * s) / line,
          u[1] + ((v[1] - u[1]) * s) / line,
          Math.atan2(v[1] - u[1], v[0] - u[0]),
        ];
      }
      s -= line;
      return P(A, b0 + s / A.r);
    },
  };
  const plate = (o: number, w: number) => {
    const s = new Shape();
    s.absarc(-0.047, 0, 0.036, Math.PI / 2, Math.PI * 1.5, false);
    s.absarc(0.047, 0, 0.036, -Math.PI / 2, Math.PI / 2, false);
    return Kit.at(Kit.ext(s, w, { bevel: 0, curve: 4 }), 0, 0, o);
  };
  const n = moving.chain.links / 2;
  const roll = [-0.045, 0.045].map((o) => Kit.at(Kit.cyl(0.027, 0.06, 'z', 10, 0), 0, 0, o));
  moving.links = [
    p.instanced('satin', [plate(-0.082, 0.01), plate(0, 0.012), plate(0.082, 0.01), ...roll], n),
    p.instanced(
      'bolt',
      [
        plate(-0.095, 0.01),
        plate(0.013, 0.008),
        plate(-0.013, 0.008),
        plate(0.095, 0.01),
        ...roll.map((g) => g.clone()),
      ],
      n,
    ),
  ];
  p.add('plastic', Kit.at(Kit.box(0.6, 0.07, 0.14, 0.02), -0.8, -0.44, z, 0, 0, 0.13));
  p.add('zinc', Kit.at(Kit.cyl(0.05, 0.2, 'y', 6), -0.8, -0.56, z));
  p.anchors.push([0, 0, -0.7], [cx, cy, -0.7]);
}
