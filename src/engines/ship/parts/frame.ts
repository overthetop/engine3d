import type { BufferGeometry } from 'three';
import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { chainDims, dims, FRAME } from '../dims';
import { bar, nuts, onWall, wallX } from '../shapes';

const { top } = FRAME;
const LENGTH = 4.4;
const SIDES = [1, -1] as const;
type Side = (typeof SIDES)[number];
/** Crankcase doors: a large one at the crank and a smaller one at the crosshead. */
const DOORS = [
  { y: 0.72, w: 0.44, h: 0.66 },
  { y: 1.98, w: 0.38, h: 0.6 },
];

/** A-shaped frame box with crosshead guides, crankcase doors and the chain casing. */
export function frame(p: Part): void {
  for (const side of SIDES) wall(p, side);
  for (const end of SIDES) endPlate(p, end);
  for (const z of dims.mains) crossWall(p, z);
  chainCase(p);
  // Plate that separates the crankcase from the scavenge space
  const deck = Kit.rect(2 * wallX(top), LENGTH, 0.02);
  for (const z of dims.bores) Kit.hole(deck, 0, -z, 0.16);
  p.add('enamel', Kit.plan(deck, top - 0.05, top, { bevel: 0.006, curve: 10 }));
  for (const side of SIDES) {
    const place = [side * (wallX(1.44) + 0.018), 1.44, side * 0.34, 0, (side * Math.PI) / 2, 0];
    p.label('6 × 500', 0.5, 0.13, place, { color: '#e9f1ee', metalness: 0, roughness: 0.5 });
  }
  dims.bores.forEach((z) => p.anchors.push([wallX(2), 2, z]));
}

/** Side wall with its doors, stiffeners, and the flanges to the bedplate below and the cylinder frame above. */
function wall(p: Part, side: Side): void {
  const height = Math.hypot(top, top * FRAME.taper);
  const sheet = Kit.rect(LENGTH, height, 0.01, 0, height / 2);
  for (const { y, w, h } of DOORS)
    for (const z of dims.bores) sheet.holes.push(Kit.rectPath(w - 0.06, h - 0.06, 0.08, -side * z, y * 1.013));
  p.add('enamel', onWall(Kit.at(Kit.ext(sheet, 0.04, { bevel: 0.006, curve: 3 }), 0, 0, -0.02), side, 0, 0));
  for (const z of dims.bores) DOORS.forEach((size, i) => door(p, side, z, size, i === (side > 0 ? 1 : 0)));
  for (const z of dims.mains) p.add('enamel', onWall(Kit.box(0.035, 2.66, 0.06, 0.008), side, 1.43, z, 0.03));
  for (const y of [1.2, 2.5]) p.add('enamel', onWall(Kit.box(LENGTH, 0.035, 0.05, 0.008), side, y, 0, 0.025));
  p.add(
    'enamel',
    Kit.at(Kit.box(0.17, 0.05, LENGTH, 0.01), side * (wallX(0) + 0.05), 0.026, 0),
    Kit.at(Kit.box(0.13, 0.045, LENGTH, 0.01), side * (wallX(top) + 0.03), top - 0.0235, 0),
  );
  const row = (x: number, y: number) => Array.from({ length: 16 }, (_, i) => [side * x, y, -2.07 + i * 0.276] as const);
  p.add('bolt', nuts(0.022, row(wallX(0) + 0.095, 0.05)));
  p.add('bolt', nuts(0.018, row(wallX(top) + 0.065, top - 0.046), [0, -1, 0]));
}

/** Front or rear wall, open around the crankshaft. */
function endPlate(p: Part, end: Side): void {
  const opening = Array.from({ length: 13 }, (_, i): Vec2 => {
    const a = Math.PI * (1 - i / 12);
    return [Math.cos(a) * 0.33, Math.sin(a) * 0.33];
  });
  const plate = Kit.poly([[-wallX(0), 0], ...opening, [wallX(0), 0], [wallX(top), top], [-wallX(top), top]]);
  p.add('enamel', Kit.at(Kit.ext(plate, 0.045, { bevel: 0.006 }), 0, 0, end * 2.2));
  if (end < 0) return; // the chain runs close behind the rear wall
  for (const x of [-0.72, 0.72]) p.add('enamel', Kit.at(Kit.box(0.035, 2.6, 0.05, 0.008), x, 1.36, end * 2.245));
  for (const y of [1.25, 2.3]) p.add('enamel', Kit.at(Kit.box(1.8, 0.035, 0.05, 0.008), 0, y, end * 2.245));
}

