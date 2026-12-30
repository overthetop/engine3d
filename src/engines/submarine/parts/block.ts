import type { Shape } from 'three';
import { type BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides, plate } from '../shapes';

export const FRAME = {
  front: 4.13,
  /** Behind the last cylinder, and behind the vertical drive. */
  rear: -2.05,
  back: -2.88,
  /** Half width of the crankcases, and of the narrow part between them. */
  wide: 0.58,
  waist: 0.36,
  foot: -0.35,
  /** Joint between the frame and the top cover. */
  rim: 3.2,
  lowDeck: 0.8,
  highDeck: 2.39,
  /** Openings in the crankcase walls: height of the middle, and size. */
  doors: [
    { y: 0.17, h: 0.6 },
    { y: 2.95, h: 0.28 },
  ],
  doorW: 0.92,
} as const;
const { front, rear, back, wide, waist, foot, rim, lowDeck, highDeck } = FRAME;
const LENGTH = front - rear;
const MID = (front + rear) / 2;
const JOURNAL = 0.142;

/** z of the middle of each door: one serves two cylinders. */
export const doorZ = Array.from({ length: 5 }, (_, i) => 3.45 - i * 1.2);

/** Cross-section of the frame: wide at both crankcases, narrow at the cylinders. */
function section(): Shape {
  const inside = wide - 0.004; // the walls cover the edges
  const right: Vec2[] = [
    [inside, foot],
    [inside, lowDeck],
    [waist - 0.004, lowDeck],
    [waist - 0.004, highDeck],
    [inside, highDeck],
    [inside, rim],
  ];
  return Kit.poly([...right, ...right.map(([x, y]): Vec2 => [-x, y]).toReversed()]);
}

/** Wall in the plane of a side: y up, z along, with openings. */
function sideWall(x: number, y0: number, y1: number, holes: (wall: Shape) => void): BufferGeometry {
  const s = Kit.rect(LENGTH, y1 - y0, 0.01, 0, (y0 + y1) / 2);
  holes(s);
  // The shape's x runs along -z after the turn
  return Kit.at(Kit.ext(s, 0.036, { bevel: 0.005, curve: 4 }).rotateY(Math.PI / 2), x, 0, MID);
}

