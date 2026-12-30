import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TRAIN } from '../gears';
import { mm, point, ring, zAt } from '../shapes';

/** Fuel pump with its filter, heat exchanger and metering unit. */
export function fuelpump(p: Part): void {
  const { x, y } = TRAIN[5];
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => Kit.at(piece, mm(x), mm(y), 0)),
    );
  put('alu', ring(893, 960, 0, 48, 40), Kit.at(Kit.box(mm(118), mm(104), mm(70), 0.02), 0, mm(-4), zAt(995)));
  put('zinc', ring(893, 901, 44, 58, 40));
  put('bolt', ...Kit.circle(10, mm(52)).map(([a, b]) => Kit.at(Kit.hex(mm(4), mm(7), 'z'), a, b, zAt(904))));
  // Metering unit behind it, with its plugs
  put('case', Kit.at(Kit.box(mm(146), mm(92), mm(86), 0.014), mm(-4), mm(-2), zAt(1076)));
  for (const [a, b] of [
    [-46, 24],
    [-10, 24],
    [28, 24],
    [-46, -26],
    [-10, -26],
    [28, -26],
  ] as const) {
    // prettier-ignore
    put('zinc', Kit.at(Kit.hex(mm(13), mm(12), 'z'), mm(a), mm(b), zAt(1124)));
    put('steel', Kit.at(Kit.cyl(mm(8), mm(10), 'z', 14), mm(a), mm(b), zAt(1134)));
  }
  for (const a of [-50, -8, 34]) put('plastic', Kit.at(Kit.cyl(mm(13), mm(26), 'y', 18), mm(a), mm(-58), zAt(1076)));
  // Filter bowl, and the exchanger in which hot oil warms the fuel
  put('gloss', Kit.at(Kit.cyl(mm(34), mm(110), 'y', 32), mm(-94), mm(-26), zAt(985)));
  put('zinc', Kit.at(Kit.hex(mm(16), mm(12)), mm(-94), mm(-87), zAt(985)));
  put('satin', Kit.at(Kit.cyl(mm(38), mm(210), 'z', 36), mm(98), mm(-10), zAt(1010)));
  put('alu', ...[912, 1108].map((s) => Kit.at(Kit.cyl(mm(44), mm(18), 'z', 36), mm(98), mm(-10), zAt(s))));
  const line = (from: readonly [number, number, number], ...rest: (readonly [number, number, number])[]) =>
    Kit.tube(
      [from, ...rest].map(([a, b, s]) => [mm(x + a), mm(y + b), zAt(s)] as const),
      mm(10),
      26,
      10,
    );
  p.add('steel', line([98, -10, 1118], [98, -8, 1150], [70, 0, 1164], [30, 4, 1160], [10, 0, 1120]));
  p.add('steel', line([-94, 28, 985], [-90, 60, 985], [-60, 74, 990], [-20, 60, 994], [-10, 44, 994]));
  p.add('steel', line([40, 40, 1076], [44, 84, 1080], [60, 130, 1100], [90, 170, 1150]));
  p.add('zinc', Kit.at(Kit.hex(mm(16), mm(14)), mm(x + 40), mm(y + 50), zAt(1076)));
  p.add('zinc', Kit.aim(Kit.hex(mm(15), mm(18)), [mm(x + 90), mm(y + 170), zAt(1150)], [0.5, 0.7, -0.8]));
  p.anchors.push(point([1000, 255, 900]));
}
