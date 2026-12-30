import { Path, Shape } from 'three';
import { RAD } from '../../../math';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TRAIN } from '../gears';
import { boss, mm, pipe, point, rib, ring, zAt } from '../shapes';

const [INNER, OUTER] = [833, 972];
/** Front and rear face of the wings, and front face of the middle, which also holds the bevel gears. */
export const FACE = { front: 822, rear: 888, middle: 734 };

/** Outline of the housing: a band that follows the fan case. */
function band(halfAngle: number, grow = 0): Shape {
  const [a, b] = [(-90 - halfAngle) * RAD, (-90 + halfAngle) * RAD];
  const [inner, outer] = [mm(INNER - grow), mm(OUTER + grow)];
  const shape = new Shape();
  shape.absarc(0, 0, inner, a, b, false);
  const middle = (inner + outer) / 2;
  shape.absarc(Math.cos(b) * middle, Math.sin(b) * middle, (outer - inner) / 2, b + Math.PI, b, false);
  shape.absarc(0, 0, outer, b, a, true);
  shape.absarc(Math.cos(a) * middle, Math.sin(a) * middle, (outer - inner) / 2, a, a - Math.PI, false);
  return shape;
}

/** Accessory gearbox under the engine, with generator, hydraulic pump and oil pumps. */
export function gearbox(p: Part): void {
  const wings = Kit.ext(band(22.5), mm(FACE.rear - FACE.front), { bevel: mm(6), curve: 24, round: 2 });
  const middle = Kit.ext(band(5), mm(FACE.rear - FACE.middle), { bevel: mm(6), curve: 12, round: 2 });
  p.add(
    'case',
    Kit.at(wings, 0, 0, zAt((FACE.front + FACE.rear) / 2)),
    Kit.at(middle, 0, 0, zAt((FACE.middle + FACE.rear) / 2)),
  );
  // Joint around the middle, with its screws
  const seam = band(22.5, 7);
  seam.holes.push(new Path(band(22.5, -2).getPoints(24).reverse()));
  p.add('case', Kit.at(Kit.ext(seam, mm(12), { bevel: mm(2), curve: 24 }), 0, 0, zAt(858)));
  const screws = Kit.along(
    band(22.5, 3)
      .getPoints(12)
      .map(({ x, y }) => [x, y] as const),
    mm(46),
  );
  p.add(
    'bolt',
    screws.map(([x, y]) => Kit.at(Kit.hex(mm(4.5), mm(20), 'z'), x, y, zAt(858))),
  );
  // Neck around the radial shaft, and the links to the frame
  p.add('case', boss([800, 270, 811], 44, 26, 32));
  p.add(
    'bolt',
    Kit.circle(8, mm(36)).map(([x, z]) => Kit.at(Kit.hex(mm(5), mm(7)), x, mm(-829), zAt(800) + z)),
  );
  for (const angle of [252, 288]) {
    p.add(
      'steel',
      Kit.tube([point([672, angle, 830]), point([760, angle, 850]), point([826, angle, 868])], mm(9), 8, 12),
    );
  }
  addPads(p);
  addGenerator(p, TRAIN[3]);
  addAlternator(p, TRAIN[4]);
  addHydraulicPump(p, TRAIN[6]);
  addOilPumps(p, TRAIN[2]);
  p.add('steel', pipe([[940, 284, 905], [980, 286, 890], [1010, 282, 850], [1020, 276, 780]], 9, 10)); // prettier-ignore
  p.anchors.push(point([850, 275, 965]));
}

type At = { x: number; y: number };

/** Pieces along the axis of a gear. */
const on = ({ x, y }: At, ...pieces: ReturnType<typeof ring>[]) =>
  pieces.map((piece) => Kit.at(piece, mm(x), mm(y), 0));

/** Round pads where the accessories bolt on. */
function addPads(p: Part): void {
  TRAIN.forEach((wheel, i) => {
    if (i === 0) return;
    const r = Math.min(58, wheel.r);
    p.add(
      'alu',
      on(wheel, ring(FACE.front - 5, FACE.front + 4, 0, r, 28), ring(FACE.rear - 4, FACE.rear + 5, 0, r * 0.86, 28)),
    );
  });
  const { x, y } = TRAIN[1];
  const bolts = Kit.circle(8, mm(44)).map(([bx, by]) =>
    Kit.at(Kit.hex(mm(4), mm(6), 'z'), mm(x) + bx, mm(y) + by, zAt(FACE.front - 7)),
  );
  p.add('bolt', bolts);
}

