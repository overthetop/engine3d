import * as Kit from '../../../modeling/kit';
import type { Group } from 'three';
import type { Part } from '../../../modeling/part';
import { hiddenGroup } from '../moving';
import { type Around, block, boss, mm, outward, pipe, point } from '../shapes';
import { CASE_R, NOZZLE_ANGLES } from './combcase';

const PAD = CASE_R + 7;
const RAIL = CASE_R + 46;

/** Twenty fuel nozzles with the rail that feeds them, and the two igniters. */
export function fuel(p: Part): void {
  const inside = hiddenGroup(p);
  for (const angle of NOZZLE_ANGLES) addNozzle(p, angle, inside);
  // The rail runs in front of the nozzles, in two halves with a gap at the top
  const rail = (from: number, to: number): Around[] =>
    Array.from({ length: 12 }, (_, i) => [1436, from + ((to - from) * i) / 11, RAIL]);
  p.add('steel', pipe(rail(96, 264), 7, 10), pipe(rail(276, 444), 7, 10));
  p.add('steel', pipe([[1436, 264, RAIL], [1436, 270, RAIL + 4], [1436, 276, RAIL]], 7, 10)); // prettier-ignore
  p.add('steel', pipe([[1436, 270, RAIL + 2], [1420, 270, RAIL + 34], [1370, 270, RAIL + 40], [1300, 270, RAIL + 34]], 11, 12)); // prettier-ignore
  p.add('zinc', outward(Kit.at(Kit.hex(mm(16), mm(20), 'z'), 0, mm(RAIL + 34), 0), [1296, 270, 0]));
  p.add('zinc', boss([1436, 270, RAIL - 9], 15, 24, 6));
  for (const angle of [234, 306]) addIgniter(p, angle);
  p.anchors.push(point([1476, 81, PAD + 20]));
}

function addNozzle(p: Part, angle: number, inside: Group): void {
  const place: Around = [1476, angle, 0];
  const put = (finish: Parameters<Part['add']>[0], ...pieces: Parameters<typeof outward>[0][]) =>
    p.add(
      finish,
      pieces.map((piece) => outward(piece, place)),
    );
  put(
    'steel',
    Kit.at(block(42, 8, 34), 0, mm(PAD + 4), 0),
    Kit.at(Kit.cyl(mm(12), mm(26), 'y', 14), 0, mm(PAD + 19), 0),
  );
  put('zinc', Kit.at(Kit.hex(mm(13), mm(9)), 0, mm(PAD + 30), 0));
  put('bolt', ...[-1, 1].map((x) => Kit.at(Kit.hex(mm(4.5), mm(6)), mm(x * 15.5), mm(PAD + 11), 0)));
  // Stem, and tip turned toward the flame
  const stem = Kit.at(Kit.cyl(mm(8.5), mm(PAD - 336), 'y', 12), 0, mm((PAD + 336) / 2), 0);
  p.mesh('steel', [outward(stem, place)], inside);
  const tip = Kit.at(Kit.lathe([[0, 0], [mm(10), 0], [mm(12), mm(8)], [mm(12), mm(26)], [mm(7), mm(34)], [0, mm(34)]], 14, 'z'), 0, mm(336), mm(12), Math.PI); // prettier-ignore
  p.mesh('nickel', [outward(tip, place)], inside);
  p.add('steel', pipe([[1476, angle, PAD + 36], [1470, angle, PAD + 44], [1450, angle, PAD + 46], [1436, angle, RAIL]], 4.5, 8)); // prettier-ignore
}

/** Spark plug of a jet engine, with its shielded lead. */
function addIgniter(p: Part, angle: number): void {
  p.add('steel', boss([1510, angle, 378], 8, 60, 14), boss([1510, angle, CASE_R + 10], 14, 8, 6));
  p.add('porcelain', boss([1510, angle, CASE_R + 24], 7, 20, 14));
  p.add('zinc', boss([1510, angle, CASE_R + 40], 11, 16, 6));
  const away = angle < 270 ? -1 : 1;
  p.add('copperwire', pipe([[1510, angle, CASE_R + 54], [1500, angle, CASE_R + 72], [1470, angle + away * 6, CASE_R + 76], [1380, angle + away * 14, CASE_R + 60], [1260, angle + away * 18, CASE_R + 40]], 7, 10)); // prettier-ignore
  p.add(
    'alu',
    outward(Kit.at(Kit.box(mm(90), mm(46), mm(130), 0.008), 0, mm(CASE_R + 30), 0), [1190, angle + away * 18, 0]),
  );
  p.add('bolt', outward(Kit.at(Kit.hex(mm(5), mm(5)), 0, mm(CASE_R + 55), 0), [1190, angle + away * 18, 0]));
}
