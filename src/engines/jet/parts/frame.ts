import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, radiusAlong } from '../dims';
import { around, blade, blades, block, bolts, boss, mm, outward, pipe, point, rib, ring, shell, turned, zAt } from '../shapes'; // prettier-ignore

const { coreCowlR, ductR } = dims;
const FRONT = 552;
const REAR = 930;
const STRUTS = 12;

/** The duct that leads the air down from the booster to the core: outer and inner wall. */
const OUTER_WALL: readonly Vec2[] = [[627, 410], [680, 398], [730, 372], [790, 330], [840, 296], [880, 276], [893, 271]]; // prettier-ignore
const INNER_WALL: readonly Vec2[] = [[625, 336], [650, 334], [710, 306], [770, 256], [830, 194], [870, 156], [893, 142]]; // prettier-ignore

/** Fan frame: the backbone of the engine, with the struts and the ducts for both streams of air. */
export function frame(p: Part): void {
  addOuterRing(p);
  // Core cowl, and the walls of the duct inside it
  p.add('skin', turned([[FRONT + 4, coreCowlR], [900, coreCowlR + 6], [REAR, coreCowlR + 2], [REAR, coreCowlR - 10], [FRONT + 4, coreCowlR - 8], [FRONT + 4, coreCowlR]], 88)); // prettier-ignore
  p.add('case', shell(OUTER_WALL, -6, 60), shell(INNER_WALL, 6, 60), ring(893, 901, 262, 322, 60));
  // Ribs that tie the duct to the cowl
  p.add('case', ring(706, 713, 390, coreCowlR - 6, 60), ring(872, 880, 280, coreCowlR - 4, 60));
  addStruts(p);
  // Long probe of the fan speed sensor, through a strut down to the toothed ring on the fan shaft
  const inside = p.addHidden();
  p.mesh(
    'steel',
    [
      pipe(
        [
          [752, 240, 810],
          [752, 240, 270],
          [740, 240, 240],
          [600, 240, 92],
        ],
        5,
        8,
      ),
    ],
    inside,
  );
  for (const angle of [66, 114]) p.add('case', boss([903, angle, coreCowlR], 34, 5, 20));
  p.anchors.push(point([800, 66, 700]), point([900, 100, 790]));
}

function addOuterRing(p: Part): void {
  p.add(
    'skin',
    turned([[541, 814], [550, 814], [551, 796], [REAR - 10, 796], [REAR - 9, 812], [REAR, 812], [REAR, ductR], [541, ductR], [541, 814]], 88), // prettier-ignore
  );
  for (const place of [620, 700, 880]) p.add('skin', rib(place - 4, place + 4, 795, 811, 88));
  p.add('bolt', bolts(60, [REAR - 9, 806], 5, 8, 'front'));
}

/** Arms through the bypass air and the core air. The thick one on the left side hides the radial shaft. */
function addStruts(p: Part): void {
  const strut = (inner: number, outer: number, from: number, to: number, thickness: number): BufferGeometry =>
    blade(
      [inner, outer].map((r) => ({ r, from, to, inlet: 0, outlet: 0, thickness })),
      7,
    );
  p.add('skin', around(strut(coreCowlR - 4, ductR + 3, 728, 884, 0.24), STRUTS), around(Kit.at(strut(coreCowlR - 4, ductR + 3, 716, 890, 0.38), 0, 0, 0, 0, 0, -Math.PI / 2), 1)); // prettier-ignore
  p.add('case', around(strut(240, 350, 742, 866, 0.3), STRUTS));
  for (let i = 1; i < STRUTS; i++) {
    p.add('case', boss([806, i * 30, 793], 34, 12, 20), boss([806, i * 30, 804], 9, 14, 6));
  }
}

/** Ring of vanes that straightens the air behind the fan. */
export function ogv(p: Part): void {
  p.add(
    'titanium',
    blades(
      { count: 52, from: 566, to: 676, hub: coreCowlR, tip: ductR },
      { root: [-42, 4], tip: [-32, 2], thickness: 0.085 },
      -1,
      5,
    ),
  );
  p.add('skin', ring(562, 682, coreCowlR + 0.5, coreCowlR + 4, 88), ring(562, 682, ductR - 4, ductR - 0.5, 88));
  p.anchors.push(point([620, 70, 640]));
}

/** Doors behind the booster that let surplus air out into the bypass, with the ring and cylinders that move them. */
export function vbv(p: Part): void {
  const wall = (place: number) => radiusAlong(OUTER_WALL, place) + 6;
  const tilt = Math.atan2(wall(690) - wall(640), 50);
  const count = STRUTS;
  const door = (piece: BufferGeometry, up: number, place = 665) =>
    around(Kit.at(Kit.at(piece, 0, 0, 0, tilt * (place > 690 ? 0 : 1)), 0, mm(wall(place) + up), zAt(place)), count, 0.5 / count); // prettier-ignore
  p.add('titanium', door(Kit.box(mm(104), mm(8), mm(46), 0.004), 6));
  p.add('rubber', door(block(112, 2, 54), 1.2));
  p.add('titanium', door(block(8, 14, 40), 15));
  p.add('steel', door(Kit.cyl(mm(4), mm(60), 'x', 8), 11, 688), door(block(8, 26, 10), 22, 650));
  p.add('zinc', rib(644, 654, 441, 447, 88), ring(644, 654, 436, 441, 88));
  for (const angle of [45, 225]) {
    p.add('steel', outward(Kit.at(Kit.cyl(mm(11), mm(74), 'x', 14), 0, mm(446), 0), [676, angle, 0]));
    p.add('satin', outward(Kit.at(Kit.cyl(mm(5), mm(40), 'x', 10), mm(52), mm(446), 0), [676, angle, 0]));
    p.add('forged', outward(Kit.at(block(16, 18, 34), mm(74), mm(446), mm(12)), [676, angle, 0]));
    p.add('steel', pipe([[676, angle + 3, 455], [700, angle + 4, 457], [760, angle + 4, 456], [868, angle + 4, 456]], 3.5, 6)); // prettier-ignore
  }
  p.anchors.push(point([665, 75, 424]), point([649, 200, 446]));
}
