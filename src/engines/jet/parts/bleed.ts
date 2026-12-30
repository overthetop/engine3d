import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type Around, boss, mm, outward, pipe, point } from '../shapes';

/** Ducts that take compressed air off the core for the aircraft, with their valves. */
export function bleed(p: Part): void {
  // Two ports of the fifth stage join one duct, and the hotter ninth stage feeds it through a valve
  const collector: Around[] = [[1240, 28, 372], [1240, 60, 376], [1240, 90, 380], [1240, 120, 376], [1240, 152, 372]]; // prettier-ignore
  p.add('nickel', pipe(collector, 27, 18));
  for (const angle of [34, 146]) {
    p.add('nickel', boss([1240, angle, 258], 21, 100, 20));
    p.add('steel', boss([1240, angle, 263], 31, 8, 24), boss([1240, angle, 318], 28, 12, 24));
  }
  p.add('nickel', pipe([[1240, 90, 380], [1236, 90, 420], [1200, 90, 447], [1120, 90, 452], [1040, 90, 458], [996, 90, 496], [985, 90, 570], [985, 90, 640]], 34, 22)); // prettier-ignore
  p.add('nickel', pipe([[1420, 72, 432], [1420, 76, 452], [1390, 82, 462], [1300, 88, 462], [1200, 90, 452]], 24, 18)); // prettier-ignore
  p.add('steel', boss([1420, 72, 414], 34, 9, 24));
  // The duct ends where the pylon of the aircraft begins
  p.add('steel', boss([985, 90, 626], 43, 16, 28));
  p.add('dark', boss([985, 90, 641], 31, 3, 28));
  // Clamps where the duct sections meet
  for (const place of [1070, 1160])
    p.add('steel', outward(Kit.at(Kit.ring(mm(33), mm(41), mm(14), 'z', 28), 0, mm(452), 0), [place, 90, 0]));
  p.add('steel', outward(Kit.at(Kit.ring(mm(23), mm(31), mm(12), 'z', 24), 0, mm(462), 0), [1300, 88, 0]));
  // Pressure valve and shut-off valve, each with its round diaphragm housing
  for (const [place, side] of [
    [1108, 1],
    [1345, -1],
  ] as const) {
    // prettier-ignore
    const angle = place > 1300 ? 85 : 90;
    const valve = [
      Kit.at(Kit.cyl(mm(44), mm(46), 'z', 28), 0, mm(454), 0),
      Kit.at(Kit.cyl(mm(14), mm(74), 'x', 16), mm(side * 62), mm(462), 0),
      Kit.at(Kit.cyl(mm(38), mm(18), 'x', 28), mm(side * 104), mm(462), 0),
      Kit.at(Kit.cyl(mm(30), mm(34), 'x', 28), mm(side * 110), mm(462), 0),
    ];
    p.add(
      'alu',
      valve.map((piece) => outward(piece, [place, angle, 0])),
    );
    const bolts = Kit.circle(8, mm(34)).map(([y, z]) =>
      Kit.at(Kit.hex(mm(3.5), mm(24), 'x'), mm(side * 104), mm(462) + y, z),
    );
    p.add(
      'bolt',
      bolts.map((piece) => outward(piece, [place, angle, 0])),
    );
    p.add('steel', pipe([[place + 14, angle - side * 14, 480], [place + 40, angle - side * 18, 470], [place + 52, angle - side * 8, 440]], 3.5)); // prettier-ignore
  }
  p.anchors.push(point([1120, 90, 486]));
}
