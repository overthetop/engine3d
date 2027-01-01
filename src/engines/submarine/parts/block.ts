import { type BufferGeometry, type Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, onBothSides, perCylinder, plate, slab } from '../shapes';

/** Edges of the welded frame. */
export const FRAME = {
  front: 4.62,
  back: -2.956,
  /** Last bulkhead: the vertical drive stands behind it. */
  rear: dims.mains[10],
  /** Half width of the walls, and of the foot they spread to. */
  wide: 0.84,
  spread: 1,
  foot: 1.23,
  /** Joint between the frame and the top cover. */
  rim: 3.745,
  /** Decks: crankcase, exhaust space, injection space, air space, upper crankcase. */
  decks: [0.99, 1.68, 2.52, 3.12],
  /** Height at which the walls start to spread. */
  knee: 0.99,
  /** Inner edge of the bulkheads beside the manifolds and pumps. */
  waist: 0.42,
  /** Doors of the lower crankcase, in the plane of the sloping wall. */
  door: { y: 0.49, w: 0.44, h: 0.6 },
  /** Openings of the injection space: one for two cylinders. */
  bay: { y: 2.1, w: 1.08, h: 0.62 },
} as const;
const { front, back, rear, wide, spread, foot, rim, decks, knee, waist, door, bay } = FRAME;
const LENGTH = front - back;
const MID = (front + back) / 2;
const TILT = Math.atan2(spread - wide, knee);

/** z of the middle of each pair of cylinders. */
export const pairZ = Array.from({ length: 5 }, (_, i) => dims.cylinders[i * 2] - 0.3048);
/** Radius of the seats for the main bearings. */
export const SEAT = dims.mainR + 0.026;

/** Put a piece from the plane x = 0 onto the sloping wall of the lower crankcase. */
export const slope = (g: BufferGeometry, s: 1 | -1, out = 0): BufferGeometry =>
  Kit.at(g, s * (spread + out), 0, 0, 0, 0, s * TILT);

/** Wall in the plane of a side: y up, z along, with openings. */
function sideWall(y0: number, y1: number, holes: (wall: Shape) => void): BufferGeometry {
  const s = Kit.rect(LENGTH, y1 - y0, 0.01, 0, (y0 + y1) / 2);
  holes(s);
  // The shape's x runs along -z after the turn
  return Kit.at(Kit.ext(s, 0.036, { bevel: 0.005, curve: 2 }).rotateY(Math.PI / 2), 0, 0, MID);
}

/** Cross-section at a main bearing: two saddles, and a narrow web where manifolds and pumps pass. */
function section(): Shape {
  const inside = wide - 0.02;
  const saddle = (cy: number, from: number, to: number): Vec2[] =>
    Array.from({ length: 7 }, (_, i) => {
      const a = from + ((to - from) * i) / 6;
      return [Math.cos(a) * SEAT, cy + Math.sin(a) * SEAT];
    });
  const right: Vec2[] = [
    [0.42, 0],
    [0.44, 0.09],
    [spread - 0.03, 0.09],
    [inside, decks[0]],
    [waist, decks[0]],
    [waist, decks[2]],
    [inside, decks[2]],
    [inside, rim],
    [0.47, rim],
    [0.42, dims.top],
  ];
  const mirrored = right.map(([x, y]): Vec2 => [-x, y]).toReversed();
  const s = Kit.poly([...saddle(0, Math.PI, 0), ...right, ...saddle(dims.top, 0, -Math.PI), ...mirrored]);
  for (const x of [-0.62, 0.62]) {
    s.holes.push(Kit.rectPath(0.24, 0.5, 0.08, x * 1.02, 0.52), Kit.rectPath(0.26, 0.34, 0.08, x, 2.83));
    Kit.hole(s, x < 0 ? -dims.camX : dims.camX, dims.camY, 0.11);
  }
  return s;
}

