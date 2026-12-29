import type { Vec2 } from '../../../types';
import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { DieselMoving } from '../moving';
import type { Part } from '../../../modeling/part';
import type { BufferGeometry } from 'three';
import { belt } from '../../../modeling/belt';
import type { Finish } from '../../../modeling/finishes';

/** Alternator, A/C compressor, idler and ribbed belt. */
export function accessory(p: Part, moving: DieselMoving): void {
  const z = 2.79;
  const wheels = [
    { x: 0, y: 0, r: 0.432 },
    { x: 1.4, y: 0.16, r: 0.27 },
    { x: 0.86, y: 1.24, r: 0.15 },
    { x: -1.4, y: 1.14, r: 0.14 },
  ];
  moving.accessory = [];
  p.add('rubber', belt(wheels, z, 0.2).geometry);
  const wheel = (i: number, key: Finish, ...g: BufferGeometry[]) => {
    const w = wheels[i];
    const spin = new Group();
    spin.position.set(w.x, w.y, 0);
    p.content.add(spin);
    p.mesh(key, g, spin);
    moving.accessory.push({ spin, ratio: -0.432 / w.r });
    return spin;
  };
  const grooved = (r: number, ri: number) => {
    const q: Vec2[] = [
      [ri, -0.12],
      [r + 0.02, -0.12],
      [r + 0.02, -0.105],
    ];
    for (let k = 0; k < 6; k++) q.push([r, -0.1 + k * 0.034], [r - 0.016, -0.083 + k * 0.034]);
    q.push([r + 0.02, 0.105], [r + 0.02, 0.12], [ri, 0.12], [ri, -0.12]);
    return Kit.at(Kit.lathe(q, 40, 'z'), 0, 0, z);
  };
  // Compressor: clutch pulley, ribbed body, two refrigerant ports
  wheel(1, 'satin', grooved(0.27, 0.19));
  p.add(
    'steel',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.175, 0],
          [0.18, 0.02],
          [0.17, 0.035],
          [0.07, 0.045],
          [0.06, 0.07],
          [0, 0.07],
        ],
        36,
        'z',
      ),
      1.4,
      0.16,
      2.86,
    ),
  );
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.5;
    p.add('bolt', Kit.at(Kit.cyl(0.022, 0.03, 'z', 12), 1.4 + Math.cos(a) * 0.12, 0.16 + Math.sin(a) * 0.12, 2.905));
  }
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, -0.5],
          [0.22, -0.5],
          [0.27, -0.45],
          [0.27, 0.32],
          [0.24, 0.38],
          [0.14, 0.42],
          [0.14, 0.5],
          [0, 0.5],
        ],
        40,
        'z',
      ),
      1.4,
      0.16,
      2.15,
    ),
  );
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    p.add(
      'alu',
      Kit.at(Kit.box(0.06, 0.05, 0.8, 0.012), 1.4 + Math.cos(a) * 0.27, 0.16 + Math.sin(a) * 0.27, 2.09, 0, 0, a),
    );
    p.add(
      'zinc',
      Kit.bolt(0.022, 0.03).map((g) =>
        Kit.at(g, 1.4 + Math.cos(a + 0.39) * 0.225, 0.16 + Math.sin(a + 0.39) * 0.225, 1.655, -Math.PI / 2),
      ),
    );
  }
  for (const s of [-1, 1]) {
    p.add('alu', Kit.at(Kit.box(0.14, 0.12, 0.16), 1.4 + s * 0.09, 0.45, 1.98));
    p.add('brass', Kit.at(Kit.cyl(0.04, 0.07, 'y', 18), 1.4 + s * 0.09, 0.53, 1.98));
  }
  p.add('forged', Kit.at(Kit.box(0.24, 0.1, 0.5), 1.12, 0.05, 1.95), Kit.at(Kit.box(0.24, 0.1, 0.5), 1.12, 0.3, 1.95));
  p.label(['A/C', 'R-1234yf'], 0.26, 0.17, [1.677, 0.16, 2.28, 0, Math.PI / 2, 0], {
    color: '#14171c',
    background: '#e9b31f',
    metalness: 0,
    roughness: 0.5,
  });
  // Alternator: finned fan behind the pulley, slotted housings, copper stator ends
  const A = [-1.4, 1.14];
  const fan = [grooved(0.14, 0.05)];
  for (let i = 0; i < 12; i++) {
    const b = Kit.box(0.012, 0.11, 0.06, 0.003);
    b.translate(0, 0.25, 2.6);
    b.rotateZ((i * Math.PI) / 6);
    fan.push(b);
  }
  fan.push(Kit.at(Kit.cyl(0.29, 0.012, 'z', 36), 0, 0, 2.63));
  wheel(3, 'satin', ...fan);
  p.add('bolt', Kit.at(Kit.cyl(0.055, 0.06, 'z', 6), A[0], A[1], 2.93));
  p.add('bolt', Kit.at(Kit.cyl(0.045, 0.2, 'z', 16), A[0], A[1], 2.7));
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0.08, -0.14],
          [0.31, -0.14],
          [0.36, -0.1],
          [0.36, 0.09],
          [0.3, 0.14],
          [0.08, 0.14],
          [0.08, -0.14],
        ],
        48,
        'z',
      ),
      ...A,
      2.42,
    ),
    Kit.at(
      Kit.lathe(
        [
          [0, -0.16],
          [0.28, -0.16],
          [0.355, -0.1],
          [0.355, 0.12],
          [0, 0.12],
        ],
        48,
        'z',
      ),
      ...A,
      1.98,
    ),
  );
  p.add('forged', Kit.at(Kit.ring(0.24, 0.35, 0.2, 'z', 48), ...A, 2.19));
  p.add(
    'copper',
    Kit.at(Kit.torus(0.275, 0.032, 'z', 40, 8), ...A, 2.57),
    Kit.at(Kit.torus(0.275, 0.034, 'z', 40, 8), ...A, 1.835),
  );
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9;
    for (const [zz, r] of [
      [2.42, 0.362],
      [1.99, 0.357],
    ])
      p.add(
        'dark',
        Kit.at(Kit.box(0.006, 0.055, 0.15, 0.001), A[0] + Math.cos(a) * r, A[1] + Math.sin(a) * r, zz, 0, 0, a),
      );
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.3;
    p.add('zinc', Kit.at(Kit.cyl(0.02, 0.62, 'z', 10), A[0] + Math.cos(a) * 0.375, A[1] + Math.sin(a) * 0.375, 2.2));
  }
  p.add('alu', Kit.at(Kit.box(0.5, 0.12, 0.14), -1.08, 0.9, 2.3), Kit.at(Kit.box(0.46, 0.1, 0.12), -0.98, 1.44, 2.3));
  p.add('plastic', Kit.at(Kit.box(0.28, 0.18, 0.08), A[0], A[1] + 0.06, 1.79));
  p.add('red', Kit.at(Kit.cyl(0.04, 0.08, 'z', 14), A[0] - 0.14, A[1] - 0.12, 1.79));
  p.add(
    'rubber',
    Kit.tube(
      [
        [A[0] - 0.14, A[1] - 0.12, 1.76],
        [-1.56, 0.86, 1.6],
        [-1.42, 0.62, 1.3],
        [-1.12, 0.6, 1.0],
      ],
      0.026,
      30,
      10,
    ),
  );
  // Idler on its bracket
  wheel(2, 'plastic', Kit.at(Kit.ring(0.06, 0.15, 0.22, 'z', 36), 0, 0, z));
  p.add('steel', Kit.at(Kit.ring(0.03, 0.062, 0.23, 'z', 24), 0.86, 1.24, z));
  p.add('bolt', Kit.at(Kit.cyl(0.04, 0.05, 'z', 6), 0.86, 1.24, z + 0.13));
  p.add('forged', Kit.at(Kit.cyl(0.035, 0.3, 'z', 16), 0.86, 1.24, 2.56));
  p.anchors.push([0, 0, 2.95], [1.4, 0.16, 1.7], [-1.4, 1.14, 1.8]);
}
