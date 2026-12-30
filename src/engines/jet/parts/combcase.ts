import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { blades, bolts, boss, mm, outward, pipe, point, rib, turned } from '../shapes';

/** Angles of the 20 fuel nozzles. The igniters sit between two of them. */
export const NOZZLE_ANGLES = Array.from({ length: 20 }, (_, i) => 9 + i * 18);
export const CASE_R = 410;

/** Pressure case around the combustor, with the diffuser that slows the air down. */
export function combcase(p: Part): void {
  p.add(
    'nickel',
    turned(
      [
        [1394, 300],
        [1403, 300],
        [1404, 262],
        [1416, 300],
        [1432, 368],
        [1446, 398],
        [1462, CASE_R],
        [1700, CASE_R + 2],
        [1738, CASE_R],
        [1739, CASE_R + 20],
        [1750, CASE_R + 20],
        [1750, CASE_R - 9],
        [1462, CASE_R - 8],
        [1442, 376],
        [1424, 300],
        [1404, 248],
        [1394, 248],
        [1394, 300],
      ],
      88,
    ),
  );
  for (const s of [1540, 1610, 1680]) p.add('nickel', rib(s - 3, s + 3, CASE_R - 1, CASE_R + 10, 88));
  // Diffuser: last vanes, then two walls that part
  p.add(
    'nickel',
    blades({ count: 70, from: 1396, to: 1416, hub: 210, tip: 238 }, { root: [-24, 0], tip: [-24, 0] }, 0, 3),
  );
  const outerWall: readonly Vec2[] = [[1394, 248], [1404, 248], [1424, 254], [1456, 266], [1456, 260], [1424, 246], [1404, 238], [1394, 238], [1394, 248]]; // prettier-ignore
  const innerWall: readonly Vec2[] = [[1394, 210], [1420, 210], [1456, 224], [1500, 250], [1500, 243], [1456, 215], [1420, 200], [1394, 200], [1394, 210]]; // prettier-ignore
  p.add('nickel', turned(outerWall, 72), turned(innerWall, 72));
  p.add('nickel', turned([[1440, 206], [1500, 206], [1640, 232], [1648, 286], [1656, 286], [1650, 224], [1500, 197], [1440, 197], [1440, 206]], 72)); // prettier-ignore
  addFittings(p);
  p.anchors.push(point([1600, 90, CASE_R + 8]));
}

function addFittings(p: Part): void {
  p.add('bolt', bolts(20, [1403, 288], 7, 9));
  p.add('bolt', bolts(48, [1737, CASE_R + 11], 6, 8, 'front'));
  for (const angle of NOZZLE_ANGLES) p.add('nickel', boss([1476, angle, CASE_R - 6], 22, 13, 18));
  for (const angle of [234, 306]) p.add('nickel', boss([1510, angle, CASE_R - 4], 20, 14, 18));
  for (const angle of [40, 130, 220, 310]) {
    p.add('steel', boss([1645, angle, CASE_R], 13, 9, 16), boss([1645, angle, CASE_R + 8], 8, 9, 6));
  }
  // Drain at the lowest point, and a pressure line to the controller
  p.add('steel', pipe([[1645, 270, CASE_R], [1645, 270, CASE_R + 26], [1600, 268, CASE_R + 32], [1420, 262, CASE_R + 20], [1410, 262, 420]], 5)); // prettier-ignore
  p.add('steel', pipe([[1580, 160, CASE_R], [1580, 160, CASE_R + 22], [1500, 158, CASE_R + 30], [1420, 156, CASE_R + 24]], 4)); // prettier-ignore
  for (const [place, angle] of [
    [1500, 158],
    [1560, 267],
  ] as const) {
    // prettier-ignore
    p.add('zinc', outward(Kit.at(Kit.box(mm(18), mm(34), mm(10), 0.003), 0, mm(16), 0), [place, angle, CASE_R]));
  }
}