/** Welded steel frame: walls, decks, bulkheads with the bearing saddles, and the well of the vertical drive. */
export function block(p: Part): void {
  const along = (z: number) => MID - z;
  onBothSides((s) => {
    const lowerWall = sideWall(0.04, knee, (wall) => {
      for (const z of dims.cylinders)
        wall.holes.push(Kit.rectPath(door.w - 0.06, door.h - 0.08, 0.08, along(z), door.y));
    });
    p.add('enamel', slope(lowerWall, s, -0.018));
    const upperWall = sideWall(knee, rim, (wall) => {
      wall.holes.push(Kit.rectPath(6.16, 0.56, 0.04, along(0.998), 1.335));
      for (const z of pairZ) wall.holes.push(Kit.rectPath(bay.w, bay.h, 0.06, along(z), bay.y));
      for (const z of dims.cylinders) wall.holes.push(Kit.rectPath(0.42, 0.4, 0.06, along(z), 3.06));
      wall.holes.push(Kit.rectPath(0.56, 1.1, 0.08, along(dims.driveZ - 0.02), 2.02));
    });
    p.add('enamel', Kit.at(upperWall, s * (wide - 0.018)));
    rails(p, s);
  });
  ends(p);
  const inside = p.addHidden();
  p.mesh('enamel', [...decksOf(), ...bulkheads()], inside);
  // Lifting eyes
  onBothSides((s) => {
    for (const z of [3.14, -1.13])
      p.add('forged', Kit.at(Kit.torus(0.07, 0.02, 'x', 16, 6), s * (wide + 0.05), rim - 0.14, z));
  });
  plate(
    p,
    ['DIESEL ENGINE  10 CYL', '8 1/8 × 10 IN', '1600 HP  720 RPM'],
    [0.42, 0.2],
    [0.8485, 1.84, 4.34],
    Math.PI / 2,
  );
  p.anchors.push([0.85, 1.8, 1], [-0.85, 1.8, 1]);
}

/** Joint with the top cover, ledge over the crankcase, foot, and tapered ribs between the doors. */
function rails(p: Part, s: 1 | -1): void {
  const bar = (w: number, h: number, x: number, y: number) => Kit.at(slab(w, h, LENGTH, 0.008), s * x, y, MID);
  p.add(
    'enamel',
    bar(0.1, 0.05, wide + 0.03, rim - 0.026),
    bar(0.34, 0.06, foot - 0.17, 0.03),
    bar(0.05, 0.05, wide + 0.02, knee),
  );
  p.add(
    'enamel',
    Kit.at(slab(0.04, 0.045, front + 2.1, 0.008), s * (wide + 0.015), decks[1] + 0.03, (front - 2.1) / 2),
  );
  for (const z of [...dims.mains, -2.84]) {
    const rib = Kit.poly([[0, 0.06], [0.2, 0.06], [0.2, 0.1], [0.05, 0.9], [0, 0.96]].map(([x, y]): Vec2 => [s * x, y])); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(rib, 0.05, { bevel: 0 }), s * spread, 0, z, 0, 0, s * TILT));
  }
  for (const z of [...pairZ.map((pair) => pair + 0.6096), pairZ[4] - 0.6096]) {
    if (z < front - 0.1) p.add('enamel', Kit.at(slab(0.03, 0.7, 0.05, 0.006), s * (wide + 0.012), bay.y, z));
  }
}

/** Rear wall, where the lower crankshaft leaves and the blower bolts on, and the frame around the open control end. */
function ends(p: Part): void {
  const half = wide - 0.004;
  // Both crankcases are open below around the crankshaft
  const arc = Array.from({ length: 11 }, (_, i): Vec2 => [-Math.cos((i / 10) * Math.PI) * 0.3, 0.05 + Math.sin((i / 10) * Math.PI) * 0.26]); // prettier-ignore
  const outline: Vec2[] = [[-spread + 0.01, 0.05], ...arc, [spread - 0.01, 0.05], [half, knee], [half, rim], [-half, rim], [-half, knee]]; // prettier-ignore
  const upperArc = Array.from({ length: 9 }, (_, i): Vec2 => {
    const a = 0.571 + (i / 8) * (Math.PI - 1.142);
    return [Math.cos(a) * 0.25, dims.top - Math.sin(a) * 0.25];
  });
  const wall = Kit.poly(outline.flatMap((point): Vec2[] => (point[0] === half && point[1] === rim ? [point, ...upperArc] : [point]))); // prettier-ignore
  wall.holes.push(Kit.rectPath(1.3, 1.25, 0.12, 0, 3.0));
  p.add('enamel', Kit.at(Kit.ext(wall, 0.05, { bevel: 0.006 }), 0, 0, back + 0.025));
  p.add('alu', Kit.at(Kit.ring(0.235, 0.36, 0.04, 'z', 40), 0, 0, back - 0.018));
  for (const y of [1.05, 1.55, 2.05]) p.add('enamel', Kit.at(slab(1.56, 0.05, 0.05, 0.008), 0, y, back - 0.018));
  const rimShape = Kit.poly(outline);
  rimShape.holes.push(Kit.rectPath(1.42, 2.6, 0.1, 0, 2.36), Kit.rectPath(1.36, 0.5, 0.1, 0, 0.66));
  p.add('enamel', Kit.at(Kit.ext(rimShape, 0.05, { bevel: 0.006 }), 0, 0, front - 0.025));
}

