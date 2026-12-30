import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { bolts, mm, outward, point, rib, ring, shell, turned } from '../shapes';

/** Nozzle and plug that shape the hot jet. */
export function exhaust(p: Part): void {
  p.add(
    'titanium',
    shell([[2427, 576], [2480, 574], [2560, 556], [2660, 516], [2760, 466], [2820, 438]], 6, 112), // prettier-ignore
  );
  p.add(
    'nickel',
    turned(
      [
        [2427, 594],
        [2437, 594],
        [2438, 576],
        [2438, 568],
        [2427, 568],
        [2427, 594],
      ],
      112,
    ),
    ring(2812, 2824, 431, 443, 112),
  );
  for (const [s, r] of [[2540, 562], [2700, 498]] as const) p.add('nickel', rib(s - 3, s + 3, r - 6, r + 5, 112)); // prettier-ignore
  // Plug: a rounded cone, bolted to the rear frame
  p.add(
    'nickel',
    turned([[2428, 338], [2470, 342], [2520, 336], [2580, 316], [2650, 280], [2730, 228], [2820, 164], [2900, 104], [2960, 58], [2984, 32], [2990, 0], [2980, 0], [2950, 50], [2810, 158], [2640, 274], [2520, 328], [2428, 330], [2428, 338]], 88), // prettier-ignore
  );
  p.add('nickel', ring(2700, 2706, 240, 251, 88), ring(2426, 2436, 312, 339, 88));
  p.add('bolt', bolts(56, [2438, 585], 6, 8));
  p.add(
    'dark',
    Array.from({ length: 24 }, (_, i) =>
      outward(Kit.at(Kit.cyl(mm(4), mm(2), 'y', 8), 0, mm(342), 0), [2470, i * 15, 0]),
    ),
  );
  p.anchors.push(point([2620, 90, 536]), point([2860, 40, 134]));
}
