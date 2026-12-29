import type { Finish } from '../../../modeling/finishes';
import { Group, type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Intake manifold and turbocharger. */
export function intake(p: Part, moving: DieselMoving): void {
  const T = { y: 2.72, z: -3.32 };
  for (const z of dims.bores) {
    p.add(
      'anod',
      Kit.at(Kit.ext(Kit.rect(0.54, 0.31, 0.1), 0.05, { bevel: 0.01 }).rotateY(Math.PI / 2), 0.682, 2.97, z),
      Kit.tube(
        [
          [0.69, 2.97, z],
          [0.86, 2.98, z],
          [1.0, 2.93, z],
          [1.14, 2.8, z],
        ],
        0.125,
        20,
        22,
      ),
    );
    for (const s of [-0.21, 0.21])
      p.add(
        'bolt',
        Kit.bolt(0.033, 0.045).map((g) => Kit.at(g, 0.707, 2.97, z + s, 0, 0, -Math.PI / 2)),
      );
  }
  // Plenum: loft built upright, laid along Z
  const pl = (y: number, w: number, d: number) => ({ y, w, d, r: Math.min(w, d) * 0.36 });
  p.add(
    'anod',
    Kit.at(
      Kit.loft(
        [
          pl(-2.0, 0.24, 0.24),
          pl(-1.94, 0.36, 0.36),
          pl(-1.86, 0.42, 0.42),
          pl(1.78, 0.36, 0.38),
          pl(1.86, 0.3, 0.32),
          pl(1.9, 0.2, 0.22),
        ],
        { seg: 7 },
      ),
      1.22,
      2.72,
      0,
      Math.PI / 2,
    ),
  );
  for (const z of [-1.0, 0, 1.0])
    p.add('anod', Kit.at(Kit.ext(Kit.rect(0.43, 0.45, 0.14), 0.035, { bevel: 0.008 }), 1.22, 2.72, z));
  p.add('black', Kit.at(Kit.box(0.11, 0.09, 0.16), 1.3, 2.95, 1.3)); // boost sensor
  // Charge pipe: compressor outlet to plenum
  const cy = T.y + 0.3 + 0.16 * 0.85;
  const oz = T.z + 0.5;
  p.add(
    'satin',
    Kit.tube(
      [
        [0.5, cy, oz],
        [0.52, cy, oz + 0.16],
        [0.68, cy + 0.02, oz + 0.38],
        [0.98, cy - 0.06, oz + 0.46],
        [1.18, 2.86, oz + 0.62],
        [1.22, 2.72, oz + 0.92],
      ],
      0.135,
      48,
      24,
    ),
  );
  for (const [x, y, z, ry] of [
    [0.505, cy, oz + 0.05, 0],
    [1.215, 2.74, -1.98, 0],
  ])
    p.add('black', Kit.at(Kit.ring(0.13, 0.165, 0.13, 'z', 32), x, y, z, 0, ry, 0));
  // Turbocharger: compressor scroll, bearing housing, turbine scroll
  const at = (g: BufferGeometry, x: number) => Kit.at(g, x, T.y, T.z);
  p.add('alu', at(Kit.volute(0.3, 0.05, 0.16, 0.5), 0.5));
  p.add(
    'alu',
    at(
      Kit.lathe(
        [
          [0.1, -0.1],
          [0.34, -0.1],
          [0.36, -0.06],
          [0.34, 0.07],
          [0.27, 0.13],
          [0.225, 0.17],
          [0.215, 0.36],
          [0.235, 0.375],
          [0.235, 0.41],
          [0.2, 0.41],
          [0.175, 0.36],
          [0.16, 0.14],
          [0.05, 0.14],
        ],
        44,
        'x',
      ),
      0.5,
    ),
  );
  p.add('alu', at(Kit.ring(0.1, 0.4, 0.05, 'x', 44), 0.36));
  p.add(
    'forged',
    at(
      Kit.lathe(
        [
          [0, -0.2],
          [0.24, -0.2],
          [0.24, -0.15],
          [0.16, -0.12],
          [0.14, 0.05],
          [0.2, 0.1],
          [0.2, 0.15],
          [0, 0.15],
        ],
        36,
        'x',
      ),
      0.2,
    ),
  );
  p.add('heat', at(Kit.volute(0.29, 0.06, 0.15, 0.5), -0.24));
  p.add(
    'heat',
    at(
      Kit.lathe(
        [
          [0.05, -0.15],
          [0.15, -0.15],
          [0.165, -0.3],
          [0.215, -0.32],
          [0.25, -0.32],
          [0.25, -0.27],
          [0.215, -0.25],
          [0.21, -0.14],
          [0.3, -0.09],
          [0.33, 0],
          [0.3, 0.12],
          [0.1, 0.12],
        ].map(([r, y]) => [r, y]),
        44,
        'x',
      ),
      -0.24,
    ),
  );
  p.add(
    'satin',
    at(Kit.torus(0.255, 0.028, 'x', 40), 0.02),
    Kit.at(Kit.ring(0.145, 0.2, 0.05, 'z', 32), -0.24, T.y + 0.29 + 0.1275, oz - 0.02),
  );
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    p.add(
      'bolt',
      Kit.bolt(0.022, 0.035).map((g) =>
        Kit.at(g, 0.332, T.y + Math.cos(a) * 0.375, T.z + Math.sin(a) * 0.375, 0, 0, Math.PI / 2),
      ),
    );
  }
  // Hose clamps, V-band, coolant feed, compressor nut plate, electronic throttle
  for (const [x, y, z] of [
    [0.505, cy, oz + 0.005],
    [0.505, cy, oz + 0.095],
    [1.215, 2.745, -2.025],
    [1.215, 2.735, -1.935],
  ]) {
    p.add(
      'zinc',
      Kit.at(Kit.ring(0.162, 0.173, 0.026, 'z', 36), x, y, z),
      Kit.at(Kit.cyl(0.02, 0.07, 'x', 6), x, y + 0.18, z),
    );
  }
  p.add(
    'zinc',
    at(Kit.ring(0.262, 0.3, 0.05, 'x', 44), -0.09),
    Kit.at(Kit.cyl(0.02, 0.16, 'z', 8), -0.09, T.y + 0.31, T.z),
  );
  p.add(
    'satin',
    Kit.tube(
      [
        [0.12, T.y - 0.13, T.z],
        [0.14, T.y - 0.34, T.z + 0.05],
        [0.16, T.y - 0.52, T.z + 0.22],
        [0.2, T.y - 0.62, T.z + 0.5],
      ],
      0.034,
      30,
      12,
    ),
  );
  p.add(
    'rubber',
    Kit.tube(
      [
        [0.2, T.y - 0.6, T.z + 0.46],
        [0.24, T.y - 0.68, T.z + 0.66],
        [0.32, T.y - 0.86, T.z + 0.84],
      ],
      0.045,
      16,
      12,
    ),
  );
  p.add('alu', Kit.at(Kit.box(0.44, 0.44, 0.16, 0.03), 1.22, 2.72, -1.79));
  p.add(
    'plastic',
    Kit.at(Kit.box(0.16, 0.32, 0.18, 0.03), 1.5, 2.72, -1.79),
    Kit.at(Kit.box(0.1, 0.1, 0.12), 1.52, 2.92, -1.79),
  );
  p.label('TURBO', 0.4, 0.1, [1.4375, 2.72, 0.5, 0, Math.PI / 2, 0], { color: '#dfe9f2' });
  p.add(
    'brass',
    Kit.at(Kit.cyl(0.036, 0.05, 'y', 6), 0.2, T.y + 0.16, T.z),
    Kit.at(Kit.cyl(0.03, 0.05, 'x', 6), 0.3, T.y + 0.02, T.z + 0.2),
  );
  // Vane actuator and oil feed
  p.add(
    'brass',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.12, 0],
          [0.13, 0.02],
          [0.13, 0.08],
          [0.145, 0.09],
          [0.13, 0.1],
          [0.11, 0.16],
          [0, 0.18],
        ],
        32,
        'x',
      ),
      0.12,
      T.y - 0.36,
      T.z + 0.3,
    ),
  );
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.42, 'x', 10), -0.05, T.y - 0.36, T.z + 0.3));
  p.add('forged', Kit.at(Kit.box(0.03, 0.3, 0.05), -0.22, T.y - 0.25, T.z + 0.3));
  p.add(
    'copper',
    Kit.tube(
      [
        [0.2, T.y + 0.13, T.z],
        [0.2, T.y + 0.34, T.z + 0.02],
        [0.18, T.y + 0.5, T.z + 0.16],
        [0.1, T.y + 0.42, T.z + 0.42],
      ],
      0.018,
      30,
      8,
    ),
  );
  // Compressor and turbine wheels spin with the cycle animation
  const wheel = (key: Finish, r: number, len: number, dir: 1 | -1, x: number) => {
    const spin = new Group();
    spin.position.set(x, T.y, T.z);
    p.content.add(spin);
    const g = [
      Kit.lathe(
        [
          [0, -len / 2],
          [r * 0.95, -len / 2],
          [r * 0.4, -len * 0.1],
          [r * 0.24, len / 2],
          [0, len * 0.62],
        ],
        24,
      ),
    ];
    for (let i = 0; i < 11; i++) {
      const b = Kit.ext(
        Kit.poly([
          [r * 0.2, -len * 0.42],
          [r * 0.95, -len * 0.42],
          [r * 0.7, len * 0.42],
          [r * 0.2, len * 0.42],
        ]),
        0.01,
        { bevel: 0 },
      );
      b.rotateX(0.35).rotateY((i / 11) * Math.PI * 2);
      g.push(b);
    }
    g.forEach((k) => k.rotateZ((-dir * Math.PI) / 2));
    p.mesh(key, g, spin);
    return spin;
  };
  moving.turbo = [wheel('steel', 0.165, 0.16, 1, 0.72), wheel('bronze', 0.15, 0.12, -1, -0.46)];
  p.anchors.push([0.66, 2.97, 1.5], [0.66, 2.97, 0.5], [0.66, 2.97, -0.5], [0.66, 2.97, -1.5]);
}
