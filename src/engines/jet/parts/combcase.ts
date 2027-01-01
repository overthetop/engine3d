import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { type Around, blades, bolts, boss, mm, outward, pipe, point, rib, turned } from '../shapes';

/** Angles of the 20 fuel nozzles. The igniters sit between two of them. */
export const NOZZLE_ANGLES = Array.from({ length: 20 }, (_, i) => 9 + i * 18);
export const CASE_R = 410;

/** Pressure case around the combustor, with the diffuser that slows the air down. */
export function combcase(p: Part): void {
  p.add(
    'nickel',
    turned([[1394, 300], [1403, 300], [1404, 262], [1416, 300], [1432, 368], [1446, 398], [1462, CASE_R], [1700, CASE_R + 2], [1738, CASE_R], [1739, CASE_R + 20], [1750, CASE_R + 20], [1750, CASE_R - 9], [1462, CASE_R - 8], [1442, 376], [1424, 300], [1404, 248], [1394, 248], [1394, 300]], 64), // prettier-ignore
  );
  for (const s of [1540, 1610, 1680]) p.add('nickel', rib(s - 3, s + 3, CASE_R - 1, CASE_R + 10, 64));
  // Diffuser: last vanes, then two walls that part
  p.add('nickel', blades({ count: 70, from: 1396, to: 1416, hub: 210, tip: 238 }, { root: [-24, 0], tip: [-24, 0] }, 0, 3)); // prettier-ignore
  const outerWall: readonly Vec2[] = [[1394, 248], [1404, 248], [1424, 254], [1456, 266], [1456, 260], [1424, 246], [1404, 238], [1394, 238], [1394, 248]]; // prettier-ignore
  const innerWall: readonly Vec2[] = [[1394, 210], [1420, 210], [1456, 224], [1500, 250], [1500, 243], [1456, 215], [1420, 200], [1394, 200], [1394, 210]]; // prettier-ignore
  p.add('nickel', turned(outerWall, 60), turned(innerWall, 60));
  p.add('nickel', turned([[1440, 206], [1500, 206], [1640, 232], [1648, 286], [1656, 286], [1650, 224], [1500, 197], [1440, 197], [1440, 206]], 60)); // prettier-ignore
  p.add('bolt', bolts(20, [1403, 288], 7, 9), bolts(48, [1737, CASE_R + 11], 6, 8, 'front'));
  for (const angle of NOZZLE_ANGLES) p.add('nickel', boss([1476, angle, CASE_R - 6], 22, 13, 12));
  for (const angle of [234, 306]) p.add('nickel', boss([1510, angle, CASE_R - 4], 20, 14, 16));
  for (const angle of [40, 130, 220, 310]) {
    p.add('steel', boss([1645, angle, CASE_R], 13, 9, 14), boss([1645, angle, CASE_R + 8], 8, 9, 6));
  }
  // Drain at the lowest point
  p.add('steel', pipe([[1645, 270, CASE_R], [1645, 270, CASE_R + 26], [1600, 264, CASE_R + 32], [1520, 260, CASE_R + 20]], 5, 7)); // prettier-ignore
  p.add('zinc', outward(Kit.at(Kit.hex(mm(9), mm(12), 'z'), 0, mm(CASE_R + 20), 0), [1514, 260, 0]));
  p.anchors.push(point([1600, 90, CASE_R + 8]));
}

/** Thin line that brings the pressure behind the compressor to the computer, with its joints. */
export function ps3line(p: Part): void {
  const way: readonly Around[] = [[1580, 160, CASE_R + 9], [1580, 160, CASE_R + 26], [1540, 158, CASE_R + 32], [1470, 153, CASE_R + 64], [1420, 153, CASE_R + 62], [1380, 155, 420], [1300, 160, 380], [1180, 164, 372], [1060, 166, 400], [990, 166, 470], [972, 164, 640], [962, 162, 800], [945, 160, 832], [900, 157, 826], [560, 157, 826], [400, 156, 826], [340, 154, 826], [312, 151, 826]]; // prettier-ignore
  p.add('satin', pipe(way, 4.5, 7));
  p.add('zinc', boss([1580, 160, CASE_R + 1], 9, 14, 6));
  // Nuts at the joints
  for (const [place, angle, r] of [
    [1300, 160, 380],
    [1180, 164, 372],
    [900, 157, 826],
    [560, 157, 826],
    [322, 152.3, 826],
  ] as const)
    p.add('zinc', outward(Kit.at(Kit.hex(mm(8), mm(16), 'z'), 0, mm(r), 0), [place, angle, 0])); // prettier-ignore
  p.add('forged', outward(Kit.at(Kit.box(mm(26), mm(22), mm(20), 0.004), 0, mm(824), 0), [312, 151, 0]));
  p.anchors.push(point([1180, 164, 378]), point([700, 157, 832]));
}
