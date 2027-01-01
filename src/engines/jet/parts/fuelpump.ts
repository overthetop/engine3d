import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { WHEEL } from '../gears';
import { type Around, byWheel, mm, onWheel, pipe, point, ring, zAt } from '../shapes';
import { FACE } from './gearbox';

const putOn =
  (p: Part) =>
  (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => onWheel(piece, WHEEL.fuel)),
    );
const FRONT = FACE.rear + 5;
type Spot = readonly [across: number, up: number, place: number];
const tube = (spots: readonly Spot[], r: number) =>
  Kit.tube(
    spots.map(([a, b, s]) => [mm(a), mm(b), zAt(s)] as const),
    mm(r),
    20,
    9,
  );

/** Fuel pump with its two stages, on the rear of the gearbox. */
export function fuelpump(p: Part): void {
  const put = putOn(p);
  put('alu', ring(FRONT + 9, 572, 0, 46, 36), Kit.at(Kit.box(mm(112), mm(96), mm(52), 0.016), 0, mm(-4), zAt(598)));
  put('zinc', ring(FRONT, FRONT + 9, 0, 54, 36));
  put('bolt', ...Kit.circle(10, mm(49)).map(([a, b]) => Kit.at(Kit.hex(mm(4), mm(7), 'z'), a, b, zAt(FRONT + 12))));
  put('case', ring(560, 568, 44, 52, 36));
  put('steel', tube([[-60, -6, 598], [-66, -6, 598], [-70, -6, 598]], 12)); // prettier-ignore
  // Inlet from the tanks of the aircraft
  put('zinc', Kit.at(Kit.hex(mm(18), mm(14)), mm(26), mm(-58), zAt(598)));
  put('steel', Kit.at(Kit.cyl(mm(13), mm(30), 'y', 16), mm(26), mm(-76), zAt(598)));
  p.anchors.push(byWheel(WHEEL.fuel, [0, -52, 596]));
}

/** Filter between the two stages of the pump, with its bowl. */
export function fuelfilter(p: Part): void {
  const put = putOn(p);
  put('case', Kit.at(Kit.box(mm(70), mm(34), mm(62), 0.01), mm(88), mm(14), zAt(600)));
  put('gloss', Kit.at(Kit.cyl(mm(30), mm(92), 'y', 28), mm(92), mm(-48), zAt(600)));
  put('zinc', Kit.at(Kit.hex(mm(14), mm(12)), mm(92), mm(-100), zAt(600)), Kit.at(Kit.cyl(mm(33), mm(8), 'y', 28), mm(92), mm(-6), zAt(600))); // prettier-ignore
  // Switch that reports a clogged filter
  put('plastic', Kit.at(Kit.cyl(mm(9), mm(26), 'z', 14), mm(92), mm(14), zAt(643)));
  p.anchors.push(byWheel(WHEEL.fuel, [92, -60, 600]));
}

/** Unit that meters the fuel, and sends fuel under pressure to the cylinders that move vanes and valves. */
export function hmu(p: Part): void {
  const put = putOn(p);
  put('case', Kit.at(Kit.box(mm(118), mm(88), mm(78), 0.014), mm(6), mm(-2), zAt(664)));
  put('alu', Kit.at(Kit.box(mm(96), mm(70), mm(12), 0.006), mm(6), mm(-2), zAt(709)));
  for (const a of [-36, -2, 32]) {
    for (const b of [20, -24]) {
      put('zinc', Kit.at(Kit.hex(mm(11), mm(10), 'z'), mm(a), mm(b), zAt(719)));
      put('steel', Kit.at(Kit.cyl(mm(7), mm(10), 'z', 12), mm(a), mm(b), zAt(728)));
    }
  }
  put('bolt', ...[-44, 56].flatMap((a) => [-38, 34].map((b) => Kit.at(Kit.hex(mm(4), mm(6), 'z'), mm(a), mm(b), zAt(706))))); // prettier-ignore
  // Metered fuel leaves for the nozzles: behind the frame it crosses the bypass
  const from = byWheel(WHEEL.fuel, [-2, 20, 732]);
  const start: Around = [734, (Math.atan2(from[1], from[0]) * 180) / Math.PI, Math.hypot(from[0], from[1]) * 550];
  const line: Around[] = [start, [770, -13, 890], [840, -17, 850], [930, -19, 838], [960, -20, 800], [972, -20, 640], [985, -20, 480], [1010, -20, 420], [1040, -20, 400]]; // prettier-ignore
  p.add('steel', pipe(line, 9, 10));
  p.add('steel', pipe([[1040, -20, 400], [1100, -28, 396], [1200, -50, 410], [1300, -80, 440], [1360, -89, 452], [1434, -90, 452]], 9, 10)); // prettier-ignore
  p.add('zinc', Kit.at(Kit.hex(mm(13), mm(14), 'z'), ...point([1036, -20, 400])));
  p.anchors.push(byWheel(WHEEL.fuel, [6, -48, 664]));
}
