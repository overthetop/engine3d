import type { BufferGeometry } from 'three';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { WHEEL, type Wheel } from '../gears';
import { byWheel, mm, onWheel, ring, rib, zAt } from '../shapes';
import { FACE } from './gearbox';

/* Accessories are drawn with the axis of their gear on x = y = 0, and -y pointing away from the engine. */
type Put = (finish: Finish, ...pieces: BufferGeometry[]) => void;
const putOn =
  (p: Part, wheel: Wheel): Put =>
  (finish, ...pieces) =>
    p.add(
      finish,
      pieces.map((piece) => onWheel(piece, wheel)),
    );
/** Bolts around the axis, with their heads to the front or the rear. */
const circle = (count: number, r: number, size: number, length: number, place: number) =>
  Kit.circle(count, mm(r)).map(([x, y]) => Kit.at(Kit.hex(mm(size), mm(length), 'z'), x, y, zAt(place)));

/** Generator with its own constant-speed drive. It feeds the aircraft, not the engine. */
export function generator(p: Part): void {
  const put = putOn(p, WHEEL.generator);
  const front = FACE.front - 5;
  put('zinc', ring(front - 12, front, 0, 62, 36));
  put('alu', ring(front - 32, front - 12, 0, 54, 36), ring(front - 118, front - 32, 0, 82, 44));
  put('case', ring(front - 196, front - 118, 0, 74, 44), ring(front - 206, front - 196, 0, 54, 36));
  put('case', ...Array.from({ length: 6 }, (_, i) => rib(front - 184 + i * 11, front - 180 + i * 11, 73, 80, 36)));
  put('steel', ring(front - 122, front - 114, 72, 88, 44));
  put('bolt', ...circle(12, 84, 3.5, 14, front - 118), ...circle(8, 56, 5, 8, front - 16));
  // Terminals under their cover, oil lines and filter of the drive
  put('plastic', Kit.at(Kit.box(mm(72), mm(26), mm(58), 0.006), mm(20), mm(-82), zAt(front - 160)));
  put('copper', ...[-1, 0, 1].map((k) => Kit.at(Kit.cyl(mm(6), mm(22), 'y', 8), mm(20 + k * 20), mm(-98), zAt(front - 160)))); // prettier-ignore
  put('gloss', Kit.at(Kit.cyl(mm(19), mm(46), 'z', 20), mm(-58), mm(-64), zAt(front - 56)));
  put('zinc', ...[-24, 4].map((x) => Kit.at(Kit.hex(mm(11), mm(16)), mm(x), mm(-87), zAt(front - 64))));
  p.anchors.push(byWheel(WHEEL.generator, [0, -84, front - 70]));
}

/** Pump for the hydraulic system of the aircraft. */
export function hydpump(p: Part): void {
  const put = putOn(p, WHEEL.hydraulic);
  const front = FACE.front - 5;
  put('zinc', ring(front - 11, front, 0, 58, 36));
  put('aluDark', ring(front - 98, front - 11, 0, 44, 36), ring(front - 146, front - 98, 0, 52, 36), ring(front - 160, front - 146, 0, 36, 28)); // prettier-ignore
  put('bolt', ...circle(8, 52, 4.5, 8, front - 15), ...circle(6, 30, 3.5, 6, front - 162));
  for (const side of [-1, 1]) {
    put('steel', Kit.at(Kit.cyl(mm(12), mm(30), 'y', 14), mm(side * 20), mm(-58), zAt(front - 122)));
    put('zinc', Kit.at(Kit.hex(mm(15), mm(12)), mm(side * 20), mm(-74), zAt(front - 122)));
  }
  // Both hoses go forward and end at the cowl
  for (const side of [-1, 1]) {
    const hose = ([[20, -80, 122], [20, -96, 134], [22, -98, 160], [26, -96, 200]] as const).map(([x, y, s]) => [mm(side * x), mm(y), zAt(front - s)] as const); // prettier-ignore
    put('rubber', Kit.tube(hose, mm(10), 14, 9));
    put('zinc', Kit.at(Kit.hex(mm(13), mm(14), 'z'), mm(side * 26), mm(-96), zAt(front - 204)));
  }
  p.anchors.push(byWheel(WHEEL.hydraulic, [0, -54, front - 110]));
}

/** Small generator that only feeds the engine computer. */
export function alternator(p: Part): void {
  const put = putOn(p, WHEEL.alternator);
  const rear = FACE.rear + 5;
  put('zinc', ring(rear, rear + 9, 0, 45, 32));
  put('alu', ring(rear + 9, rear + 52, 0, 38, 32), ring(rear + 52, rear + 60, 0, 29, 28));
  put('case', ...[20, 30, 40].map((s) => rib(rear + s, rear + s + 4, 37, 42, 28)));
  put('bolt', ...circle(6, 40, 4, 6, rear + 12), ...circle(4, 22, 3, 4, rear + 62));
  p.anchors.push(byWheel(WHEEL.alternator, [0, -38, rear + 40]));
}

/** One pressure pump and several return pumps on one shaft, with the supply filter. */
export function lubeunit(p: Part): void {
  const put = putOn(p, WHEEL.lube);
  const front = FACE.front - 5;
  put('zinc', ring(front - 9, front, 0, 48, 32));
  put('alu', ring(front - 126, front - 9, 0, 40, 32), ring(front - 132, front - 126, 0, 29, 24));
  put('case', ...[22, 46, 70, 94, 118].map((s) => rib(front - s - 3, front - s + 3, 39, 47, 32)));
  put('bolt', ...circle(6, 44, 4, 110, front - 70));
  // Filter housing with its bowl and the button that pops out when it is clogged
  put('case', Kit.at(Kit.box(mm(74), mm(36), mm(54), 0.008), mm(-50), mm(-22), zAt(front - 62)));
  put('gloss', Kit.at(Kit.cyl(mm(26), mm(64), 'y', 28), mm(-66), mm(-62), zAt(front - 62)));
  put('zinc', Kit.at(Kit.hex(mm(12), mm(10)), mm(-66), mm(-98), zAt(front - 62)));
  put('red', Kit.at(Kit.cyl(mm(5), mm(12), 'z', 10), mm(-66), mm(-22), zAt(front - 94)));
  // Ports for the lines from the tank and the bearings
  for (const s of [34, 58, 82, 106]) put('zinc', Kit.at(Kit.hex(mm(9), mm(14)), mm(12), mm(-47), zAt(front - s)));
  p.anchors.push(byWheel(WHEEL.lube, [0, -44, front - 80]));
}
