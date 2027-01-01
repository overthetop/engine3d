import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { type JetMoving, turning } from '../moving';
import { around, balls, block, bolts, boss, mm, pipe, point, ring, shell, turned, zAt } from '../shapes';

/** Cone-shaped shaft that carries the fan. The long turbine shaft drives it through splines in its bore. */
export function fanshaft(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh(
    'forged',
    [turned([[245, 176], [256, 176], [262, 152], [340, 92], [400, 79], [456, 79], [460, 74], [600, 72], [600, 57.5], [400, 58.5], [336, 76], [252, 138], [245, 138], [245, 176]], 60)], // prettier-ignore
    group,
  );
  p.mesh('bolt', bolts(24, [257, 162], 6, 10), group);
  // Nut of the front bearing, and the toothed ring that the fan speed sensor counts
  p.mesh('satin', [Kit.at(Kit.gear(mm(86), 12, mm(10), { bore: mm(74), depth: mm(4) }), 0, 0, zAt(466))], group);
  p.mesh('zinc', [Kit.at(Kit.gear(mm(84), 30, mm(12), { bore: mm(71.5), depth: mm(6), bevel: 0 }), 0, 0, zAt(590))], group); // prettier-ignore
  p.anchors.push(point([340, 90, 92]));
}

/** Ball bearing No. 1 that takes the thrust of the fan, and roller bearing No. 2 behind it. */
export function frontbearings(p: Part): void {
  const ball = Kit.ballBearing(mm(79.5), mm(108), mm(26), zAt(441));
  p.add('steel', ball.innerRace, ball.outerRace);
  p.add('satin', balls(22, [441, 93.75], 8.3));
  p.add('bronze', ball.cage);
  p.add('steel', ring(532, 556, 72.5, 79, 44), ring(530, 558, 92, 99, 44));
  const roller = Kit.at(Kit.cyl(mm(6.3), mm(18), 'z', 8, 0), 0, mm(85.5), zAt(544));
  p.add('satin', around(roller, 30));
  p.add('bronze', ring(533, 537, 83, 88, 48), ring(551, 555, 83, 88, 48));
  p.anchors.push(point([441, 90, 108]), point([544, 90, 99]));
}

/** Cone that carries both front bearings. Its flange is bolted to the fan frame. */
export function bearingsupport(p: Part): void {
  p.add('case', shell([[624, 330], [560, 226], [470, 132], [436, 120], [426, 120]], -7, 60)); // prettier-ignore
  p.add('case', ring(426, 458, 108.5, 122, 52), ring(614, 625, 318, 344, 60));
  p.add('case', shell([[548, 212], [552, 150], [556, 106]], -6, 52), ring(530, 560, 99.5, 107, 52)); // prettier-ignore
  p.add('bolt', bolts(36, [614, 338], 5, 8, 'front'), bolts(18, [426, 115], 4, 7, 'front'));
  // Ribs, and the pipe that brings oil to the jets beside the balls
  p.add('case', around(Kit.at(block(5, 16, 92), 0, mm(188), zAt(520), -0.83), 12));
  p.add(
    'steel',
    pipe(
      [
        [612, 60, 300],
        [560, 60, 204],
        [500, 60, 142],
        [470, 60, 110],
        [462, 60, 100],
      ],
      5,
      8,
    ),
  );
  p.add('zinc', boss([462, 60, 94], 7, 12, 6));
  p.anchors.push(point([540, 90, 210]));
}
