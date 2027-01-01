import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { around, block, bolts, boss, labelOn, mm, outward, pipe, point, rib, ring, turned, zAt } from '../shapes';

const { ductR, front: FRONT } = dims;
const OUTER = 796;
const REAR = 540;

/** Aluminum case around the fan, with the thick ring that holds a broken blade. */
export function fancase(p: Part): void {
  p.add(
    'skin',
    turned([[FRONT, OUTER + 18], [FRONT + 9, OUTER + 18], [FRONT + 10, OUTER], [REAR - 10, OUTER], [REAR - 9, OUTER + 18], [REAR, OUTER + 18], [REAR, ductR + 11], [FRONT, ductR + 11], [FRONT, OUTER + 18]], 88), // prettier-ignore
    ring(-20, 262, OUTER - 1, OUTER + 11, 88),
  );
  for (const place of [-50, 300, 360, 410, 480])
    p.add('skin', rib(place - 3.5, place + 3.5, OUTER - 1, OUTER + 15, 88));
  for (const place of [20, 78, 136, 194, 246]) p.add('case', rib(place - 5, place + 5, OUTER + 8, OUTER + 17, 88));
  // 24 bolts hold the air inlet on the front flange
  p.add('bolt', bolts(24, [FRONT + 9, OUTER + 9], 6, 9), bolts(60, [REAR - 9, OUTER + 9], 5, 8, 'front'));
  addFittings(p);
  p.anchors.push(point([60, 70, OUTER + 12]), point([400, 250, OUTER]));
}

/** Pads, brackets, pipes and marks on the outside. */
function addFittings(p: Part): void {
  for (const angle of [60, 118, 238, 306]) {
    p.add('case', boss([390, angle, OUTER - 2], 26, 12, 20), boss([390, angle, OUTER + 9], 15, 9, 16));
    p.add('zinc', boss([390, angle, OUTER + 17], 7, 12, 6));
  }
  // Lifting points
  for (const angle of [78, 102]) {
    p.add('forged', outward(Kit.at(Kit.box(mm(44), mm(30), mm(40), 0.008), 0, mm(14), 0), [334, angle, OUTER]));
    p.add('steel', outward(Kit.at(Kit.ring(mm(11), mm(20), mm(14), 'z', 20), 0, mm(40), 0), [334, angle, OUTER]));
  }
  // Drain line at the bottom
  p.add(
    'steel',
    pipe(
      [
        [455, 262, OUTER + 20],
        [455, 280, OUTER + 20],
        [505, 284, OUTER + 20],
      ],
      5.5,
      6,
    ),
  );
  p.add('zinc', boss([455, 262, OUTER], 10, 30, 6), boss([505, 284, OUTER], 10, 30, 6));
  p.add('steel', outward(Kit.at(block(78, 4, 100), 0, mm(2), 0), [446, 58, OUTER + 2]));
  p.label(['CFM56-7B', 'TYPE CERT. E.004', 'S/N 000000'], mm(92), mm(66), labelOn([446, 58, OUTER + 8]), {
    color: '#1a1d22',
    metalness: 0.4,
  });
}

/** Panels inside the case: sound-absorbing ones, and the soft strip that the blade tips may touch. */
export function fanlining(p: Part): void {
  p.add('aluDark', ring(FRONT + 2, 14, ductR, ductR + 10.5, 88), ring(232, REAR - 2, ductR, ductR + 10.5, 88));
  p.add('satin', ring(15, 231, ductR - 1, ductR + 10.5, 88));
  const seam = (from: number, to: number): BufferGeometry =>
    Kit.at(block(4, 3, to - from), 0, mm(ductR - 0.6), zAt((from + to) / 2));
  p.add('dark', around(seam(FRONT + 4, 12), 6), around(seam(234, REAR - 4), 12));
  for (const place of [330, 430]) p.add('dark', rib(place - 1.5, place + 1.5, ductR - 0.6, ductR + 2, 88));
  for (const place of [270, 380, 490]) p.add('zinc', around(boss([place, 90, ductR + 9], 6, 3, 8), 12, 0.5 / 12));
  p.anchors.push(point([100, 70, ductR + 8]), point([400, 200, ductR + 8]));
}
