import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, boss, mm, outward, pipe, point } from '../shapes';

/** Ducts that take compressed air off the core for the aircraft. */
export function bleed(p: Part): void {
  // Two ports of the fifth stage join one duct, and the hotter ninth stage feeds it through a valve
  const collector: Around[] = [[1240, 152, 372], [1240, 120, 376], [1240, 90, 380], [1240, 60, 376], [1240, 28, 372]]; // prettier-ignore
  p.add('nickel', pipe(collector, 27, 16));
  for (const angle of [34, 146]) {
    p.add('nickel', boss([1240, angle, 258], 21, 100, 20));
    p.add('steel', boss([1240, angle, 263], 31, 8, 20), boss([1240, angle, 318], 28, 12, 20));
  }
  p.add(
    'nickel',
    pipe(
      [
        [1240, 90, 380],
        [1236, 90, 420],
        [1200, 90, 447],
        [1135, 90, 452],
      ],
      34,
      18,
    ),
  );
  p.add(
    'nickel',
    pipe(
      [
        [1081, 90, 455],
        [1040, 90, 458],
        [996, 90, 496],
        [985, 90, 570],
        [985, 90, 640],
      ],
      34,
      18,
    ),
  );
  p.add(
    'nickel',
    pipe(
      [
        [1420, 108, 432],
        [1420, 104, 452],
        [1390, 98, 462],
        [1371, 96, 462],
      ],
      24,
      16,
    ),
  );
  p.add(
    'nickel',
    pipe(
      [
        [1319, 94, 462],
        [1260, 90, 458],
        [1200, 90, 452],
      ],
      24,
      16,
    ),
  );
  p.add('steel', boss([1420, 108, 414], 34, 9, 24));
  // The duct ends where the pylon of the aircraft begins
  p.add('steel', boss([985, 90, 626], 43, 16, 28));
  p.add('dark', boss([985, 90, 641], 31, 3, 28));
  p.add('steel', outward(Kit.at(Kit.ring(mm(33), mm(41), mm(14), 'z', 28), 0, mm(452), 0), [1170, 90, 0]));
  p.anchors.push(point([1200, 90, 486]), point([985, 90, 600]));
}

/** Pressure valve and shut-off valve, each with its round diaphragm housing. */
export function bleedvalves(p: Part): void {
  for (const [place, side, angle] of [
    [1108, -1, 90],
    [1345, 1, 95],
  ] as const) {
    const put = (finish: Parameters<Part['add']>[0], ...pieces: BufferGeometry[]) =>
      p.add(
        finish,
        pieces.map((piece) => outward(piece, [place, angle, 0])),
      );
    const height = mm(place > 1300 ? 462 : 454);
    put(
      'alu',
      Kit.at(Kit.cyl(mm(44), mm(48), 'z', 28), 0, height, 0),
      Kit.at(Kit.cyl(mm(14), mm(74), 'x', 14), mm(side * 62), height, 0),
      Kit.at(Kit.cyl(mm(38), mm(18), 'x', 28), mm(side * 104), height, 0),
      Kit.at(Kit.cyl(mm(30), mm(34), 'x', 28), mm(side * 110), height, 0),
    );
    put('steel', ...[-25, 25].map((s) => Kit.at(Kit.ring(mm(30), mm(47), mm(6), 'z', 28), 0, height, mm(s))));
    put('bolt', ...Kit.circle(8, mm(34)).map(([y, z]) => Kit.at(Kit.hex(mm(3.5), mm(24), 'x'), mm(side * 104), height + y, z))); // prettier-ignore
    // Position mark on the shaft, which shows whether the valve is open
    put('red', Kit.at(Kit.box(mm(4), mm(6), mm(22), 0.001), mm(-side * 46), height, 0));
    p.add('steel', pipe([[place + 14, angle - side * 14, 480], [place + 40, angle - side * 18, 470], [place + 52, angle - side * 8, 440]], 3.5, 6)); // prettier-ignore
  }
  p.anchors.push(point([1108, 105, 470]), point([1345, 80, 470]));
}
