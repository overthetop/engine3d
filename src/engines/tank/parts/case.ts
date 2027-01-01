import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { arc, BANKS, flipped, inBank, mirrored, nutsOn, slab, zsOf } from '../shapes';

/** Front and rear of the crankcase, and the wall in front of the gears at its rear. */
export const CASE = { front: 3.1, rear: -3.62, gearWall: -3.05 };
/** Bottom of the crankcase, where the oil pan is bolted on. */
export const RAIL_Y = -0.77;
/** Half the width of the cylinder decks across the bore. */
const DECK = 0.54;
/** Floor of the V. Everything between the banks stands on it. */
export const FLOOR_Y = 1.13;

/** Right half of the gear chamber at the rear: round the crank gear and out to the generator. Open at the top and bottom. */
const SIDE: readonly Vec2[] = [
  [1.12, RAIL_Y],
  [1.42, -0.74],
  [1.82, -0.6],
  [1.97, -0.38],
  [1.97, -0.1],
  [1.82, 0.1],
  [1.36, 0.2],
  [1.02, 0.52],
  [0.8, 0.92],
  [0.8, 1.19],
];
const CHAMBER: readonly Vec2[] = mirrored(SIDE);

/** One aluminum casting that carries everything. */
export function crankcase(p: Part): void {
  for (const bank of BANKS) deck(p, bank);
  const length = CASE.front - CASE.gearWall;
  const middle = (CASE.front + CASE.gearWall) / 2;
  const skin: Vec2[] = [
    [0.95, RAIL_Y],
    [1.14, RAIL_Y],
    [1.14, RAIL_Y + 0.08],
    [1.05, RAIL_Y + 0.14],
    [1.01, -0.1],
    inBank(1.05, DECK),
    inBank(1.05, DECK - 0.09),
    [0.92, -0.1],
  ];
  for (const side of [1, -1]) {
    p.add('case', Kit.at(Kit.ext(Kit.poly(flipped(skin, side)), length, { bevel: 0.01 }), 0, 0, middle));
    flank(p, side);
  }
  p.add('case', Kit.at(Kit.box(0.76, 0.07, length - 0.02, 0.012), 0, FLOOR_Y - 0.035, middle));
  for (const z of dims.mains) p.add('case', Kit.at(Kit.ext(web(), 0.2, { bevel: 0, curve: 12 }), 0, 0, z));
  // Front flange for the damper housing, and the gear chamber at the rear
  const front = Kit.poly(mirrored([[1.14, RAIL_Y], [1.14, -0.6], [1.06, -0.1], inBank(1.15, DECK), inBank(1.15, -DECK), [0.36, FLOOR_Y]])); // prettier-ignore
  Kit.hole(front, 0, 0, 0.8);
  p.add('case', Kit.at(Kit.ext(front, 0.08, { bevel: 0.012, curve: 24 }), 0, 0, CASE.front - 0.04));
  const inner = Kit.inset(CHAMBER, 0.055).slice(1, SIDE.length - 1);
  const half: Vec2[] = [...SIDE, [0.745, 1.19], ...inner.reverse(), [1.065, RAIL_Y]];
  for (const side of [1, -1]) {
    const shape = Kit.poly(flipped(half, side));
    const depth = CASE.gearWall - CASE.rear;
    p.add('case', Kit.at(Kit.ext(shape, depth, { bevel: 0.008 }), 0, 0, CASE.rear + depth / 2));
    p.add('deck', Kit.at(Kit.ext(shape, 0.004, { bevel: 0 }), 0, 0, CASE.rear - 0.002));
  }
  const wall = Kit.poly(Kit.inset(CHAMBER, 0.02));
  Kit.hole(wall, 0, 0, 0.32);
  p.add('case', Kit.at(Kit.ext(wall, 0.06, { bevel: 0, curve: 18 }), 0, 0, CASE.gearWall + 0.01));
  const studs = Kit.along(Kit.inset(CHAMBER, 0.035), 0.42);
  p.add('zinc', studs.map(([x, y]) => Kit.at(Kit.cyl(0.02, 0.1, 'z', 8, 0), x, y, CASE.rear - 0.03))); // prettier-ignore
  p.label(['1R  2R  3R', 'RIGHT'], 0.9, 0.16, [1.09, 0.18, 1.2, 0, Math.PI / 2, 0], { color: '#8f9294', metalness: 0.5, roughness: 0.6 }); // prettier-ignore
  p.anchors.push([1.05, -0.2, 2.9], [-1.05, -0.2, 2.9], [1.05, -0.2, -2.6], [0, 0.3, 3.1]);
}

