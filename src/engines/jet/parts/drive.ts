import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { BEVEL, bevelGear, BOX_TURN, TOP_TURN, TRAIN_R } from '../gears';
import type { JetMoving } from '../moving';
import { around, balls, block, bolts, mm, pipe, point, ring, shell, zAt } from '../shapes';

/** Where the axes of the radial and the horizontal shaft cross the plane of the other. */
const INNER_END = BEVEL.core.r;
const OUTER_END = TRAIN_R - BEVEL.box.r;
const { radialAt } = dims;

/** Ball and roller bearing at the front of the core, in the housing that also holds the inlet gears. */
export function bearing3(p: Part): void {
  p.add(
    'case',
    shell(
      [
        [768, 250],
        [792, 166],
        [842, 126],
        [884, 120],
      ],
      -7,
      60,
    ),
  );
  const ball = Kit.ballBearing(mm(82.5), mm(112), mm(18), zAt(857));
  p.add('steel', ball.innerRace, ball.outerRace);
  p.add('satin', balls(22, [857, 97.25], 8.6));
  p.add('bronze', ball.cage);
  p.add('steel', ring(870, 882, 82.5, 88, 44), ring(870, 882, 100, 112, 44));
  p.add('satin', around(Kit.at(Kit.cyl(mm(5.5), mm(10), 'z', 6, 0), 0, mm(94), zAt(876)), 32));
  p.add('bolt', bolts(20, [842, 119], 4, 7, 'front'), bolts(24, [771, 240], 4, 7, 'front'));
  // Seat of the bearing of the radial shaft
  p.add('case', Kit.at(Kit.ring(mm(23), mm(33), mm(20), 'x', 20), mm(INNER_END + 34), 0, zAt(radialAt)));
  p.add('case', [-1, 1].map((side) => Kit.at(block(20, 8, 40), mm(INNER_END + 34), 0, zAt(radialAt + side * 48)))); // prettier-ignore
  p.add(
    'steel',
    pipe(
      [
        [778, 70, 205],
        [800, 70, 150],
        [830, 70, 112],
        [838, 70, 98],
      ],
      4.5,
      8,
    ),
  );
  p.anchors.push(point([857, 90, 112]), point([800, 110, 160]));
}

/** Shaft from the core through the thick strut, with a bevel gear at each end. */
export function radialshaft(p: Part, moving: JetMoving): void {
  // Drawn hanging down, then swung to the left side of the engine
  const side = p.addGroup(0, 0, zAt(radialAt));
  side.rotation.z = Math.PI / 2;
  const radial = (moving.radial = p.addGroup(0, 0, 0, side));
  const [top, bottom] = [-INNER_END, -OUTER_END];
  const upright = (gear: BufferGeometry, turn: number, y: number, up: 1 | -1) =>
    Kit.at(Kit.at(gear, 0, 0, 0, 0, 0, turn), 0, mm(y), 0, (-up * Math.PI) / 2);
  p.mesh('steel', [upright(bevelGear(BEVEL.top, BEVEL.core, 9), TOP_TURN, top, 1), upright(bevelGear(BEVEL.bottom, BEVEL.box, 9), 0, bottom, -1)], radial); // prettier-ignore
  p.mesh('forged', [Kit.at(Kit.cyl(mm(12), mm(top - bottom), 'y', 20), 0, mm((top + bottom) / 2), 0)], radial);
  const seats = [top - 34, -430, bottom + 30];
  p.mesh(
    'satin',
    seats.map((y) => Kit.at(Kit.ring(mm(11), mm(19), mm(18), 'y', 24), 0, mm(y), 0)),
    radial,
  );
  p.mesh(
    'bronze',
    seats.map((y) => Kit.at(Kit.ring(mm(18), mm(22), mm(9), 'y', 24), 0, mm(y), 0)),
    radial,
  );
  p.anchors.push([mm(600), 0, zAt(radialAt)]);
}

/** Place of the large bevel gear on the horizontal shaft, and the front end of that shaft. */
const BOX_AT = radialAt - BEVEL.bottom.r;
export const HORIZONTAL = { front: 474, rear: 792 };

/** Shaft that runs forward along the fan case to the accessory gearbox. */
export function horizontalshaft(p: Part, moving: JetMoving): void {
  const group = (moving.horizontal = p.addGroup(mm(TRAIN_R), 0));
  const gear = Kit.at(bevelGear(BEVEL.box, BEVEL.bottom, 13), 0, 0, 0, 0, 0, BOX_TURN);
  p.mesh('steel', [Kit.at(gear, 0, 0, zAt(BOX_AT), 0, Math.PI)], group);
  const length = HORIZONTAL.rear - HORIZONTAL.front;
  p.mesh('forged', [Kit.at(Kit.cyl(mm(11.5), mm(length), 'z', 20), 0, 0, zAt(HORIZONTAL.front + length / 2))], group);
  p.mesh('satin', [Kit.at(Kit.gear(mm(13), 20, mm(30), { depth: mm(2), bevel: 0 }), 0, 0, zAt(535))], group);
  p.mesh('satin', [Kit.at(Kit.ring(mm(12), mm(24), mm(12), 'z', 24), 0, 0, zAt(752))], group);
  p.mesh('bronze', [Kit.at(Kit.ring(mm(24), mm(28), mm(8), 'z', 24), 0, 0, zAt(752))], group);
  p.anchors.push([mm(TRAIN_R), 0, zAt(650)]);
}

/** Gearbox on the outer end of the strut, where the drive turns forward, and the tube around the horizontal shaft. */
export function tgb(p: Part): void {
  const at = (piece: BufferGeometry, place: number, x = TRAIN_R) => Kit.at(piece, mm(x), 0, zAt(place));
  const body = Kit.lathe([[mm(26), 0], [mm(70), 0], [mm(76), mm(8)], [mm(76), mm(34)], [mm(62), mm(50)], [mm(50), mm(92)], [mm(44), mm(98)], [0, mm(98)]], 36, 'z'); // prettier-ignore
  p.add('case', at(Kit.at(body, 0, 0, 0, Math.PI), 738));
  p.add('case', Kit.at(Kit.cyl(mm(44), mm(60), 'x', 28), mm(842), 0, zAt(radialAt)));
  p.add('case', Kit.at(Kit.cyl(mm(58), mm(14), 'x', 32), mm(819), 0, zAt(radialAt)));
  const rim = Kit.circle(10, mm(51)).map(([y, z]) => Kit.at(Kit.hex(mm(5), mm(8), 'x'), mm(830), y, zAt(radialAt) + z));
  p.add('bolt', rim);
  // Joint and its screws, and webs on the housing
  p.add('case', at(Kit.ring(mm(70), mm(84), mm(10), 'z', 36), 741));
  p.add('bolt', Kit.circle(12, mm(79)).map(([x, y]) => Kit.at(Kit.hex(mm(4), mm(8), 'z'), mm(TRAIN_R) + x, y, zAt(732)))); // prettier-ignore
  for (const angle of [0.5, 1.6, 2.7, 3.6, 4.7, 5.8]) {
    const web = Kit.at(block(6, 20, 50), 0, mm(64), 0, 0.3);
    p.add('case', at(Kit.at(web, 0, 0, 0, 0, 0, angle), 790));
  }
  // Tube around the shaft, with a clamp at each end
  p.add('satin', at(Kit.ring(mm(20), mm(23), mm(212), 'z', 24), 632));
  for (const place of [532, 731]) p.add('zinc', at(Kit.ring(mm(22), mm(30), mm(14), 'z', 24), place));
  p.anchors.push([mm(TRAIN_R + 40), mm(60), zAt(770)]);
}
