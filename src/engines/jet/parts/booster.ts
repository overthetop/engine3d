import type { BufferGeometry } from 'three';
import type { Part } from '../../../modeling/part';
import { BOOSTER_BLADES, BOOSTER_HUB, BOOSTER_TIP, BOOSTER_VANES } from '../dims';
import { hiddenGroup, type JetMoving, movingGroup } from '../moving';
import { around, blades, bolts, boss, point, rib, ring, turned } from '../shapes';

const HUB = BOOSTER_HUB[0][1];
const DRUM = HUB - 14;

/** Three rings of blades on a drum behind the fan. */
export function booster(p: Part, moving: JetMoving): void {
  const group = (moving.booster = movingGroup(p));
  const inside = hiddenGroup(p, group);
  for (const [i, row] of BOOSTER_BLADES.entries()) {
    p.mesh('satin', blades(row, { root: [44, 14], tip: [56, 44] }, 3.5), i ? inside : group);
    p.mesh('titanium', [rib(row.from - 3, row.to + 3, DRUM - 4, HUB, 88)], group);
  }
  p.mesh(
    'titanium',
    [
      turned(
        [
          [250, 256],
          [262, 262],
          [300, 292],
          [334, 326],
          [342, DRUM],
          [590, DRUM],
          [590, DRUM - 8],
          [345, DRUM - 8],
          [300, 280],
          [262, 250],
          [262, 196],
          [250, 196],
          [250, 256],
        ],
        88,
      ),
    ],
    group,
  );
  // Knife-edge seals that turn just under the vanes
  const seals: BufferGeometry[] = [];
  for (const { from, to } of BOOSTER_VANES.slice(1)) {
    for (const k of [0.3, 0.7]) {
      const at = from + (to - from) * k;
      seals.push(turned([[at - 2, DRUM - 1], [at, DRUM + 6], [at + 2, DRUM - 1]], 72)); // prettier-ignore
    }
  }
  p.mesh('steel', seals, group);
  p.mesh('bolt', bolts(36, [261, 222], 7, 12), group);
  p.anchors.push(point([395, 70, 420]));
}

/** Fixed vanes around the booster, and the lip that splits the air. */
export function boostercase(p: Part): void {
  const inner = [...BOOSTER_TIP].reverse();
  p.add(
    'titanium',
    turned(
      [
        [322, 442],
        [328, 450],
        [350, 459],
        [400, 466],
        [470, 469],
        [553, 469],
        [553, 458],
        [470, 455],
        [553, 432],
        [612, 426],
        [612, 440],
        [624, 440],
        ...inner,
        [322, 442],
      ],
      112,
    ),
  );
  const inside = hiddenGroup(p);
  for (const [i, row] of BOOSTER_VANES.entries()) {
    const parent = i ? inside : p.content;
    p.mesh('satin', blades(row, i ? { root: [-44, -4], tip: [-36, -4] } : { root: [2, 26], tip: [2, 30] }), parent);
    p.mesh('alu', [rib(row.from - 2, row.to + 2, HUB - 5, HUB + 1, 88)], parent);
  }
  // Strips the blade tips run against
  for (const { from, to, tip } of BOOSTER_BLADES)
    p.mesh('filter', [ring(from - 2, to + 2, tip - 0.6, tip + 4, 88)], inside);
  p.add('bolt', bolts(48, [611, 434], 5, 7, 'front'));
  p.add('steel', around(boss([505, 90, 466], 7, 3, 12), 12));
  p.anchors.push(point([380, 60, 462]));
}
