import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, block, boss, mm, outward, pipe, point } from '../shapes';
import { CASE_R, NOZZLE_ANGLES } from './combcase';

const PAD = CASE_R + 7;
const RAIL = CASE_R + 46;
const RAIL_AT = 1454;

/** Ring of pipe that feeds the nozzles, with a short branch to each. */
export function manifold(p: Part): void {
  // In two halves, in front of the nozzles, with a gap at the top
  const rail = (from: number, to: number): Around[] =>
    Array.from({ length: 12 }, (_, i) => [RAIL_AT, from + ((to - from) * i) / 11, RAIL]);
  p.add('steel', pipe(rail(96, 264), 7, 7), pipe(rail(276, 444), 7, 7));
  p.add(
    'steel',
    pipe(
      [
        [RAIL_AT, 264, RAIL],
        [RAIL_AT, 270, RAIL + 2],
        [RAIL_AT, 276, RAIL],
      ],
      7,
      8,
    ),
  );
  p.add('zinc', boss([RAIL_AT, 270, RAIL - 9], 13, 20, 6), outward(Kit.at(Kit.hex(mm(14), mm(18), 'z'), 0, mm(452), 0), [1432, 270, 0])); // prettier-ignore
  for (const angle of NOZZLE_ANGLES) {
    p.add('steel', pipe([[1476, angle, PAD + 37], [1471, angle, PAD + 44], [1462, angle, PAD + 45], [RAIL_AT, angle, RAIL]], 4.5, 5)); // prettier-ignore
    p.add('zinc', boss([1476, angle, PAD + 31], 9, 9, 6));
  }
  p.anchors.push(point([RAIL_AT, 150, RAIL + 7]));
}

/** Twenty fuel nozzles. Each stands on the case, and its tip reaches into the dome. */
export function nozzles(p: Part): void {
  const inside = p.addHidden();
  for (const angle of NOZZLE_ANGLES) {
    const place: Around = [1476, angle, 0];
    const put = (finish: Parameters<Part['add']>[0], ...pieces: Parameters<typeof outward>[0][]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(piece, place)),
      );
    put('steel', Kit.at(block(42, 8, 34), 0, mm(PAD + 4), 0), Kit.at(Kit.cyl(mm(12), mm(22), 'y', 10), 0, mm(PAD + 19), 0)); // prettier-ignore
    put('bolt', ...[-1, 1].map((x) => Kit.at(Kit.hex(mm(4.5), mm(6)), mm(x * 15.5), mm(PAD + 11), 0)));
    // Color band of the nozzle type
    put(angle % 90 === 81 ? 'wireBlue' : 'zinc', Kit.at(Kit.cyl(mm(12.6), mm(5), 'y', 10), 0, mm(PAD + 17), 0));
    // Stem, and tip turned toward the flame
    const stem = Kit.at(Kit.cyl(mm(8.5), mm(PAD - 336), 'y', 10), 0, mm((PAD + 336) / 2), 0);
    p.mesh('steel', [outward(stem, place)], inside);
    const tip = Kit.at(Kit.lathe([[0, 0], [mm(10), 0], [mm(12), mm(8)], [mm(12), mm(26)], [mm(7), mm(34)], [0, mm(34)]], 9, 'z'), 0, mm(336), mm(12), Math.PI); // prettier-ignore
    p.mesh('nickel', [outward(tip, place)], inside);
  }
  p.anchors.push(point([1476, 81, PAD + 24]));
}

/** Two spark plugs, low on both sides. */
export function igniters(p: Part): void {
  for (const angle of [234, 306]) {
    p.add('steel', boss([1510, angle, 378], 8, 60, 14), boss([1510, angle, CASE_R + 10], 14, 8, 6));
    p.add('porcelain', boss([1510, angle, CASE_R + 18], 7, 20, 14));
    p.add('zinc', boss([1510, angle, CASE_R + 36], 11, 16, 6));
    p.add('nickel', boss([1510, angle, 374], 5, 5, 10));
  }
  p.anchors.push(point([1510, 306, CASE_R + 40]));
}
