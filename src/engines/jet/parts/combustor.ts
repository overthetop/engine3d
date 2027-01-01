import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { around, block, boss, mm, outward, point, ring, turned } from '../shapes';
import { NOZZLE_ANGLES } from './combcase';

/** Middle of the ring in which the fuel burns. */
export const FLAME_R = 336;
const OUTER: readonly Vec2[] = [[1498, 385], [1516, 392], [1560, 390], [1600, 382], [1628, 370], [1650, 363]]; // prettier-ignore
const INNER: readonly Vec2[] = [[1498, 287], [1516, 280], [1560, 280], [1600, 288], [1628, 298], [1650, 305]]; // prettier-ignore

/** Outer and inner wall of the ring-shaped space in which the fuel burns. */
export function liner(p: Part): void {
  p.add('nickel', wall(OUTER, 5), wall(INNER, -5));
  p.add('coating', wall(OUTER, -1.6, 1), wall(INNER, 1.6, 1));
  // Holes that let in air to finish the burning, and then to cool the gas
  for (const [place, out, size] of [
    [1535, 397.5, 7],
    [1585, 391.5, 9],
  ] as const) {
    p.add('dark', around(boss([place, 90, out - 2], size, 3, 5), 40));
  }
  p.anchors.push(point([1560, 90, 396]));
}

/** One wall of the liner. Each step hides a row of small holes that let in a film of cooling air. */
function wall(line: readonly Vec2[], thick: number, inset = 0): BufferGeometry {
  const out = Math.sign(thick);
  const outside: Vec2[] = line.flatMap(([s, r], i): Vec2[] => {
    const lip = i > 0 && i < line.length - 1 && !inset ? 4 * out : 0;
    return lip ? [[s - 5, r + thick], [s - 4, r + thick + lip], [s + 3, r + thick + lip], [s + 4, r + thick]] : [[s, r + thick]]; // prettier-ignore
  });
  const inside = [...line].reverse().map(([s, r]): Vec2 => [s + inset, r]);
  const [top, bottom] = out > 0 ? [outside, inside] : [[...inside].reverse(), [...outside].reverse()];
  return turned([...top, ...bottom, top[0]], 60);
}

/** Front wall of the combustor, with a swirler around every fuel nozzle, and the hoods in front of it. */
export function dome(p: Part): void {
  p.add(
    'nickel',
    turned(
      [
        [1484, 330],
        [1488, 380],
        [1496, 386],
        [1496, 288],
        [1488, 292],
        [1484, 330],
      ],
      60,
    ),
  );
  p.add('coating', ring(1496, 1498, 290, 384, 60));
  p.add(
    'nickel',
    turned(
      [
        [1470, 366],
        [1474, 374],
        [1492, 388],
        [1492, 384],
        [1476, 368],
        [1470, 366],
      ],
      60,
    ),
  );
  p.add(
    'nickel',
    turned(
      [
        [1470, 306],
        [1476, 304],
        [1492, 288],
        [1492, 284],
        [1474, 298],
        [1470, 306],
      ],
      60,
    ),
  );
  for (const angle of NOZZLE_ANGLES) {
    const put = (finish: Parameters<Part['add']>[0], ...pieces: BufferGeometry[]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(Kit.at(piece, 0, mm(FLAME_R), 0), [1490, angle, 0])),
      );
    put('steel', Kit.ring(mm(15), mm(27), mm(20), 'z', 12));
    put('coating', Kit.at(Kit.ring(mm(18), mm(32), mm(3), 'z', 12, 0), 0, 0, mm(-9)));
    put('nickel', ...Array.from({ length: 8 }, (_, i) => Kit.at(Kit.at(block(2, 11, 14), 0, mm(20), mm(9), 0, 0.6, 0), 0, 0, 0, 0, 0, (i * Math.PI) / 4))); // prettier-ignore
  }
  p.anchors.push(point([1484, 90, 375]));
}
