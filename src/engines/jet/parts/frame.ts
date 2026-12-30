import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { hiddenGroup } from '../moving';
import { around, blade, blades, bolts, boss, mm, outward, point, rib, ring, shell, turned } from '../shapes';

const { coreCowlR, ductR } = dims;
const FRONT = 552;
const REAR = 930;

/** The duct that leads the air down from the booster to the core: outer and inner wall. */
const OUTER_WALL: readonly Vec2[] = [
  [627, 410],
  [680, 398],
  [730, 372],
  [790, 330],
  [840, 296],
  [880, 276],
  [893, 271],
];
const INNER_WALL: readonly Vec2[] = [
  [600, 336],
  [650, 334],
  [710, 306],
  [770, 256],
  [830, 194],
  [870, 156],
  [893, 142],
];

/** Fan frame: the backbone, with the outlet vanes, the struts and the front bearings. */
export function frame(p: Part): void {
  addOuterRing(p);
  // Core cowl, and the walls of the duct inside it
  p.add('skin', turned([[FRONT + 4, coreCowlR], [900, coreCowlR + 6], [REAR, coreCowlR + 2], [REAR, coreCowlR - 10], [FRONT + 4, coreCowlR - 8], [FRONT + 4, coreCowlR]], 112)); // prettier-ignore
  p.add('case', shell(OUTER_WALL, -6, 72), shell(INNER_WALL, 6, 72), ring(893, 901, 262, 322, 72));
  // Ribs that tie the duct to the cowl
  p.add('case', ring(700, 708, 392, coreCowlR - 6, 72), ring(872, 880, 280, coreCowlR - 4, 72));
  p.add(
    'titanium',
    blades(
      { count: 52, from: 566, to: 676, hub: coreCowlR, tip: ductR },
      { root: [-42, 4], tip: [-32, 2], thickness: 0.085 },
      -1.5,
      7,
    ),
  );
  addStruts(p);
  addBearings(p);
  addMounts(p);
  p.anchors.push(point([800, 66, 700]), point([900, 100, 790]));
}

function addOuterRing(p: Part): void {
  p.add(
    'skin',
    turned(
      [
        [541, 814],
        [550, 814],
        [551, 796],
        [REAR - 10, 796],
        [REAR - 9, 812],
        [REAR, 812],
        [REAR, ductR],
        [541, ductR],
        [541, 814],
      ],
      112,
    ),
  );
  for (const place of [620, 700, 880]) p.add('skin', rib(place - 4, place + 4, 795, 811, 112));
  p.add('bolt', bolts(60, [551, 806], 5, 8), bolts(60, [REAR - 9, 806], 5, 8, 'front'));
}

/** Twelve arms through the bypass air, eight through the core air. The ones at the bottom hide the radial shaft. */
function addStruts(p: Part): void {
  const strut = (inner: number, outer: number, from: number, to: number, thickness: number): BufferGeometry =>
    blade(
      [inner, outer].map((r) => ({ r, from, to, inlet: 0, outlet: 0, thickness })),
      7,
    );
  p.add('skin', around(strut(coreCowlR - 4, ductR + 3, 728, 884, 0.24), 12), around(Kit.at(strut(coreCowlR - 4, ductR + 3, 716, 890, 0.38), 0, 0, 0, 0, 0, Math.PI), 1)); // prettier-ignore
  p.add('case', around(strut(250, 348, 742, 866, 0.36), 8));
  for (let i = 0; i < 12; i++) {
    const angle = i * 30;
    if (angle !== 270) p.add('case', boss([806, angle, 793], 34, 12, 24), boss([806, angle, 804], 9, 14, 6));
  }
}

/** Cones that carry the bearings of both shafts. */
function addBearings(p: Part): void {
  const inside = hiddenGroup(p);
  const cones = [
    shell([[620, 330], [560, 226], [470, 132], [436, 112]], -7, 72), // prettier-ignore
    shell([[770, 250], [790, 160], [842, 112]], -7, 72), // prettier-ignore
  ];
  p.mesh('case', cones, inside);
  p.mesh('steel', [ring(426, 456, 98, 113, 64), ring(842, 868, 98, 114, 64)], inside);
  p.mesh('bronze', [ring(432, 450, 80, 98, 64)], inside);
  p.mesh('bolt', bolts(20, [444, 120], 5, 8, 'front'), inside);
}

/** Where the engine hangs from the wing: a yoke on top of the hub, and pads on the ring. */
function addMounts(p: Part): void {
  for (const angle of [66, 114]) {
    p.add('forged', outward(Kit.at(Kit.box(mm(70), mm(56), mm(54), 0.012), 0, mm(22), 0), [903, angle, coreCowlR]));
    p.add('steel', outward(Kit.at(Kit.cyl(mm(15), mm(66), 'z', 20), 0, mm(34), 0), [903, angle, coreCowlR]));
  }
  p.add('forged', outward(Kit.at(Kit.box(mm(150), mm(34), mm(60), 0.012), 0, mm(16), 0), [903, 90, coreCowlR + 2]));
  for (const angle of [252, 288]) {
    p.add('forged', outward(Kit.at(Kit.box(mm(40), mm(40), mm(36), 0.008), 0, mm(16), 0), [660, angle, 796]));
  }
}
