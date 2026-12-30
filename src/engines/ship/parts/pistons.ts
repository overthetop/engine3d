import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';
import { nuts } from '../shapes';

const C = dims.pinToCrown;
const R = 0.1965;
/** Heights of the four rings below the crown. */
const RINGS = [0.1, 0.13, 0.16, 0.19];

/** Pistons with their rings and rods (instanced, origin at the crosshead pin). */
export function pistons(p: Part, moving: ShipMoving): void {
  const groove = (depth: number): Vec2[] => [
    [R, C - depth - 0.008],
    [0.18, C - depth - 0.008],
    [0.18, C - depth + 0.008],
    [R, C - depth + 0.008],
  ];
  const crown = Kit.lathe(
    [[0.1, C - 0.225], [R, C - 0.225], ...RINGS.toReversed().flatMap(groove), [R, C - 0.075], [0.194, C - 0.07]],
    36,
  );
  const top = Kit.lathe(
    [
      [0.194, C - 0.07],
      [0.193, C - 0.012],
      [0.182, C],
      [0.165, C - 0.002],
      [0.12, C - 0.022],
      [0, C - 0.03],
    ],
    36,
  );
  const skirt = Kit.lathe(
    [
      [0.09, C - 0.352],
      [0.19, C - 0.352],
      [R, C - 0.345],
      [R, C - 0.228],
      [0.1, C - 0.228],
    ],
    36,
  );
  const ring = (depth: number) => Kit.at(Kit.ring(0.178, 0.1995, 0.0135, 'y', 36, 0), 0, C - depth, 0);
  // The rod is hollow: cooling oil rises through it to the crown and returns around an inner pipe
  const rod = Kit.lathe(
    [
      [0.075, 0.27],
      [0.078, 0.31],
      [0.078, C - 0.42],
      [0.1, C - 0.37],
      [0.1, C - 0.35],
    ],
    32,
  );
  const foot = Kit.at(Kit.box(0.24, 0.085, 0.17, 0.014), 0, 0.235, 0);
  const studs = nuts(
    0.022,
    [-1, 1].flatMap((x) => [-1, 1].map((z) => [x * 0.095, 0.277, z * 0.055] as const)),
  );
  moving.pistons = p.instanced(
    {
      bowl: [top],
      piston: [crown],
      iron: [skirt],
      ringA: RINGS.map(ring),
      ringB: [Kit.at(Kit.ring(0.19, 0.1985, 0.03, 'y', 36, 0), 0, C - 0.29, 0)],
      steel: [rod],
      forged: [foot],
      bolt: studs,
    },
    dims.bores.length,
  );
  dims.bores.forEach((z) => p.anchors.push([0, 4.2, z]));
}
