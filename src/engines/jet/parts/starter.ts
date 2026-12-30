import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TRAIN } from '../gears';
import { mm, ring, turned, zAt } from '../shapes';

/** Air turbine starter, with its valve and air duct. */
export function starter(p: Part): void {
  const { x, y } = TRAIN[2];
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => Kit.at(piece, mm(x), mm(y), 0)),
    );
  put('alu', turned([[700, 40], [708, 56], [742, 58], [752, 48], [800, 46], [806, 52], [816, 52], [816, 0], [700, 0], [700, 40]], 44)); // prettier-ignore
  put('steel', ring(742, 748, 56, 65, 44), ring(806, 814, 50, 60, 44));
  put('bolt', ...Kit.circle(12, mm(61)).map(([a, b]) => Kit.at(Kit.hex(mm(3.5), mm(14), 'z'), a, b, zAt(745))));
  // Openings where the used air leaves
  put(
    'dark',
    ...Kit.circle(14, mm(56.6)).map(([a, b]) =>
      Kit.at(Kit.cyl(mm(7), mm(4), 'y', 10), a, b, zAt(724), 0, 0, Math.atan2(b, a) - Math.PI / 2),
    ),
  );
  // Air comes in from the front, through a butterfly valve
  put('satin', ring(664, 700, 0, 36, 36), ring(660, 666, 0, 46, 36), ring(694, 700, 30, 46, 36));
  put(
    'case',
    ring(606, 660, 0, 40, 36),
    Kit.at(Kit.cyl(mm(12), mm(64), 'y', 16), 0, mm(-58), zAt(633)),
    Kit.at(Kit.cyl(mm(28), mm(30), 'y', 28), 0, mm(-94), zAt(633)),
  );
  put('bolt', ...Kit.circle(6, mm(22)).map(([a, c]) => Kit.at(Kit.hex(mm(3), mm(4)), a, mm(-111), zAt(633) + c)));
  put('zinc', ring(600, 606, 0, 46, 36));
  const duct = Kit.tube(
    [
      [mm(x), mm(y), zAt(602)],
      [mm(x), mm(y), zAt(560)],
      [mm(x + 26), mm(y + 8), zAt(500)],
      [mm(x + 72), mm(y + 40), zAt(470)],
      [mm(x + 190), mm(y + 104), zAt(466)],
    ],
    mm(33),
    34,
    22,
  );
  p.add('titanium', duct);
  p.add(
    'steel',
    Kit.aim(Kit.ring(mm(30), mm(43), mm(12), 'y', 28), [mm(x + 190), mm(y + 104), zAt(466)], [0.83, 0.56, 0]),
  );
  p.add('dark', Kit.aim(Kit.cyl(mm(31), mm(3), 'y', 28), [mm(x + 194), mm(y + 107), zAt(466)], [0.83, 0.56, 0]));
  p.anchors.push([mm(x), mm(y - 30), zAt(720)]);
}
