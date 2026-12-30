import { type BufferGeometry, Matrix4, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';

const { boreR: R, top, exhaustPort, airPort } = dims;
const OUTER = 0.236;
const FOOT = 0.72;
const PORTS = 14;

/** Bars between the ports, tilted so that the air enters with a swirl. */
function bars([y0, y1]: Vec2, tilt: number): BufferGeometry[] {
  const half = Math.PI / PORTS;
  return Array.from({ length: PORTS }, (_, i) => {
    const a = i * 2 * half;
    const w = half * 0.42;
    const s = new Shape();
    s.absarc(0, 0, OUTER, a - w + tilt, a + w + tilt, false);
    s.absarc(0, 0, R, a + w, a - w, true);
    return Kit.plan(s, y0 - 0.002, y1 + 0.002, { bevel: 0, curve: 1, crease: 0.5 });
  });
}

/** A length of wall between two heights. */
const wall = (y0: number, y1: number, outer = OUTER) =>
  Kit.at(Kit.ring(R, outer, y1 - y0, 'y', 24, 0), 0, (y0 + y1) / 2, 0);

/** Cylinder liners with their ports, and the water jacket pressed onto the hot middle. */
export function liners(p: Part): void {
  const middle = top / 2;
  const steel = [
    wall(FOOT, exhaustPort[0]),
    wall(exhaustPort[1], airPort[0]),
    wall(airPort[1], top - FOOT),
    ...bars(exhaustPort, 0),
    ...bars(airPort, 0.12),
    Kit.at(Kit.ring(R, 0.262, 0.045, 'y', 24), 0, top - FOOT - 0.0225, 0), // collar that hangs on the deck
  ];
  const jacket = Kit.lathe(
    [
      [OUTER, 1.24],
      [0.268, 1.24],
      [0.274, 1.25],
      [0.274, 1.3],
      [0.262, 1.32],
      [0.262, 1.87],
      [0.274, 1.89],
      [0.274, 1.94],
      [0.268, 1.95],
      [OUTER, 1.95],
    ],
    24,
  );
  const ribs = [1.51, 1.68].map((y) => Kit.at(Kit.ring(0.262, 0.27, 0.02, 'y', 24, 0), 0, y, 0));
  const seals = [1.275, 1.915].map((y) =>
    Kit.at(
      Kit.lathe(
        [
          [0.274, -0.005],
          [0.279, 0],
          [0.274, 0.005],
        ],
        24,
      ),
      0,
      y,
      0,
    ),
  );
  // Bosses of the two injectors and, below them, of the starting valve
  const boss = (s: number, y: number, r: number) => Kit.at(Kit.ring(r * 0.55, r, 0.04, 'x', 14, 0), s * 0.272, y, 0);
  const mesh = p.instanced(
    {
      liner: steel,
      satin: [jacket, ...ribs, boss(1, middle, 0.055), boss(-1, middle, 0.055), boss(1, 1.42, 0.045)],
      rubber: seals,
    },
    dims.cylinders.length,
  );
  dims.cylinders.forEach((z, i) => {
    mesh.setMatrixAt(i, new Matrix4().makeTranslation(0, 0, z));
    p.anchors.push([0, middle, z]);
  });
}