/** Plate on which the six cylinders of a bank stand. */
function deck(p: Part, bank: 0 | 1): void {
  const middle = (CASE.front + CASE.gearWall) / 2;
  const plate = Kit.rect(DECK * 2, CASE.front - CASE.gearWall, 0.03, 0, -middle);
  for (const z of zsOf(bank)) Kit.hole(plate, 0, -z, 0.412);
  p.addBank(bank, 'case', Kit.plan(plate, dims.baseY - 0.11, dims.baseY - 0.004, { bevel: 0, curve: 12 }));
  for (const z of zsOf(bank)) p.addBank(bank, 'deck', Kit.at(Kit.ring(0.412, 0.472, 0.004, 'y', 28, 0), 0, dims.baseY - 0.002, z)); // prettier-ignore
}

/** Ribs, oil gallery, tie rod pads and mounts on one side. */
function flank(p: Part, side: number): void {
  const lean = side * -0.06;
  for (const z of [2.38, 1.43, 0.48, -0.47, -1.42, -2.37]) p.add('case', Kit.at(Kit.box(0.06, 0.62, 0.05, 0.012), side * 1.04, -0.32, z, 0, 0, lean)); // prettier-ignore
  p.add('case', Kit.at(Kit.cyl(0.075, 6.05, 'z', 18), side * 1.045, 0.06, 0.02));
  for (const z of [3.06, -2.99]) p.add('brass', Kit.at(Kit.hex(0.045, 0.05, 'z'), side * 1.045, 0.06, z));
  for (const z of dims.mains) p.add('case', Kit.at(slab(0.07, 0.17, 0.27), side * 1.05, TIE.y, z));
  for (const z of [-2.0, 2.0]) {
    const pad = Kit.ext(Kit.rect(0.5, 0.26, 0.04), 0.1, { bevel: 0.014, curve: 5 }).rotateY(Math.PI / 2);
    p.add('case', Kit.at(pad, side * 1.07, -0.18, z));
    for (const dz of [-0.17, 0.17]) p.add('dark', Kit.at(Kit.cyl(0.035, 0.004, 'x', 12, 0), side * 1.122, -0.18, z + dz)); // prettier-ignore
  }
}

/** Wall that carries a main bearing, and its seat. */
function web(): Shape {
  const shape = Kit.poly([
    [0.97, 0],
    inBank(1.06, DECK - 0.03),
    inBank(1.06, 0.42),
    inBank(0.74, 0.42),
    inBank(0.74, -0.41),
    [0.3, 1.1],
    [-0.3, 1.1],
    inBank(0.74, -0.41, -1),
    inBank(0.74, 0.42, -1),
    inBank(1.06, 0.42, -1),
    inBank(1.06, DECK - 0.03, -1),
    [-0.97, 0],
    [-SEAT, 0],
  ]);
  shape.absarc(0, 0, SEAT, Math.PI, 0, true);
  return shape;
}

/** Radius of the seat of a main bearing. */
const SEAT = 0.3;
/** The tie rods pass below the journals. */
const TIE = { y: -0.43, dz: 0.062 };
/** Four studs hold each cap. */
const STUDS: readonly Vec2[] = [
  [0.4, -0.055],
  [0.4, 0.055],
  [0.6, -0.055],
  [0.6, 0.055],
];

