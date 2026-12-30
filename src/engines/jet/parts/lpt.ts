import type { BufferGeometry } from 'three';
import type { Part } from '../../../modeling/part';
import { LPT_BLADES, LPT_VANES } from '../dims';
import type { JetMoving } from '../moving';
import { blades, bolts, point, rib, ring, turned } from '../shapes';

/** Four turbine wheels that drive the fan. */
export function lpt(p: Part, moving: JetMoving): void {
  const group = (moving.lpt = p.addGroup());
  const inside = p.addHidden(group);
  const fins: BufferGeometry[] = [];
  for (const [i, row] of LPT_BLADES.entries()) {
    const parent = i < 3 ? inside : group; // the last wheel shows from behind
    const sides = i < 3 ? 64 : 88;
    const { from, to, hub, tip } = row;
    p.mesh(
      'nickel',
      blades({ ...row, tip: tip - 9 }, { root: [-38, 54], tip: [-8, 60], thickness: 0.13 }, 0, i < 3 ? 4 : 5),
      parent,
    );
    // The tips join into a ring with two sharp fins, which keeps gas from slipping past
    p.mesh(
      'nickel',
      [ring(from - 1, to + 1, tip - 11, tip - 6, sides), rib(from - 4, to + 4, hub - 6, hub, sides)],
      parent,
    );
    for (const at of [from + 10, to - 10]) fins.push(turned([[at - 2, tip - 7], [at, tip], [at + 2, tip - 7]], 64)); // prettier-ignore
    const middle = (from + to) / 2;
    p.mesh('nickel', [turned([[from, hub - 5], [to, hub - 5], [to, hub - 24], [middle + 4, hub - 34], [middle + 4, 262], [middle + 14, 250], [middle + 14, 228], [middle - 14, 228], [middle - 14, 250], [middle - 4, 262], [middle - 4, hub - 34], [from, hub - 24], [from, hub - 5]], 48)], parent); // prettier-ignore
  }
  p.mesh('steel', fins, inside);
  // Arms that join the disks, with seals under the vanes
  for (const { from, to, hub } of LPT_VANES.slice(1)) {
    p.mesh('forged', [ring(from - 14, to + 14, hub - 26, hub - 20, 72)], inside);
    p.mesh(
      'steel',
      [0.3, 0.7].map((k) => ring(from + (to - from) * k - 1.5, from + (to - from) * k + 1.5, hub - 21, hub - 11, 72)),
      inside,
    );
  }
  // Cone to the inner shaft
  p.mesh('forged', [turned([[1996, 330], [2008, 330], [2040, 240], [2056, 130], [2066, 86], [2110, 78], [2110, 57], [2010, 57], [2010, 70], [2046, 82], [2040, 130], [2024, 240], [1996, 312], [1996, 330]], 72)], inside); // prettier-ignore
  p.mesh('steel', [ring(2110, 2140, 57, 84, 64)], inside);
  p.mesh('bolt', bolts(40, [2008, 322], 5, 8), inside);
  p.anchors.push(point([2090, 90, 500]));
}
