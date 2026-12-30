import { type Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { BANKS, inBank, sideOf, zsOf } from '../shapes';

const HALF = 3.22;
const WALL = 0.56;
const BASE = 1.2;

/** One casting: the crankcase, and both cylinder banks with the coolant space around the liners. */
export function block(p: Part): void {
  for (const bank of BANKS) buildBank(p, bank);
  // Crankcase: side walls down to the pan rail, and the floor of the V
  for (const side of [1, -1]) {
    const wall: Vec2[] = [
      [1.12, -0.62],
      [1.24, -0.62],
      [1.24, -0.52],
      [1.18, -0.46],
      [1.24, 0.05],
      inBank(BASE, WALL + 0.02),
      inBank(BASE, WALL - 0.08),
      [1.12, 0.02],
      [1.06, -0.48],
    ];
    const outline = side > 0 ? wall : wall.map(([x, y]): Vec2 => [-x, y]).reverse();
    p.add('olive', Kit.ext(Kit.poly(outline), HALF * 2, { bevel: 0.012 }));
    p.add('deck', Kit.at(Kit.box(0.12, 0.012, HALF * 2 - 0.02, 0.003), side * 1.18, -0.622, 0));
    ribs(p, side);
  }
  p.add('olive', Kit.at(Kit.box(0.62, 0.07, HALF * 2 - 0.02, 0.02), 0, 1.02, 0));
  for (const z of dims.mains) p.add('olive', Kit.at(Kit.ext(bulkhead(), 0.22, { bevel: 0, curve: 12 }), 0, 0, z));
  for (const z of dims.mains) p.add('bronze', Kit.at(Kit.ext(shell(), 0.2, { bevel: 0, curve: 18 }), 0, 0, z));
  // Flanges for the timing case and the flywheel housing
  for (const f of [1, -1]) {
    const s = Kit.poly([
      [-1.2, -0.62],
      [1.2, -0.62],
      [1.24, 0.05],
      inBank(1.35, 0.6),
      inBank(1.35, -0.4),
      inBank(1.35, -0.4, -1),
      inBank(1.35, 0.6, -1),
      [-1.24, 0.05],
    ]);
    Kit.hole(s, 0, 0, 0.36);
    p.add('olive', Kit.at(Kit.ext(s, 0.07, { bevel: 0.012, curve: 24 }), 0, 0, f * (HALF + 0.02)));
    p.add('rubber', Kit.at(Kit.ring(0.33, 0.362, 0.06, 'z', 36), 0, 0, f * (HALF + 0.03)));
  }
  p.label(['V12  TD', '165 × 175'], 1.1, 0.34, [1.262, -0.14, 0.5, 0, Math.PI / 2, 0], { color: '#a9ad8f', metalness: 0.3, roughness: 0.6 }); // prettier-ignore
}

function buildBank(p: Part, bank: 0 | 1): void {
  const side = sideOf(bank);
  const zs = zsOf(bank);
  const middle = side * dims.stagger;
  const length = HALF * 2 - 0.16;
  // Two plates carry the liners; coolant fills the space between them
  for (const [y0, y1, hole] of [
    [BASE, 1.44, 0.464],
    [2.32, dims.deckY - 0.02, 0.474],
  ]) {
    const plate = Kit.rect(WALL * 2, length, 0.08, 0, -middle);
    for (const z of zs) Kit.hole(plate, 0, -z, hole);
    p.addBank(bank, 'olive', Kit.plan(plate, y0, y1, { bevel: 0, curve: 14 }));
  }
  const face = Kit.rect(WALL * 2 - 0.03, length - 0.03, 0.07, 0, -middle);
  for (const z of zs) {
    Kit.hole(face, 0, -z, 0.492);
    for (const x of [-0.5, 0.5]) Kit.hole(face, x, -z - 0.42, 0.03);
  }
  p.addBank(bank, 'deck', Kit.plan(face, dims.deckY - 0.02, dims.deckY, { bevel: 0, curve: 16 }));
  for (const x of [1, -1]) {
    p.addBank(bank, 'olive', Kit.at(Kit.box(0.05, 0.96, length, 0.01), x * (WALL - 0.025), 1.86, middle));
  }
  for (const f of [1, -1]) {
    p.addBank(bank, 'olive', Kit.at(Kit.box(WALL * 2, 0.96, 0.06, 0.012), 0, 1.86, middle + (f * (length - 0.06)) / 2));
  }
  // Outer wall: bolted coolant covers between cast ribs
  const out = side * (WALL + 0.012);
  for (const z of zs) {
    const cover = Kit.ext(Kit.rect(0.62, 0.56, 0.12), 0.04, { bevel: 0.012, curve: 5 }).rotateY(Math.PI / 2);
    p.addBank(bank, 'olive', Kit.at(cover, out, 1.9, z));
    p.addBank(bank, 'alu', Kit.at(Kit.ext(Kit.rect(0.36, 0.3, 0.07), 0.02, { bevel: 0.007, curve: 4 }).rotateY(Math.PI / 2), out + side * 0.024, 1.9, z)); // prettier-ignore
    for (const [dy, dz] of [
      [0.23, 0.26],
      [0.23, -0.26],
      [-0.23, 0.26],
      [-0.23, -0.26],
      [0.23, 0],
      [-0.23, 0],
    ])
      // prettier-ignore
      p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.022, 0.03, 'x'), out + side * 0.03, 1.9 + dy, z + dz));
    p.anchors.push([...inBank(dims.deckY, 0, side), z]);
  }
  for (let i = 0; i <= 6; i++) {
    const z = middle + 3 - i;
    p.addBank(bank, 'olive', Kit.at(Kit.box(0.07, 1.08, 0.07, 0.015), side * (WALL + 0.02), 1.84, z));
  }
  for (const y of [1.4, 2.36]) p.addBank(bank, 'olive', Kit.at(Kit.box(0.05, 0.06, length, 0.012), side * (WALL + 0.015), y, middle)); // prettier-ignore
}