/** Seven forged caps that carry the crankshaft from below, with their nuts and washer plates. */
export function maincaps(p: Part): void {
  const shape = Kit.poly([
    [SEAT, 0],
    ...arc(0, 0, SEAT, 0, -180, 20),
    [-0.915, -0.004],
    [-0.915, -0.5],
    [-0.74, -0.52],
    [-0.7, -0.34],
    [-0.36, -0.34],
    [-0.3, -0.52],
    [0.3, -0.52],
    [0.36, -0.34],
    [0.7, -0.34],
    [0.74, -0.52],
    [0.915, -0.5],
    [0.915, -0.004],
  ].reverse() as Vec2[]); // prettier-ignore
  for (const z of dims.mains) {
    p.add('alu', Kit.at(Kit.ext(shape.clone(), 0.2, { bevel: 0.008, curve: 6 }), 0, 0, z));
    for (const side of [1, -1]) {
      p.add('zinc', Kit.at(slab(0.34, 0.014, 0.18), side * 0.5, -0.347, z));
      for (const [x, dz] of STUDS) {
        p.add('zinc', Kit.at(Kit.hex(0.0395, 0.06), side * x, -0.384, z + dz));
        p.add('steel', Kit.at(Kit.cyl(0.022, 0.03, 'y', 8, 0), side * x, -0.427, z + dz));
      }
    }
    p.anchors.push([0, -0.52, z]);
  }
}

/** Two long tie rods pass through each cap and both walls of the crankcase. */
export function tierods(p: Part): void {
  for (const z of dims.mains) {
    for (const dz of [-TIE.dz, TIE.dz]) {
      p.add('steel', Kit.at(Kit.cyl(0.027, 2.32, 'x', 10, 0), 0, TIE.y, z + dz));
      for (const s of [1, -1]) p.add('zinc', Kit.at(Kit.hex(0.0399, 0.045, 'x'), s * 1.125, TIE.y, z + dz));
    }
    for (const s of [1, -1]) {
      p.add('zinc', Kit.at(slab(0.014, 0.1, 0.24), s * 1.094, TIE.y, z));
      p.anchors.push([s * 1.12, TIE.y, z]);
    }
  }
}

/** Fourteen halves of plain bearings. The two in the middle have collars that hold the crankshaft in place. */
export function mainbearings(p: Part): void {
  const half = new Shape();
  half.absarc(0, 0, SEAT - 0.001, 0.02, Math.PI - 0.02, false);
  half.absarc(0, 0, dims.journalR + 0.0004, Math.PI - 0.02, 0.02, true);
  const collar = new Shape();
  collar.absarc(0, 0, 0.35, 0.02, Math.PI - 0.02, false);
  collar.absarc(0, 0, dims.journalR + 0.006, Math.PI - 0.02, 0.02, true);
  for (const turn of [0, Math.PI]) {
    for (const z of dims.mains) {
      p.add('bronze', Kit.at(Kit.ext(half, z ? 0.24 : 0.29, { bevel: 0, curve: 9 }), 0, 0, z, 0, 0, turn));
      p.add('dark', Kit.at(Kit.cyl(0.016, 0.004, 'y', 8, 0), 0, turn ? -SEAT : SEAT, z));
    }
    for (const s of [1, -1]) p.add('bronze', Kit.at(Kit.ext(collar, 0.022, { bevel: 0, curve: 9 }), 0, 0, s * 0.134, 0, 0, turn)); // prettier-ignore
  }
  p.anchors.push(...dims.mains.map((z) => [0, 0.3, z] as const));
}

/** Two halves that close the gear chamber round the crankshaft, and the split seal between them. */
export function oilseal(p: Part): void {
  const half = new Shape();
  half.absarc(0, 0, 0.8, 0, Math.PI, false);
  half.absarc(0, 0, 0.45, Math.PI, 0, true);
  const z = CASE.rear - 0.01;
  for (const turn of [0, Math.PI]) p.add('case', Kit.at(Kit.ext(half, 0.07, { bevel: 0.01, curve: 12 }), 0, 0, z, 0, 0, turn)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.ring(0.425, 0.46, 0.05, 'z', 36), 0, 0, z + 0.005));
  p.add('zinc', Kit.at(Kit.ring(0.455, 0.53, 0.014, 'z', 36), 0, 0, z - 0.042));
  const holes = Kit.circle(20, 0.74, 0.157).concat(Kit.circle(6, 0.5, 0.52));
  p.add('zinc', nutsOn(holes.slice(0, 20), z - 0.035, -1, 0.024, 0.03), nutsOn(holes.slice(20), z - 0.05, -1, 0.016, 0.02)); // prettier-ignore
  p.anchors.push([0, 0.6, z], [0, -0.6, z]);
}
