import type { BufferGeometry } from 'three';
import { RAD } from '../../../math';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { spurGear, TRAIN, TRAIN_R, WHEEL, type Wheel } from '../gears';
import type { JetMoving } from '../moving';
import { block, byWheel, mm, onWheel, outward, ring, zAt } from '../shapes';

/** Place of the spur gears, and the front and rear face of the gearbox. */
export const TRAIN_AT = 470;
export const FACE = { front: 434, rear: 506 };

/** Outline of the housing: it follows the gears along the fan case, "room" millimeters outside their teeth. */
function outline(room: number): Vec2[] {
  const [first, last] = [WHEEL.fuel, WHEEL.generator];
  const reach = ({ r }: Wheel) => r + 4 + room;
  const ends = [first, last].map((wheel, i) => wheel.angle * RAD + (i ? 1 : -1) * Math.asin((reach(wheel) - 0.5) / TRAIN_R)); // prettier-ignore
  const STEPS = 72;
  const outer: Vec2[] = [];
  const inner: Vec2[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const a = ends[0] + ((ends[1] - ends[0]) * i) / STEPS;
    let [low, high] = [TRAIN_R - 6, TRAIN_R + 6];
    for (const wheel of TRAIN) {
      const turn = a - wheel.angle * RAD;
      const room2 = Math.max(reach(wheel), 62) ** 2 - (TRAIN_R * Math.sin(turn)) ** 2;
      if (room2 <= 0) continue;
      high = Math.max(high, TRAIN_R * Math.cos(turn) + Math.sqrt(room2));
      low = Math.min(low, TRAIN_R * Math.cos(turn) - Math.sqrt(room2));
    }
    outer.push([mm(high) * Math.cos(a), mm(high) * Math.sin(a)]);
    inner.push([mm(low) * Math.cos(a), mm(low) * Math.sin(a)]);
  }
  return [...outer, ...inner.reverse()];
}

/** Accessory gearbox on the left side of the fan case: a cast housing with a pad for every accessory. */
export function gearbox(p: Part): void {
  const body = Kit.ext(Kit.poly(outline(4)), mm(FACE.rear - FACE.front), { bevel: mm(5), round: 2 });
  p.add('case', Kit.at(body, 0, 0, zAt((FACE.front + FACE.rear) / 2)));
  // Joint between the two halves, with its screws
  p.add('case', Kit.at(Kit.wall(outline(11), outline(1), mm(-5), mm(5), mm(1.5)), 0, 0, zAt(492)));
  const screws = Kit.along(outline(7.5), mm(44));
  p.add(
    'bolt',
    screws.map(([x, y]) => Kit.at(Kit.hex(mm(4.5), mm(20), 'z'), x, y, zAt(492))),
  );
  for (const [name, wheel] of Object.entries(WHEEL)) {
    const r = Math.min(56, Math.max(wheel.r + 4, 40));
    const pads = [ring(FACE.front - 5, FACE.front + 4, 0, r, 28), ring(FACE.rear - 4, FACE.rear + 5, 0, r * 0.84, 28)];
    p.add('alu', name === 'main' ? onWheel(pads[1], wheel) : pads.map((pad) => onWheel(pad, wheel)));
  }
  // Two links to the flange of the fan frame, and two brackets on the fan case
  for (const angle of [-7, 21]) {
    p.add('forged', outward(Kit.at(Kit.box(mm(26), mm(50), mm(26), 0.005), 0, mm(20), 0), [488, angle, 812]));
    p.add('steel', outward(Kit.at(Kit.cyl(mm(8), mm(46), 'x', 12), 0, mm(34), 0), [488, angle, 812]));
  }
  p.anchors.push(byWheel(WHEEL.hydraulic, [0, -92, 470]));
}

/** Seven gears on their shafts. Each accessory turns at its own speed. */
export function geartrain(p: Part, moving: JetMoving): void {
  moving.gears = TRAIN.map((wheel, i) => {
    const group = p.addGroup(mm(wheel.x), mm(wheel.y));
    const at = zAt(TRAIN_AT);
    p.mesh(i % 2 ? 'steel' : 'satin', [Kit.at(spurGear(wheel, 20), 0, 0, at)], group);
    p.mesh('forged', [Kit.at(Kit.ring(mm(12.5), mm(21), mm(30), 'z', 16, 0), 0, 0, at)], group);
    const [front, rear] = [FACE.front + 3, FACE.rear - 3];
    if (i) p.mesh('forged', [Kit.at(Kit.cyl(mm(14), mm(rear - front), 'z', 12), 0, 0, zAt((front + rear) / 2))], group);
    for (const end of [front + 6, rear - 6])
      p.mesh('bronze', [Kit.at(Kit.ring(mm(14), mm(23), mm(9), 'z', 16, 0), 0, 0, zAt(end))], group);
    return group;
  });
  p.anchors.push(byWheel(WHEEL.hydraulic, [0, 0, 470]));
}

/** Cover of the opening through which the core is turned by hand for a borescope inspection. */
export function crankcover(p: Part): void {
  const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
    p.add(
      finish,
      pieces.map((piece) => onWheel(piece, WHEEL.starter)),
    );
  put('alu', ring(511, 519, 0, 44, 32), ring(519, 529, 0, 24, 24));
  put('rubber', ring(510.8, 512.5, 0, 45.2, 32));
  put('bolt', ...Kit.circle(4, mm(35), 0.5).map(([x, y]) => Kit.at(Kit.hex(mm(4.5), mm(7), 'z'), x, y, zAt(522))));
  put('zinc', Kit.at(Kit.hex(mm(9), mm(6), 'z'), 0, 0, zAt(532)));
  put('yellow', Kit.at(block(22, 3, 1.4), 0, mm(-33), zAt(519.5)));
  p.anchors.push(byWheel(WHEEL.starter, [0, 0, 528]));
}

/** Magnets in the oil that comes back from the gearboxes: they catch steel chips before anything fails. */
export function chipdetectors(p: Part): void {
  const spots: readonly (readonly [wheel: Wheel, across: number, place: number])[] = [
    [WHEEL.fuel, -58, 466],
    [WHEEL.lube, 2, 447],
  ];
  for (const [wheel, across, place] of spots) {
    const put = (finish: Finish, ...pieces: BufferGeometry[]) =>
      p.add(
        finish,
        pieces.map((piece) => onWheel(Kit.at(piece, mm(across), mm(-wheel.r - (across < -20 ? -18 : 19)), zAt(place)), wheel)),
      ); // prettier-ignore
    put('steel', Kit.cyl(mm(12), mm(22), 'y', 16), Kit.at(Kit.hex(mm(16), mm(8)), 0, mm(-13), 0));
    put('zinc', Kit.at(Kit.cyl(mm(10), mm(12), 'y', 14), 0, mm(-22), 0));
    put('copper', Kit.at(Kit.cyl(mm(5), mm(8), 'y', 10), 0, mm(14), 0));
    put('red', Kit.at(Kit.torus(mm(11), mm(2), 'y', 16, 5), 0, mm(-27), 0));
  }
  p.anchors.push(byWheel(WHEEL.lube, [2, -88, 447]));
}
