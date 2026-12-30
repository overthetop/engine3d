import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { around, block, bolts, boss, labelOn, mm, outward, pipe, point, rib, ring, turned, zAt } from '../shapes';

const { ductR } = dims;
const OUTER = 796;
const FRONT = -130;
const REAR = 540;

/** Fan case with its acoustic lining and containment ring. */
export function fancase(p: Part): void {
  p.add(
    'skin',
    turned(
      [
        [FRONT, OUTER + 18],
        [FRONT + 9, OUTER + 18],
        [FRONT + 10, OUTER],
        [REAR - 10, OUTER],
        [REAR - 9, OUTER + 18],
        [REAR, OUTER + 18],
        [REAR, ductR + 10],
        [FRONT, ductR + 10],
        [FRONT, OUTER + 18],
      ],
      112,
    ),
    // Thick ring that would hold a broken blade
    ring(-20, 262, OUTER - 1, OUTER + 11, 112),
  );
  for (const place of [-76, 300, 360, 420, 480])
    p.add('skin', rib(place - 3.5, place + 3.5, OUTER - 1, OUTER + 15, 112));
  for (const place of [20, 78, 136, 194, 246]) p.add('case', rib(place - 5, place + 5, OUTER + 8, OUTER + 17, 112));
  // Lining: sound-absorbing panels, and the soft strip that the blade tips may touch
  p.add('aluDark', ring(FRONT + 2, 14, ductR, ductR + 11, 112), ring(232, REAR - 2, ductR, ductR + 11, 112));
  p.add('satin', ring(15, 231, ductR - 1, ductR + 11, 112));
  const seam = (from: number, to: number): BufferGeometry =>
    Kit.at(block(4, 3, to - from), 0, mm(ductR - 0.6), zAt((from + to) / 2));
  p.add('dark', around(seam(FRONT + 4, 12), 6), around(seam(234, REAR - 4), 12));
  for (const place of [330, 430]) p.add('dark', rib(place - 1.5, place + 1.5, ductR - 0.6, ductR + 2, 112));
  p.add('bolt', bolts(60, [FRONT + 13 - 4, OUTER + 9], 5, 8));
  addFittings(p);
  p.anchors.push(point([60, 70, OUTER + 12]), point([400, 200, OUTER]));
}

/** Pads, brackets, pipes and marks on the outside. */
function addFittings(p: Part): void {
  for (const angle of [28, 60, 118, 152, 208, 330]) {
    p.add('case', boss([390, angle, OUTER - 2], 26, 12, 24), boss([390, angle, OUTER + 9], 15, 9, 20));
    p.add('zinc', boss([390, angle, OUTER + 17], 7, 12, 6));
  }
  // Lifting points
  for (const angle of [78, 102]) {
    p.add('forged', outward(Kit.at(Kit.box(mm(44), mm(30), mm(60), 0.008), 0, mm(14), 0), [330, angle, OUTER]));
    p.add('steel', outward(Kit.at(Kit.ring(mm(11), mm(20), mm(14), 'z', 24), 0, mm(40), 0), [330, angle, OUTER]));
  }
  // Wiring and a drain line around the case, with their clamps
  const loom = OUTER + 26;
  p.add(
    'rubber',
    pipe(
      [
        [330, 15.5, loom],
        [330, 78, loom],
        [335, 160, loom],
        [420, 172, loom],
      ],
      8,
    ),
  );
  p.add(
    'plastic',
    pipe(
      [
        [345, 22, loom - 4],
        [345, 156, loom - 4],
        [440, 166, loom - 4],
      ],
      5,
    ),
  );
  p.add(
    'steel',
    pipe(
      [
        [455, 196, loom - 6],
        [455, 235, loom - 6],
        [500, 246, loom - 6],
      ],
      5.5,
    ),
  );
  for (const angle of [32, 48, 64, 90, 110, 126, 142, 156]) {
    p.add('zinc', outward(Kit.at(Kit.box(mm(12), mm(38), mm(34), 0.004), 0, mm(18), 0), [337, angle, OUTER]));
  }
  // Plugs at their ends
  p.add('plastic', boss([420, 172, OUTER], 15, 38), boss([440, 166, OUTER], 11, 32));
  p.add('zinc', boss([455, 196, OUTER], 10, 30, 6), boss([500, 246, OUTER], 10, 30, 6));
  // Fan speed sensor and its connector
  p.add('steel', boss([228, 142, OUTER + 8], 12, 34, 16));
  p.add('plastic', boss([228, 142, OUTER + 40], 15, 18, 16));
  const plate = outward(Kit.at(block(78, 4, 136), 0, mm(2), 0), [430, 45, OUTER + 2]);
  p.add('steel', plate);
  p.label(['TF-120', 'TURBOFAN 120 kN', 'S/N 0024'], mm(124), mm(66), labelOn([430, 45, OUTER + 8]), {
    color: '#1a1d22',
    metalness: 0.4,
  });
}
