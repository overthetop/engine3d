import { type BufferGeometry, Matrix4, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { band, bolts, boltsFacing } from '../shapes';

const { boreR: R, exhaustPort, airPort, injectorY } = dims;
const OUTER = 0.236;
/** Lower and upper end of the liner. */
export const LINER = [0.907, 3.16] as const;
/** Height of the flange that hangs in the frame. */
const FLANGE = 2.94;
const JACKET = [1.66, 2.48] as const;
const SEG = 20;

/** Bars between the ports, tilted so that the air enters with a swirl. */
function bars([y0, y1]: Vec2, count: number, tilt: number, solid: number): BufferGeometry[] {
  const half = Math.PI / count;
  return Array.from({ length: count }, (_, i) => {
    const a = i * 2 * half;
    const w = half * solid;
    const s = new Shape();
    s.absarc(0, 0, OUTER, a - w + tilt, a + w + tilt, false);
    s.absarc(0, 0, R, a + w, a - w, true);
    return Kit.plan(s, y0 - 0.002, y1 + 0.002, { bevel: 0, curve: 1, crease: 0.5 });
  });
}

/** A length of wall between two heights. */
const wall = (y0: number, y1: number, outer = OUTER) =>
  Kit.at(Kit.ring(R, outer, y1 - y0, 'y', SEG, 0), 0, (y0 + y1) / 2, 0);

/** Ring around the outside. */
const collar = (r: number, h: number, y: number) =>
  Kit.lathe([[OUTER - 0.002, y - h / 2], [r, y - h / 2], [r, y + h / 2], [OUTER - 0.002, y + h / 2]], SEG); // prettier-ignore

/** The same pieces at every cylinder. */
function repeat(p: Part, pieces: Partial<Record<Finish, BufferGeometry[]>>, y: number): void {
  const mesh = p.instanced(pieces, dims.cylinders.length);
  dims.cylinders.forEach((z, i) => mesh.setMatrixAt(i, new Matrix4().makeTranslation(0, 0, z)));
  for (const i of [0, 3, 6, 9]) p.anchors.push([0.24, y, dims.cylinders[i]]);
}

/** Cylinder liners: one tube for two pistons, with a ring of ports near each end. */
export function liners(p: Part): void {
  repeat(
    p,
    {
      liner: [
        wall(LINER[0], exhaustPort[0]),
        wall(exhaustPort[1], airPort[0]),
        wall(airPort[1], LINER[1]),
        ...bars(exhaustPort, 8, 0, 0.36),
        ...bars(airPort, 14, 0.12, 0.34),
        collar(0.35, 0.06, FLANGE),
        collar(0.262, 0.07, 1.07),
      ],
      zinc: bolts(Kit.circle(6, 0.315, 0.3).map(([x, z]): Vec3 => [x, FLANGE + 0.03, z]), [0, 1, 0], 0.0155), // prettier-ignore
    },
    2.3,
  );
}

/** Water jackets pressed onto the hot middle of the liners, with the seats of the nozzles and valves. */
export function jackets(p: Part): void {
  const [y0, y1] = JACKET;
  const shell: Vec2[] = [[OUTER + 0.001, y0], [0.268, y0], [0.274, y0 + 0.01], [0.274, y0 + 0.1], [0.262, y0 + 0.13], [0.262, y1 - 0.13], [0.274, y1 - 0.1], [0.274, y1 - 0.01], [0.268, y1], [OUTER + 0.001, y1]]; // prettier-ignore
  const seat = (s: 1 | -1, y: number, r: number, z = 0) =>
    Kit.at(Kit.ring(r * 0.5, r, 0.07, 'x', 12, 0), s * 0.285, y, z);
  repeat(
    p,
    {
      case: [Kit.lathe(shell, SEG), seat(1, injectorY, 0.085), seat(-1, injectorY, 0.085)],
    },
    2.25,
  );
}

/** Sealing rings: around the jacket, at the exhaust belt, and under the flange. */
export function seals(p: Part): void {
  const o = (r: number, y: number, w = 0.006) => Kit.at(Kit.torus(r, w, 'y', 16, 3), 0, y, 0);
  repeat(p, { red: [o(0.276, JACKET[0] + 0.05), o(0.276, JACKET[1] - 0.05), o(0.264, 1.05), o(0.264, 1.09)], copper: [Kit.at(Kit.ring(0.3, 0.345, 0.008, 'y', 16, 0), 0, FLANGE - 0.035, 0)] }, 1.07); // prettier-ignore
}

/** Adapters screwed into the cylinder wall: for the nozzles on both sides, the starting valve, and the relief valve. */
export function adapters(p: Part): void {
  const nozzle = (s: 1 | -1) => [
    Kit.aim(Kit.lathe([[0.02, 0], [0.03, 0], [0.04, 0.03], [0.04, 0.14], [0.085, 0.145], [0.085, 0.17], [0.026, 0.17]], 12), [s * 0.207, injectorY, 0], [s, 0, 0]), // prettier-ignore
  ];
  repeat(
    p,
    {
      satin: [...nozzle(1), ...nozzle(-1)],
      zinc: [...boltsFacing(4, 0.066, [0.377, injectorY, 0], 1, 0.013), ...boltsFacing(4, 0.066, [-0.377, injectorY, 0], -1, 0.013)], // prettier-ignore
      copper: [-1, 1].map((s) => Kit.at(band(0.056, 0.006, 12), s * 0.3225, injectorY, 0)),
    },
    injectorY,
  );
}