/** Decks that hold the liners and close the spaces for exhaust and air. */
const decksOf = (): BufferGeometry[] =>
  decks.map((y, i) => {
    const half = i ? wide - 0.02 : wide;
    const s = Kit.rect(half * 2, dims.mains[0] - rear, 0.01, 0, -(dims.mains[0] + rear) / 2);
    for (const z of dims.cylinders) {
      Kit.hole(s, 0, -z, i === 3 ? 0.3 : 0.276);
      // Seats of the tappet housings
      if (i > 1) for (const x of [-dims.camX, dims.camX]) Kit.hole(s, x, -z, 0.075);
    }
    return Kit.plan(s, y - 0.02, y + 0.02, { bevel: 0, curve: 4 });
  });

function bulkheads(): BufferGeometry[] {
  const last = dims.mains.map((z) => Kit.at(Kit.ext(section(), 0.05, { bevel: 0, curve: 2 }), 0, 0, z));
  // The saddles are as wide as the bearings, and so are the seats of the camshafts
  const seats = dims.mains.flatMap((z) => [0, dims.top].flatMap((y) => [-1, 1].map((s) => Kit.at(slab(0.17, 0.14, 0.15, 0), s * 0.325, y + (y ? -0.072 : 0.072), z)))); // prettier-ignore
  // Two brackets for the bearing behind the vertical drive
  const z = dims.rearMain;
  const rest = [0, dims.top].flatMap((y) => [-1, 1].map((s) => Kit.at(slab(0.22, 0.3, 0.16, 0.01), s * 0.345, y + (y ? -0.152 : 0.152), z))); // prettier-ignore
  const tie = [-1, 1].map((s) => Kit.at(slab(0.42, 0.06, 0.16, 0.01), s * 0.63, 3.62, z));
  return [...last, ...seats, ...rest, ...tie];
}

/** Bolts that hold the frame down to the bed of the boat, with their chocks. */
export function holdbolts(p: Part): void {
  const places = [4.35, ...dims.mains.filter((_, i) => i % 2 === 1).map((z) => z + 0.15), -2.6];
  onBothSides((s) => {
    for (const z of places) {
      const x = s * (foot - 0.1);
      p.add('zinc', ...bolts([[x, 0.075, z]], [0, 1, 0], 0.042));
      p.add('steel', Kit.at(Kit.cyl(0.024, 0.42, 'y', 8, 0), x, -0.05, z), Kit.at(Kit.ring(0.026, 0.075, 0.014, 'y', 12, 0), x, 0.068, z)); // prettier-ignore
      p.add('satin', Kit.at(slab(0.2, 0.06, 0.26, 0.006), x - s * 0.01, -0.032, z));
      p.add('zinc', Kit.at(Kit.hex(0.042, 0.05), x, -0.225, z));
    }
  });
  p.anchors.push([foot - 0.1, 0.08, 1.6], [-foot + 0.1, 0.08, 1.6]);
}

/** Every door of the lower crankcase, as places on the sloping wall. */
export const doorPlaces = (gap: number): Vec3[] =>
  perCylinder((z) => edgeOf(gap).map(([a, b]): Vec3 => [0, door.y + b, z + a]));
const edgeOf = (gap: number) =>
  Kit.along(
    Kit.rect(door.w, door.h - 0.02, 0.1)
      .getPoints(3)
      .map(({ x, y }): Vec2 => [x, y]),
    gap,
  );
