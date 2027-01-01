import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { WHEEL } from '../gears';
import { type Around, around, byWheel, mm, onWheel, outward, pipe, ring, turned, zAt } from '../shapes';
import { FACE } from './gearbox';

const putOn =
  (p: Part) =>
  (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => onWheel(piece, WHEEL.starter)),
    );
const REAR = FACE.front - 5;
/** Front of the starter, where the valve is clamped on. */
const INLET = REAR - 148;

/** Air turbine that spins the core up for a start. */
export function starter(p: Part): void {
  const put = putOn(p);
  const at = (s: number) => REAR - 116 + s;
  put('alu', turned([[at(0), 40], [at(8), 56], [at(42), 58], [at(52), 48], [at(100), 46], [at(106), 54], [at(116), 54], [at(116), 0], [at(0), 0], [at(0), 40]], 44)); // prettier-ignore
  put('steel', ring(at(42), at(48), 56, 65, 44), ring(at(106), at(114), 52, 62, 44));
  put('bolt', ...Kit.circle(12, mm(61)).map(([a, b]) => Kit.at(Kit.hex(mm(3.5), mm(14), 'z'), a, b, zAt(at(45)))));
  // Openings where the used air leaves
  put('dark', ...around(Kit.at(Kit.cyl(mm(7), mm(4), 'y', 10), 0, mm(56.6), zAt(at(24))), 14));
  put('satin', ring(INLET, at(0), 0, 36, 32), ring(at(0) - 7, at(0), 30, 46, 32), ring(INLET, INLET + 6, 0, 44, 32));
  // Oil plugs: one to fill, one with a magnet to drain
  put('zinc', Kit.at(Kit.hex(mm(8), mm(10)), mm(20), mm(-52), zAt(at(76))), Kit.at(Kit.hex(mm(8), mm(10)), mm(-20), mm(-52), zAt(at(76)))); // prettier-ignore
  p.anchors.push(byWheel(WHEEL.starter, [0, -56, at(30)]));
}

/** Valve that lets the air in, and the duct that brings it from the pylon. */
export function startvalve(p: Part): void {
  const put = putOn(p);
  const at = (s: number) => INLET - s;
  put('case', ring(at(58), at(1), 0, 38, 32), Kit.at(Kit.cyl(mm(12), mm(64), 'y', 14), 0, mm(-58), zAt(at(28))), Kit.at(Kit.cyl(mm(28), mm(28), 'y', 28), 0, mm(-92), zAt(at(28)))); // prettier-ignore
  put('bolt', ...Kit.circle(6, mm(22)).map(([a, c]) => Kit.at(Kit.hex(mm(3), mm(4)), a, mm(-107), zAt(at(28)) + c)));
  // Square end for a wrench, to open the valve by hand
  put('zinc', Kit.at(Kit.box(mm(9), mm(12), mm(9), 0.002), 0, mm(-114), zAt(at(28))));
  put('steel', ring(at(6), at(-6), 42, 48, 32), ring(at(66), at(54), 34, 46, 32));
  // Clamped sections of the duct, up along the fan case
  const { angle } = WHEEL.starter;
  const way: Around[] = [[at(62), angle, 930], [at(108), angle, 930], [at(138), angle + 4, 926], [at(146), angle + 12, 912], [at(146), 30, 882], [at(146), 50, 870], [at(146), 64, 870]]; // prettier-ignore
  p.add('titanium', pipe(way, 32, 18));
  for (const turn of [33, 49])
    p.add('steel', outward(Kit.at(Kit.ring(mm(31), mm(39), mm(12), 'x', 28), 0, mm(877 - (turn - 33) * 0.35), 0), [at(146), turn, 0])); // prettier-ignore
  p.add('steel', outward(Kit.at(Kit.ring(mm(28), mm(41), mm(12), 'x', 28), 0, mm(870), 0), [at(146), 64, 0]));
  p.add('dark', outward(Kit.at(Kit.cyl(mm(29), mm(3), 'x', 24), mm(-3), mm(870), 0), [at(146), 64, 0]));
  p.anchors.push(byWheel(WHEEL.starter, [0, -40, at(28)]));
}