/** Welded steel frame: walls, decks, bearing bulkheads, and the box around the vertical drive. */
export function block(p: Part): void {
  const { cylinders, mains, top } = dims;
  const along = (z: number) => MID - z;
  onBothSides((s) => {
    const x = s * (wide - 0.018);
    FRAME.doors.forEach(({ y, h }, i) => {
      const [y0, y1] = i ? [highDeck, rim] : [foot, lowDeck];
      p.add('enamel', sideWall(x, y0, y1, (wall) => doorZ.forEach((z) => wall.holes.push(Kit.rectPath(FRAME.doorW, h, 0.1, along(z), y))))); // prettier-ignore
    });
    p.add(
      'enamel',
      sideWall(s * (waist - 0.018), lowDeck, highDeck, (wall) => {
        for (const z of cylinders) {
          wall.holes.push(
            Kit.rectPath(0.34, 0.17, 0.05, along(z), 1.105),
            Kit.rectPath(0.4, 0.26, 0.05, along(z), 2.1),
          );
          Kit.hole(wall, along(z), top / 2, 0.06);
          Kit.hole(wall, along(z), 1.42, 0.05);
        }
      }),
    );
    // Rails: the joint with the top cover, and the foot with its holding-down bolts
    p.add(
      'enamel',
      Kit.at(Kit.box(0.08, 0.05, front - back, 0.008), s * (wide + 0.01), rim - 0.026, (front + back) / 2),
    );
    p.add(
      'enamel',
      Kit.at(Kit.box(0.24, 0.06, front - back, 0.01), s * (wide + 0.08), foot + 0.03, (front + back) / 2),
    );
    p.add('bolt', ...bolts([3.9, 2.85, 1.65, 0.45, -0.75, -1.95, -2.7].map((z): Vec3 => [s * (wide + 0.14), foot + 0.06, z]), [0, 1, 0], 0.036)); // prettier-ignore
    mains.forEach((z, i) => {
      // Every second bearing stands behind the middle of a door, so there is room for a low gusset only
      const behindDoor = i % 2 === 1;
      const gusset = foot + (behindDoor ? 0.14 : 0.3);
      if (!behindDoor && i % 10)
        p.add('enamel', Kit.at(Kit.box(0.05, 0.66, 0.03, 0.006), s * (wide + 0.02), 0.25 - 0.1, z));
      p.add('enamel', Kit.at(Kit.loft([{ y: foot + 0.05, w: 0.16, d: 0.03, r: 0.004, x: s * (wide + 0.07) }, { y: gusset, w: 0.03, d: 0.03, r: 0.004, x: s * (wide + 0.008) }]), 0, 0, z)); // prettier-ignore
    });
  });
  decks(p);
  // A bulkhead at every main bearing, with the bearing shells and the bolts of the caps
  mains.forEach((z, i) => {
    const s = section();
    for (const y of [0, top]) Kit.hole(s, 0, y, JOURNAL + 0.012);
    if (i % 10) for (const y of [1, 1.6, 2.2]) Kit.hole(s, 0, y, 0.13);
    p.add(
      'enamel',
      Kit.at(Kit.ext(s, 0.05, { bevel: 0, curve: 7 }), 0, 0, i ? (i === 10 ? rear + 0.03 : z) : front - 0.03),
    );
    for (const y of [0, top]) {
      const down = y ? 1 : -1;
      p.add('bronze', Kit.at(Kit.ring(JOURNAL, JOURNAL + 0.016, 0.17, 'z', 22, 0), 0, y, z));
      p.add('forged', Kit.at(Kit.ring(JOURNAL + 0.016, 0.215, 0.13, 'z', 22, 0), 0, y, z));
      for (const x of [-0.2, 0.2]) {
        p.add('forged', Kit.at(Kit.box(0.1, 0.16, 0.13, 0), x, y + down * 0.06, z));
        p.add('bolt', ...bolts([[x + Math.sign(x) * 0.015, y + down * 0.14, z]], [0, down, 0], 0.026));
      }
    }
  });
  driveBox(p);
  // Lifting eyes
  onBothSides((s) => {
    for (const z of [2.85, -0.75])
      p.add('forged', Kit.at(Kit.torus(0.06, 0.018, 'x', 20, 8), s * (wide + 0.045), rim - 0.1, z));
  });
  plate(p, ['MARINE DIESEL  10 CYL', '200 × 2 × 250 mm', '1600 HP  720 RPM'], [0.42, 0.2], [0, 1.9, front + 0.0075], 0);
  p.anchors.push([0, 1.6, 1.05]);
}

/** Decks that hold the liners: top and bottom, and two that close the water space around the jackets. */
function decks(p: Part): void {
  for (const [y, half, r] of [
    [lowDeck, wide, 0.24],
    [1.24, waist, 0.277],
    [1.97, waist, 0.277],
    [highDeck, wide, 0.24],
  ]) {
    const s = Kit.rect(half * 2 - 0.02, LENGTH - 0.02, 0.01, 0, -MID);
    for (const z of dims.cylinders) Kit.hole(s, 0, -z, r);
    p.add('enamel', Kit.plan(s, y - 0.02, y + 0.02, { bevel: 0, curve: 9 }));
  }
}

/** Box behind the cylinders. The crankshaft leaves through its rear wall. */
function driveBox(p: Part): void {
  const z = (rear + back) / 2;
  const half = 0.43;
  onBothSides((s) => {
    const s1 = Kit.rect(rear - back, rim - foot, 0.01, 0, (rim + foot) / 2);
    s1.holes.push(Kit.rectPath(0.52, 0.62, 0.08, 0, 1.6));
    p.add('enamel', Kit.at(Kit.ext(s1, 0.036, { bevel: 0.005 }).rotateY(Math.PI / 2), s * half, 0, z));
    for (const y of [0.3, 0.95, 2.25, 2.85])
      p.add('enamel', Kit.at(Kit.box(0.03, 0.03, 0.78, 0.005), s * (half + 0.03), y, z));
  });
  const wall = Kit.rect(half * 2 + 0.03, rim - foot, 0.01, 0, (rim + foot) / 2);
  Kit.hole(wall, 0, 0, 0.16);
  p.add('enamel', Kit.at(Kit.ext(wall, 0.04, { bevel: 0.005, curve: 16 }), 0, 0, back + 0.02));
  p.add('alu', Kit.at(Kit.ring(0.142, 0.25, 0.03, 'z', 36), 0, 0, back - 0.012));
  for (const y of [0.8, 1.6, 2.4]) p.add('enamel', Kit.at(Kit.box(0.8, 0.04, 0.03, 0.006), 0, y, back - 0.012));
}
