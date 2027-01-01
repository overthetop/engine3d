import type { BufferGeometry } from 'three';
import type { Part } from '../../../modeling/part';
import { BOOSTER_BLADES, BOOSTER_HUB, BOOSTER_TIP, BOOSTER_VANES } from '../dims';
import { type JetMoving, turning } from '../moving';
import { around, blades, bolts, boss, point, rib, ring, turned } from '../shapes';

const HUB = BOOSTER_HUB[0][1];
const DRUM = HUB - 14;

/** Drum behind the fan that carries the three rings of booster blades. */
export function boosterspool(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh(
    'titanium',
    [
      turned([[245, 256], [262, 262], [300, 292], [334, 326], [342, DRUM], [590, DRUM], [590, DRUM - 8], [345, DRUM - 8], [300, 280], [262, 250], [257, 202], [257, 178], [245, 178], [245, 256]], 70), // prettier-ignore
      ...BOOSTER_BLADES.map((row) => rib(row.from - 3, row.to + 3, DRUM - 4, HUB - 5, 70)),
    ],
    group,
  );
  // Knife-edge seals that turn just under the vanes
  const seals: BufferGeometry[] = [];
  for (const { from, to } of BOOSTER_VANES.slice(1)) {
    for (const k of [0.3, 0.7]) {
      const at = from + (to - from) * k;
      seals.push(turned([[at - 2, DRUM - 1], [at, DRUM + 6], [at + 2, DRUM - 1]], 52)); // prettier-ignore
    }
  }
  p.mesh('steel', seals, group);
  p.mesh('bolt', bolts(36, [257, 190], 6, 9), group);
  p.anchors.push(point([300, 70, 292]));
}

/** Three rings of blades; their roots slide into grooves around the drum. */
export function boosterblades(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  for (const row of BOOSTER_BLADES) {
    p.mesh('satin', blades(row, { root: [44, 14], tip: [56, 44] }, 3.5), group);
    p.mesh('titanium', [ring(row.from - 2, row.to + 2, HUB - 5, HUB, 70)], group);
  }
  p.anchors.push(point([395, 70, 420]));
}

/** Four rings of fixed vanes between the blades, and the first of them in front of all. */
export function boostervanes(p: Part): void {
  for (const [i, row] of BOOSTER_VANES.entries()) {
    p.add('satin', blades(row, i ? { root: [-44, -4], tip: [-36, -4] } : { root: [2, 26], tip: [2, 30] }));
    p.add('alu', rib(row.from - 2, row.to + 2, HUB - 5, HUB + 1, 70));
    p.add('titanium', ring(row.from - 2, row.to + 2, row.tip, row.tip + 4, 70));
  }
  p.anchors.push(point([357, 70, 420]));
}

/** Case of the booster, and the lip that splits the air between core and bypass. */
export function boostercase(p: Part): void {
  const inner = [...BOOSTER_TIP].reverse().map(([s, r]) => [s, r + 4] as const);
  p.add(
    'titanium',
    turned([[322, 444], [328, 450], [350, 459], [400, 466], [470, 469], [553, 469], [553, 458], [470, 455], [553, 434], [612, 428], [612, 440], [624, 440], ...inner, [322, 444]], 88), // prettier-ignore
  );
  // Strips the blade tips run against
  const inside = p.addHidden();
  const strips = BOOSTER_BLADES.map(({ from, to, tip }) => ring(from - 2, to + 2, tip - 0.6, tip + 5, 70));
  p.mesh('filter', strips, inside);
  p.add('bolt', bolts(48, [611, 434], 5, 7, 'front'));
  p.add('steel', around(boss([505, 90, 466], 7, 3, 12), 12));
  p.anchors.push(point([380, 60, 462]));
}
