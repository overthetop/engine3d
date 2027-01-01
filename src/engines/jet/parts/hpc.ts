import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, HPC_BLADES, HPC_HUB, HPC_VANES, radiusAlong, type Row } from '../dims';
import { BEVEL, bevelGear } from '../gears';
import { type JetMoving, turning } from '../moving';
import { blades, bolts, point, ring, turned, zAt } from '../shapes';

const hub = (s: number, drop = 0): Vec2 => [s, radiusAlong(HPC_HUB, Math.min(1399, s)) - drop];
const ROOM = 4;

/** Disk under a ring of blades. It reaches far inward: its weight holds the blades against the centrifugal force. */
function disk(row: Row): BufferGeometry {
  const middle = (row.from + row.to) / 2;
  const half = (row.to - row.from) / 2 + 2;
  return turned([hub(row.from - 1, ROOM), hub(row.to + 1, ROOM), [row.to + 1, row.hub - 18], [middle + 3.5, row.hub - 28], [middle + 3.5, 96], [middle + half * 0.62, 84], [middle + half * 0.62, 66], [middle - half * 0.62, 66], [middle - half * 0.62, 84], [middle - 3.5, 96], [middle - 3.5, row.hub - 28], [row.from - 1, row.hub - 18], hub(row.from - 1, ROOM)], 32); // prettier-ignore
}

/** Drum under the vanes behind stage i, with two knife-edge seals. */
function drum(i: number): BufferGeometry {
  const { from, to } = HPC_VANES[i + 1];
  const [a, b, middle] = [from - 5, to + 5, (from + to) / 2];
  return turned([hub(a, 8), hub(middle - 6, 8), hub(middle - 4, 5.5), hub(middle - 2, 8), hub(middle + 2, 8), hub(middle + 4, 5.5), hub(middle + 6, 8), hub(b, 8), hub(b, 14), hub(a, 14), hub(a, 8)], 32); // prettier-ignore
}

/** Half of the drum behind stage i, with the flange that joins two pieces of the rotor. */
function halfDrum(i: number, side: 'front' | 'rear'): BufferGeometry {
  const { from, to } = HPC_VANES[i + 1];
  const middle = (from + to) / 2;
  const [near, far, dir] = side === 'front' ? [middle, from - 5, -1] : [middle, to + 5, 1];
  const line = [hub(far, 8), hub(near + dir * 5, 8), hub(near + dir * 4, 5.5), hub(near + dir * 2, 8), hub(near, 8), hub(near, 32), hub(near + dir * 5, 32), hub(near + dir * 5, 14), hub(far, 14), hub(far, 8)]; // prettier-ignore
  return turned(dir < 0 ? line : line.toReversed(), 32);
}
const jointAt = (i: number): Vec2 => {
  const middle = (HPC_VANES[i + 1].from + HPC_VANES[i + 1].to) / 2;
  return hub(middle, 23);
};

/** Front shaft of the core: bearing seat, and the gear that drives the gearbox. */
export function hpcfrontshaft(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('forged', [turned([[846, 82], [884, 82], [894, 92], [936, 128], [936, 104], [930, 104], [892, 74], [880, 62], [846, 62], [846, 82]], 52)], group); // prettier-ignore
  p.mesh('steel', [Kit.at(bevelGear(BEVEL.core, BEVEL.top, 56), 0, 0, zAt(dims.radialAt + BEVEL.top.r))], group);
  p.mesh('bolt', bolts(18, [930, 110], 4, 7, 'front'), group);
  p.anchors.push(point([905, 90, 104]));
}

export function hpcspool12(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('titanium', [disk(HPC_BLADES[0]), disk(HPC_BLADES[1]), drum(0), halfDrum(1, 'front')], group);
  p.mesh('titanium', [ring(936.5, 942, 100, 124, 48)], group);
  p.anchors.push(point([985, 90, 150]));
}

export function hpcdisk3(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('titanium', [disk(HPC_BLADES[2]), halfDrum(1, 'rear'), halfDrum(2, 'front')], group);
  const [s, r] = jointAt(1);
  p.mesh('bolt', bolts(24, [s + 5, r], 4, 8), group);
  p.anchors.push(point([1078, 90, 168]));
}

export function hpcspool49(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [...HPC_BLADES.slice(3).map(disk), halfDrum(2, 'rear'), ...[3, 4, 5, 6, 7].map(drum)], group);
  const [s, r] = jointAt(2);
  p.mesh('bolt', bolts(24, [s + 5, r], 4, 8), group);
  p.anchors.push(point([1240, 90, 190]));
}

/** Nine rings of blades with a small platform at each foot. */
export function hpcblades(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  HPC_BLADES.forEach((row, i) => {
    const finish = i < 3 ? 'titanium' : 'nickel';
    p.mesh(finish, blades(row, { root: [48, 18 - i], tip: [60, 47], thickness: 0.09 }, 2.5, 3), group);
    p.mesh(finish, [turned([hub(row.from - 1, 0), hub(row.to + 1, 0), hub(row.to + 1, ROOM), hub(row.from - 1, ROOM), hub(row.from - 1, 0)], 44)], group); // prettier-ignore
  });
  p.anchors.push(point([1090, 90, 230]));
}

/** Rear end of the compressor rotor, with the seal that keeps the compressed air out of the turbine disk. */
export function cdpseal(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'fast', p.addGroup());
  p.mesh('nickel', [turned([[1379, 193], [1402, 186], [1424, 150], [1440, 118], [1493, 112], [1493, 98], [1436, 102], [1410, 146], [1379, 176], [1379, 193]], 52)], group); // prettier-ignore
  const teeth = [1390, 1396, 1402].map((s) => turned([[s - 1.5, 183], [s, 196], [s + 1.5, 181]], 44)); // prettier-ignore
  p.mesh('steel', teeth, group);
  p.mesh('bolt', bolts(24, [1490, 107], 5, 8, 'front'), group);
  p.anchors.push(point([1420, 90, 160]));
}
