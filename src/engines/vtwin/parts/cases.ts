import type { Vec2 } from '../../../types';
import { Path } from 'three';
import * as Kit from '../../../modeling/kit';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';
import { boltsOn, inBank, sideOf } from '../shapes';

/** Outline of the gearbox housing. */
const GEARBOX: readonly Vec2[] = [
  [-1.06, 0.2],
  [-1.06, -0.2],
  [-0.92, -0.6],
  [-0.8, -0.97],
  [-2.45, -0.97],
  [-2.62, -0.78],
  [-2.62, 0.4],
  [-2.5, 0.53],
  [-0.92, 0.5],
];

/** Crankcase and gearbox housing. */
export function cases(p: Part): void {
  const a = (dims.bankDeg * Math.PI) / 180;
  const D = 1.4;
  const R = 1.05;
  const ri = 0.93;
  const arc = (r: number, a0: number, a1: number, n: number): Vec2[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const q = a0 + ((a1 - a0) * i) / n;
      return [Math.cos(q) * r, Math.sin(q) * r];
    });
  const tin = 0.55;
  const si = Math.sqrt(ri * ri - tin * tin);
  const start = inBank(si, tin);
  const aI = Math.atan2(start[1], start[0]);
  // Crank chamber: open at both cylinder mouths, closed by two side walls
  const shell = Kit.poly([
    inBank(D, 0.68),
    ...arc(R, 0.42, -Math.PI - 0.42, 60),
    inBank(D, 0.68, -1),
    inBank(D, tin, -1),
    ...arc(ri, -Math.PI - aI, aI, 60),
    inBank(D, tin),
  ]);
  const wedge = Kit.poly([inBank(D, -tin, -1), [0, D / Math.cos(a)], inBank(D, -tin), [0, tin / Math.sin(a) + 0.01]]);
  p.add('case', Kit.ext(shell, 1.4, { bevel: 0.014, crease: 0.5 }), Kit.ext(wedge, 1.4, { bevel: 0.01 }));
  for (const f of [1, -1]) {
    const wall = Kit.poly([
      inBank(D, 0.68),
      ...arc(R, 0.42, -Math.PI - 0.42, 60),
      inBank(D, 0.68, -1),
      [0, D / Math.cos(a)],
    ]);
    Kit.hole(wall, 0, 0, 0.27);
    if (f > 0) Kit.hole(wall, 0, dims.camY, 0.1);
    p.add('case', Kit.at(Kit.ext(wall, 0.15, { bevel: 0.014, crease: 0.5 }), 0, 0, f * 0.625));
    p.add('steel', Kit.at(Kit.ring(0.165, 0.27, 0.16, 'z', 40), 0, 0, f * 0.625));
    for (let i = 0; i < 12; i++) {
      const q = (i * Math.PI) / 6 + 0.1;
      if (Math.sin(q) < 0.55)
        p.add(
          'case',
          Kit.at(Kit.box(0.46, 0.035, 0.05, 0.01), Math.cos(q) * 0.62, Math.sin(q) * 0.62, f * 0.715, 0, 0, q),
        );
    }
  }
  // Split line, perimeter bolts, cooling ribs under the crank
  p.add(
    'dark',
    Kit.ext(Kit.poly([...arc(R + 0.003, 0.3, -Math.PI - 0.3, 60), ...arc(R - 0.02, -Math.PI - 0.3, 0.3, 60)]), 0.008, {
      bevel: 0,
    }),
  );
  for (let i = 0; i < 9; i++) {
    const q = 0.18 - i * 0.44;
    if (Math.cos(q) < -0.86) continue;
    const x = Math.cos(q) * 1.09;
    const y = Math.sin(q) * 1.09;
    p.add('case', Kit.at(Kit.cyl(0.07, 1.36, 'z', 18), x, y, 0));
    boltsOn(p, 'zinc', [[x, y]], 0.68, 1);
    p.add('zinc', Kit.at(Kit.cyl(0.045, 0.05, 'z', 6), x, y, -0.7));
  }
  for (let i = -4; i <= 4; i++)
    p.add(
      'case',
      Kit.at(
        Kit.ext(Kit.poly([...arc(1.115, -0.75, -2.35, 24), ...arc(1.03, -2.35, -0.75, 24)].reverse()), 0.03, {
          bevel: 0.006,
        }),
        0,
        0,
        i * 0.125,
      ),
    );
  // Cylinder decks with studs
  for (const c of [0, 1]) {
    const S = sideOf(c);
    const deck = Kit.rect(1.36, 1.4, 0.12);
    Kit.hole(deck, 0, 0, 0.55);
    p.addBank(c, 'deck', Kit.plan(deck, 1.39, 1.42, { bevel: 0.006, curve: 28 }));
    for (const x of [-0.5, 0.5])
      for (const z of [-0.5, 0.5]) p.addBank(c, 'zinc', Kit.at(Kit.cyl(0.032, 1.9, 'y', 12), x, 2.24, z));
    p.anchors.push([S * 0.62, 1.27, 0.6]);
  }
  // Gearbox housing behind the crank, open where the shafts sit
  const box = Kit.poly(GEARBOX);
  const cav = Kit.poly([
    [-1.14, 0.42],
    [-2.45, 0.44],
    [-2.53, 0.36],
    [-2.53, -0.74],
    [-2.4, -0.88],
    [-1.0, -0.88],
    [-1.08, -0.6],
  ]);
  box.holes.push(new Path(cav.getPoints()));
  p.add('case', Kit.ext(box, 1.3, { bevel: 0.02 }));
  for (const f of [1, -1]) {
    const w = Kit.poly(GEARBOX);
    Kit.hole(w, ...dims.clutch, 0.2);
    Kit.hole(w, ...dims.counter, 0.14);
    p.add('case', Kit.at(Kit.ext(w, 0.1, { bevel: 0.014, curve: 20 }), 0, 0, f * 0.62));
  }
  boltsOn(
    p,
    'zinc',
    [
      [-1.2, 0.44],
      [-1.6, 0.45],
      [-2.05, 0.46],
      [-2.5, 0.42],
      [-2.55, 0.0],
      [-2.55, -0.4],
      [-2.5, -0.8],
      [-2.1, -0.9],
      [-1.6, -0.9],
      [-1.15, -0.9],
    ],
    0.67,
    1,
  );
  for (let i = 0; i < 5; i++) p.add('case', Kit.at(Kit.box(1.5, 0.03, 0.045, 0.01), -1.75, -0.98, -0.44 + i * 0.22));
  p.add('zinc', Kit.at(Kit.cyl(0.085, 0.05, 'y', 6), -1.8, -1.0, 0.33)); // drain plug
  for (const x of [1.0, -2.6])
    for (const z of [-0.4, 0.4]) {
      const m = Kit.rect(0.34, 0.3, 0.1);
      Kit.hole(m, x > 0 ? 0.05 : -0.05, 0, 0.06);
      p.add('case', Kit.at(Kit.ext(m, 0.14), x + (x > 0 ? 0.12 : -0.08), -0.62, z));
    }
  p.label('1270', 0.44, 0.17, [-1.72, 0.12, 0.675], { color: '#5d6166', metalness: 0.6, roughness: 0.5 });
  p.add('gloss', Kit.at(Kit.cyl(0.08, 0.05, 'z', 24), -2.35, -0.2, 0.68)); // gear indicator plug
}