/** Ribs, mounts, oil gallery and plugs on the side of the crankcase. */
function ribs(p: Part, side: number): void {
  for (let i = 0; i < 13; i++) {
    const z = -3 + i * 0.5;
    p.add('olive', Kit.at(Kit.box(0.07, 0.5, 0.05, 0.012), side * 1.22, -0.2, z, 0, 0, side * -0.11));
  }
  p.add('olive', Kit.at(Kit.cyl(0.09, HALF * 2 - 0.1, 'z', 20), side * 1.22, 0.16, 0));
  for (const f of [1, -1]) p.add('brass', Kit.at(Kit.hex(0.055, 0.04, 'z'), side * 1.22, 0.16, f * (HALF - 0.04)));
  for (let i = 0; i < 14; i++) p.add('zinc', Kit.at(Kit.hex(0.026, 0.035), side * 1.215, -0.505, -3.09 + i * 0.4754));
  // Engine mounts
  for (const z of [-2.25, 2.25]) {
    const plate = Kit.rect(0.62, 0.42, 0.06);
    for (const x of [-0.22, 0.22]) Kit.hole(plate, x, 0.05, 0.05);
    p.add(
      'forged',
      Kit.at(Kit.ext(plate, 0.08, { bevel: 0.012, curve: 7 }).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), side * 1.42, -0.3, z), // prettier-ignore
      ...[-0.2, 0, 0.2].map((dz) => Kit.at(Kit.box(0.34, 0.24, 0.035, 0.008), side * 1.36, -0.16, z + dz, 0, 0, side * -0.5)), // prettier-ignore
    );
    p.add('rubber', Kit.at(Kit.cyl(0.15, 0.1, 'y', 24), side * 1.5, -0.4, z));
    p.add('zinc', Kit.at(Kit.hex(0.06, 0.05), side * 1.5, -0.24, z));
  }
}

/** Wall that carries a main bearing and ties the banks together. */
function bulkhead(): Shape {
  const s = Kit.poly([
    [1.12, 0],
    inBank(BASE, WALL - 0.02),
    inBank(BASE, -WALL + 0.02),
    [0, 0.86],
    inBank(BASE, -WALL + 0.02, -1),
    inBank(BASE, WALL - 0.02, -1),
    [-1.12, 0],
    [-0.3, 0],
  ]);
  s.absarc(0, 0, 0.3, Math.PI, 0, true);
  return s;
}

/** Upper half of a main bearing shell. */
function shell(): Shape {
  const s = Kit.poly([[0.301, 0]]);
  s.absarc(0, 0, 0.301, 0, Math.PI, false);
  s.absarc(0, 0, 0.274, Math.PI, 0, true);
  return s;
}
