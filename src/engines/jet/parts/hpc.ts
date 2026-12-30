import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, HPC_BLADES, HPC_HUB, HPC_VANES, radiusAlong } from '../dims';
import { BEVEL, bevelGear } from '../gears';
import { type JetMoving, movingGroup } from '../moving';
import { blades, bolts, point, ring, turned, zAt } from '../shapes';

/** Compressor rotor: nine rings of blades on one drum. */
export function hpc(p: Part, moving: JetMoving): void {
  const group = (moving.hpc = movingGroup(p));
  HPC_BLADES.forEach((row, i) => {
    const finish = i < 3 ? 'satin' : i < 6 ? 'titanium' : 'nickel';
    p.mesh(finish, blades(row, { root: [48, 18 - i], tip: [60, 47], thickness: 0.09 }, 2.5, i < 4 ? 4 : 3), group);
    // The disk under each ring reaches far inward: its weight holds the blades against the centrifugal force
    const middle = (row.from + row.to) / 2;
    const half = (row.to - row.from) / 2 + 2;
    p.mesh(
      i < 3 ? 'titanium' : 'nickel',
      [
        turned(
          [
            [row.from - 1, radiusAlong(HPC_HUB, row.from - 1)],
            [row.to + 1, radiusAlong(HPC_HUB, row.to + 1)],
            [row.to + 1, row.hub - 16],
            [middle + 3.5, row.hub - 26],
            [middle + 3.5, 96],
            [middle + half * 0.62, 84],
            [middle + half * 0.62, 66],
            [middle - half * 0.62, 66],
            [middle - half * 0.62, 84],
            [middle - 3.5, 96],
            [middle - 3.5, row.hub - 26],
            [row.from - 1, row.hub - 16],
            [row.from - 1, radiusAlong(HPC_HUB, row.from - 1)],
          ],
          48,
        ),
      ],
      group,
    );
  });
  // Drum between the disks, with knife-edge seals under the vanes
  const drum = HPC_VANES.slice(1).map(({ from, to }): readonly Vec2[] => {
    const at = (s: number, drop: number): Vec2 => [s, radiusAlong(HPC_HUB, Math.min(1399, s)) - drop];
    const [a, b, middle] = [from - 5, to + 5, (from + to) / 2];
    return [at(a, 8), at(middle - 6, 8), at(middle - 4, 5.5), at(middle - 2, 8), at(middle + 2, 8), at(middle + 4, 5.5), at(middle + 6, 8), at(b, 8), at(b, 14), at(a, 14), at(a, 8)]; // prettier-ignore
  });
  p.mesh(
    'forged',
    drum.map((profile) => turned(profile, 48)),
    group,
  );
  p.mesh(
    'forged',
    [
      // Front shaft: bearing seat, and the gear that drives the gearbox
      turned([[846, 82], [872, 82], [884, 90], [936, 128], [936, 116], [890, 74], [874, 62], [846, 62], [846, 82]], 64), // prettier-ignore
      // Rear shaft with the seal that keeps the compressed air out
      turned([[1386, 194], [1402, 186], [1424, 150], [1440, 118], [1493, 112], [1493, 98], [1436, 102], [1410, 146], [1386, 174], [1386, 194]], 64), // prettier-ignore
    ],
    group,
  );
  p.mesh('steel', [ring(846, 866, 80, 97, 64)], group);
  p.mesh('steel', [Kit.at(bevelGear(BEVEL.core, BEVEL.top, 56), 0, 0, zAt(dims.radialAt + BEVEL.top.r))], group);
  p.mesh('bolt', bolts(24, [1490, 107], 5, 8, 'front'), group);
  p.anchors.push(point([1150, 90, 220]));
}