/** Crankcase door with its clamps, and either a handle or a relief valve against explosions. */
function door(p: Part, side: Side, z: number, { y, w, h }: (typeof DOORS)[number], relief: boolean): void {
  const put = (...pieces: BufferGeometry[]) => pieces.map((g) => onWall(g, side, y, z));
  const panel = (margin: number, depth: number, out: number) =>
    Kit.at(Kit.ext(Kit.rect(w - margin, h - margin, 0.08), depth, { bevel: 0.006, curve: 3 }), 0, 0, out);
  p.add('enamel', put(panel(0, 0.025, 0.0125), panel(0.12, 0.014, 0.03)));
  p.add(
    'rubber',
    put(Kit.at(Kit.ext(Kit.rect(w + 0.012, h + 0.012, 0.09), 0.006, { bevel: 0, curve: 3 }), 0, 0, 0.002)),
  );
  const clamps = [-1, 1].flatMap((s) => [-0.36, 0, 0.36].map((v) => [s * (w / 2 - 0.02), v * h] as const));
  p.add('bolt', put(...clamps.map(([x, v]) => Kit.at(Kit.hex(0.02, 0.024, 'z'), x, v, 0.05))));
  p.add('bolt', put(...clamps.map(([x, v]) => bar(0.06, 0.03, 0.014, x, v, 0.032))));
  if (relief) {
    const cap = Kit.lathe(
      [
        [0.115, 0],
        [0.125, 0.015],
        [0.12, 0.05],
        [0.06, 0.075],
        [0, 0.08],
      ],
      20,
    );
    p.add('red', put(Kit.at(cap, 0, 0, 0.055, Math.PI / 2)));
    p.add('satin', put(Kit.at(Kit.ring(0.085, 0.112, 0.02, 'z', 20), 0, 0, 0.046)));
  } else {
    const grip = [
      [-0.07, 0, 0.035],
      [-0.06, 0, 0.075],
      [0.06, 0, 0.075],
      [0.07, 0, 0.035],
    ] as const;
    p.add('satin', put(Kit.tube(grip, 0.009, 10, 6)));
  }
}

/** Wall between two cylinders. It carries the guides on which the crosshead shoes slide. */
function crossWall(p: Part, z: number): void {
  const sheet = Kit.poly([
    [-wallX(0) + 0.05, 0.02],
    [-0.44, 0.02],
    [-0.44, 0.56],
    [0.44, 0.56],
    [0.44, 0.02],
    [wallX(0) - 0.05, 0.02],
    [wallX(top) - 0.05, top - 0.05],
    [-wallX(top) + 0.05, top - 0.05],
  ]);
  sheet.holes.push(Kit.rectPath(0.3, 1.5, 0.1, 0, 1.7));
  for (const x of [-0.85, 0.85]) Kit.hole(sheet, x, 0.7, 0.13);
  p.add('enamel', Kit.at(Kit.ext(sheet, 0.03, { bevel: 0.005, curve: 8 }), 0, 0, z));
  const facing = SIDES.filter((s) => Math.abs(z + s * 0.1) < 2.06); // no cylinder beyond the ends
  for (const s of facing)
    for (const x of SIDES) {
      p.add('deck', Kit.at(Kit.box(0.05, 2.2, 0.088, 0.008), x * 0.332, 1.62, z + s * 0.061));
      p.add('enamel', Kit.at(Kit.box(0.05, 2.2, 0.075, 0.008), x * 0.382, 1.62, z + s * 0.054));
      for (let i = 0; i < 6; i++) {
        p.add('bolt', Kit.at(Kit.hex(0.016, 0.02, 'x'), x * 0.415, 0.72 + i * 0.36, z + s * 0.061));
      }
    }
}

/** Casing around the camshaft's chain, at the rear. */
function chainCase(p: Part): void {
  const { z } = chainDims;
  const { camX, camY } = dims;
  const r = 0.53;
  const direction = Math.atan2(camY, camX);
  const reach = r / Math.sin(direction);
  const arc = Array.from({ length: 21 }, (_, i): Vec2 => {
    const a = direction - Math.PI / 2 + (i / 20) * Math.PI;
    return [camX + Math.cos(a) * r, camY + Math.sin(a) * r];
  });
  const outline: Vec2[] = [[-reach, 0.01], [reach, 0.01], ...arc];
  // Open at the bottom, where the chain runs down into the bedplate
  const [[left], [right], ...inner] = Kit.inset(outline, 0.03);
  const skin = Kit.poly([[-reach, 0.01], [left, 0.01], ...inner.reverse(), [right, 0.01], ...outline.slice(1)]);
  p.add('enamel', Kit.at(Kit.ext(skin, 0.24, { bevel: 0.005, crease: 0.4 }), 0, 0, z));
  const lid = Kit.poly(Kit.inset(outline, -0.035));
  p.add('enamel', Kit.at(Kit.ext(lid, 0.03, { bevel: 0.008, crease: 0.4 }), 0, 0, z - 0.135));
  const rim = Kit.along(Kit.inset(outline, -0.012), 0.17).map(([x, y]) => [x, y, z - 0.15] as const);
  p.add('bolt', nuts(0.018, rim, [0, 0, -1]));
  for (const t of [0.3, 0.68]) {
    const hatch = Kit.ext(Kit.rect(0.5, 0.7, 0.1), 0.022, { bevel: 0.008, curve: 5 });
    p.add('enamel', Kit.at(hatch, camX * t, camY * t, z - 0.158, 0, 0, direction - Math.PI / 2));
  }
}
