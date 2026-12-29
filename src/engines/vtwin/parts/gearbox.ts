import type { Vec3 } from '../../../types';
import { Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Gearbox. */
export function gearbox(p: Part, moving: VTwinMoving): void {
  const [mx, my] = dims.clutch,
    [cx, cy] = dims.counter,
    G = (x: number, y: number) => {
      const g = new Group();
      g.position.set(x, y, 0);
      p.content.add(g);
      return g;
    },
    m = (moving.main = G(mx, my)),
    k = (moving.counter = G(cx, cy)),
    d = my - cy;
  const set = [
      [-0.42, 0.3],
      [-0.2, 0.42],
      [0.0, 0.36],
      [0.2, 0.25],
      [0.42, 0.34],
    ],
    gear = (r: number, z: number, n: number) =>
      Kit.at(
        Kit.gear(r + 0.018, n, 0.13, {
          bore: 0.07,
          depth: 0.036,
          holes: r > 0.24 ? 6 : 0,
          holeR: 0.03,
          holeAt: r * 0.62,
        }),
        0,
        0,
        z,
      ),
    dog = (r: number, z: number) =>
      Array.from({ length: 5 }, (_, i) =>
        Kit.at(Kit.box(0.05, 0.05, 0.05, 0.008), Math.cos(i * 1.2566) * r, Math.sin(i * 1.2566) * r, z),
      ),
    g0 = [],
    g1 = [];
  for (const [z, r] of set) {
    const n = Math.round(r * 84);
    g0.push(gear(r, z, n));
    g1.push(gear(d - r, z, Math.round((d - r) * 84)).rotateZ(0.06));
  }
  g0.push(...dog(0.14, -0.105), ...dog(0.14, 0.1));
  p.mesh('satin', g0, m);
  p.mesh('forged', g1, k);
  p.mesh('steel', [Kit.at(Kit.cyl(0.095, 1.5, 'z', 28), 0, 0, 0), Kit.at(Kit.cyl(0.085, 0.4, 'z', 28), 0, 0, -0.9)], m);
  p.mesh('steel', [Kit.at(Kit.cyl(0.08, 1.36, 'z', 28), 0, 0, 0)], k);
  p.add(
    'steel',
    ...[-0.62, 0.62].flatMap((z) => [
      Kit.at(Kit.ring(0.1, 0.2, 0.09, 'z', 36), mx, my, z),
      Kit.at(Kit.ring(0.085, 0.14, 0.09, 'z', 32), cx, cy, z),
    ]),
  );
  // Final drive pulley on the right-hand end
  const pulley = (moving.pulley = G(mx, my));
  p.mesh(
    'gloss',
    [
      Kit.at(Kit.gear(0.42, 32, 0.24, { bore: 0.1, holes: 5, holeR: 0.075, holeAt: 0.25, depth: 0.03 }), 0, 0, 0.92),
      Kit.at(Kit.ring(0.36, 0.46, 0.016, 'z', 56), 0, 0, 0.79),
    ],
    pulley,
  );
  p.mesh(
    'zinc',
    [Kit.at(Kit.cyl(0.13, 0.1, 'z', 6), 0, 0, 1.08), Kit.at(Kit.cyl(0.18, 0.02, 'z', 28), 0, 0, 1.045)],
    pulley,
  );
  // Shift drum with cam slots, two forks
  const sx = -2.36,
    sy = -0.44;
  p.add('alu', Kit.at(Kit.cyl(0.13, 0.9, 'z', 36), sx, sy, 0));
  for (const z of [-0.22, 0.12]) {
    const q: Vec3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2;
      q.push([
        sx + Math.cos(t) * 0.131,
        sy + Math.sin(t) * 0.131,
        z + 0.05 * Math.max(-1, Math.min(1, Math.sin(t * 2) * 2)),
      ]);
    }
    p.add('dark', Kit.tube(q, 0.013, 60, 6));
  }
  p.add('steel', Kit.at(Kit.cyl(0.035, 1.16, 'z', 18), -2.38, -0.17, 0));
  for (const z of [-0.105, 0.1]) {
    const f = new Shape();
    f.absarc(0, 0, 0.24, 2.0, 4.3, false);
    f.absarc(0, 0, 0.17, 4.3, 2.0, true);
    p.add(
      'bronze',
      Kit.at(Kit.ext(f, 0.03, { bevel: 0.005 }), mx, my, z),
      Kit.at(Kit.box(0.34, 0.06, 0.03, 0.006), -2.23, -0.05, z, 0, 0, 0.55),
      Kit.at(Kit.cyl(0.06, 0.1, 'z', 20), -2.38, -0.17, z),
    );
  }
  p.anchors.push([mx, my, 0], [cx, cy, 0]);
}
