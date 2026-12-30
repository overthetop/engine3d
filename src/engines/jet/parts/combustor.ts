import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { block, boss, mm, outward, point, ring, turned } from '../shapes';
import { NOZZLE_ANGLES } from './combcase';

/** Middle of the ring in which the fuel burns. */
export const FLAME_R = 336;
const OUTER: readonly Vec2[] = [[1492, 384], [1516, 392], [1560, 390], [1600, 382], [1628, 370], [1650, 363]]; // prettier-ignore
const INNER: readonly Vec2[] = [[1492, 288], [1516, 280], [1560, 280], [1600, 288], [1628, 298], [1650, 305]]; // prettier-ignore

/** Combustion chamber: a ring-shaped liner with a dome that holds twenty swirlers. */
export function combustor(p: Part): void {
  p.add('nickel', liner(OUTER, 5), liner(INNER, -5));
  p.add('coating', liner(OUTER, -1.6, 1), liner(INNER, 1.6, 1));
  p.add('nickel', turned([[1484, 330], [1488, 380], [1496, 386], [1496, 288], [1488, 292], [1484, 330]], 72)); // prettier-ignore
  p.add('coating', ring(1496, 1498, 290, 384, 72));
  // Hoods that split the air between the dome and the outside of the liner
  p.add('nickel', turned([[1470, 366], [1474, 374], [1492, 388], [1492, 384], [1476, 368], [1470, 366]], 72)); // prettier-ignore
  p.add('nickel', turned([[1470, 306], [1476, 304], [1492, 288], [1492, 284], [1474, 298], [1470, 306]], 72)); // prettier-ignore
  for (const angle of NOZZLE_ANGLES) {
    const put = (finish: Parameters<Part['add']>[0], ...pieces: Parameters<typeof outward>[0][]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(piece, [1490, angle, 0])),
      );
    put('steel', Kit.at(Kit.ring(mm(15), mm(27), mm(20), 'z', 16), 0, mm(FLAME_R), 0));
    const vanes = Array.from({ length: 8 }, (_, i) =>
      Kit.at(Kit.at(block(2, 11, 14), 0, mm(20), mm(9), 0, 0.6, 0), 0, 0, 0, 0, 0, (i * Math.PI) / 4),
    );
    put('nickel', ...vanes.map((vane) => Kit.at(vane, 0, mm(FLAME_R), 0)));
  }
  // Holes that let in air to finish the burning, and then to cool the gas
  for (const [place, count, size] of [
    [1535, 40, 7],
    [1585, 40, 9],
  ] as const) {
    // prettier-ignore
    for (let i = 0; i < count; i++) {
      const angle = (i * 360) / count;
      const out = place === 1535 ? 397.5 : 391.5;
      p.add('steel', boss([place, angle, out - 2], size + 2.5, 3, 9));
      p.add('dark', boss([place, angle, out], size, 1.6, 9));
    }
  }
  p.anchors.push(point([1560, 90, 396]));
}

/** One wall of the liner. Each step hides a row of small holes that let in a film of cooling air. */
function liner(line: readonly Vec2[], wall: number, inset = 0): ReturnType<typeof turned> {
  const out = Math.sign(wall);
  const outside: Vec2[] = line.flatMap(([s, r], i): Vec2[] => {
    const lip = i > 0 && i < line.length - 1 && !inset ? 4 * out : 0;
    return lip ? [[s - 5, r + wall], [s - 4, r + wall + lip], [s + 3, r + wall + lip], [s + 4, r + wall]] : [[s, r + wall]]; // prettier-ignore
  });
  const inside = [...line].reverse().map(([s, r]): Vec2 => [s + inset, r]);
  const [top, bottom] = out > 0 ? [outside, inside] : [[...inside].reverse(), [...outside].reverse()];
  return turned([...top, ...bottom, top[0]], 72);
}