function addGenerator(p: Part, at: At): void {
  const put = (finish: Finish, ...pieces: ReturnType<typeof ring>[]) => p.add(finish, on(at, ...pieces));
  put(
    'alu',
    ring(640, 800, 0, 68, 36),
    ring(800, 818, 0, 58, 36),
    ring(622, 640, 0, 60, 36),
    ring(612, 622, 0, 46, 36),
  );
  put('case', ...Array.from({ length: 9 }, (_, i) => rib(655 + i * 11, 659 + i * 11, 66, 74, 36)));
  put('zinc', ring(800, 806, 60, 72, 36));
  p.add('plastic', Kit.at(Kit.box(mm(72), mm(30), mm(64), 0.006), mm(at.x + 34), mm(at.y - 62), zAt(772), 0, 0, 0.6));
  for (const k of [-1, 0, 1])
    p.add(
      'copper',
      Kit.at(Kit.cyl(mm(6), mm(24), 'y', 10), mm(at.x + 43 + k * 16), mm(at.y - 77 + k * 11), zAt(772), 0, 0, 0.6),
    );
  p.add(
    'bolt',
    Kit.circle(8, mm(62)).map(([x, y]) => Kit.at(Kit.hex(mm(5), mm(8), 'z'), mm(at.x) + x, mm(at.y) + y, zAt(795))),
  );
}

/** Small generator that only feeds the engine computer. */
function addAlternator(p: Part, at: At): void {
  p.add('alu', on(at, ring(770, 806, 0, 42, 32), ring(762, 770, 0, 34, 32)));
  p.add('zinc', on(at, ring(806, 817, 0, 52, 32)));
  p.add(
    'bolt',
    Kit.circle(6, mm(47)).map(([x, y]) => Kit.at(Kit.hex(mm(4), mm(6), 'z'), mm(at.x) + x, mm(at.y) + y, zAt(803))),
  );
}

function addHydraulicPump(p: Part, at: At): void {
  const put = (finish: Finish, ...pieces: ReturnType<typeof ring>[]) => p.add(finish, on(at, ...pieces));
  put('aluDark', ring(720, 818, 0, 46, 40), ring(676, 722, 0, 54, 40), ring(660, 676, 0, 38, 32));
  put('zinc', ring(806, 816, 40, 56, 40));
  for (const side of [-1, 1]) {
    p.add('steel', Kit.at(Kit.cyl(mm(13), mm(40), 'y', 16), mm(at.x + side * 22), mm(at.y - 58), zAt(698)));
    p.add('rubber', Kit.tube([[mm(at.x + side * 22), mm(at.y - 76), zAt(698)], [mm(at.x + side * 24), mm(at.y - 104), zAt(712)], [mm(at.x + side * 30), mm(at.y - 100), zAt(790)], [mm(at.x + side * 30), mm(at.y - 90), zAt(880)]], mm(11), 28, 10)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(mm(15), mm(16), 'z'), mm(at.x + side * 30), mm(at.y - 90), zAt(884)));
  }
}

/** One pressure pump and several return pumps in a row, with their filter. */
function addOilPumps(p: Part, at: At): void {
  const put = (finish: Finish, ...pieces: ReturnType<typeof ring>[]) => p.add(finish, on(at, ...pieces));
  put('alu', ring(893, 1010, 0, 42, 36));
  put('case', ...[905, 930, 955, 980, 1004].map((s) => rib(s - 3, s + 3, 40, 50, 36)));
  const x = at.x + 66;
  put('zinc', ring(1010, 1018, 0, 30, 24));
  p.add('gloss', Kit.at(Kit.cyl(mm(30), mm(92), 'y', 32), mm(x), mm(at.y - 34), zAt(945)));
  p.add('zinc', Kit.at(Kit.hex(mm(14), mm(12)), mm(x), mm(at.y - 85), zAt(945)));
  p.add('case', Kit.at(Kit.box(mm(80), mm(40), mm(56), 0.008), mm(at.x + 40), mm(at.y + 18), zAt(945)));
}
