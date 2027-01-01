/* Cylinders, the studs they slide over, and the seals below and above them. */
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { seat, type VTwinMoving } from '../moving';
import { CYLINDERS, DECK, finEdge, finShape, HEAD_BOLT, inBank, sideOf } from '../shapes';
import { HEAD_CORNERS } from './cases';

const WALL = 0.555;
const FINS = 12;
/** Inner edge of everything at the foot: closer in, the two cylinders would touch. */
const FOOT = { inner: 0.572, outer: 0.66 };

/** Aluminum with a pressed-in iron liner. The liner reaches into the crankcase, and is cut away towards the other one. */
export function cylinders(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const flange = Kit.rect(FOOT.inner + FOOT.outer, 1.32, 0.12, (s * (FOOT.outer - FOOT.inner)) / 2);
    Kit.hole(flange, 0, 0, WALL - 0.01);
    for (const [x, z] of HEAD_CORNERS) Kit.hole(flange, x, z, 0.05);
    p.addBank(c, 'wrinkle', Kit.plan(flange, DECK + 0.008, DECK + 0.15, { bevel: 0.006, curve: 24 }));
    p.addBank(c, 'wrinkle', Kit.lathe([[WALL, DECK + 0.14], [0.625, DECK + 0.16], [0.61, 1.6], [0.61, 2.79], [WALL, 2.79], [WALL, DECK + 0.14]], 44)); // prettier-ignore
    for (let i = 0; i < FINS; i++) {
      const up = 1.73 + i * 0.0895;
      const half = 0.7 + 0.245 * (i / (FINS - 1)) ** 0.8;
      const [z0, z1] = [-half * 1.035, Math.min(0.78, half * 0.95)];
      const fin = finShape(up, half, z0, z1, s);
      Kit.hole(fin, 0, 0, 0.6);
      for (const [x, z] of HEAD_CORNERS) Kit.hole(fin, x, z, 0.042);
      p.addBank(c, 'wrinkle', Kit.plan(fin, up - 0.016, up + 0.016, { bevel: 0.004, curve: 5 }));
      p.addBank(c, 'deck', Kit.plan(finEdge(up, half, z0, z1, s), up - 0.0105, up + 0.0105, { bevel: 0, curve: 3 }));
    }
    const r = dims.boreR;
    p.addBank(
      c,
      'liner',
      Kit.lathe(
        [
          [r, DECK],
          [WALL, DECK],
          [WALL, dims.deckY],
          [r, dims.deckY],
          [r, DECK],
        ],
        60,
      ),
    );
    p.addBank(c, 'liner', Kit.plan(spigot(s), 1.12, DECK, { bevel: 0, curve: 48, crease: 0.5 }));
    const top = Kit.rect(1.14, 1.14, 0.2);
    Kit.hole(top, 0, 0, WALL);
    for (const [x, z] of HEAD_CORNERS) Kit.hole(top, x, z, 0.042);
    p.addBank(c, 'deck', Kit.plan(top, 2.775, dims.deckY - 0.002, { bevel: 0.004, curve: 20 }));
    p.anchors.push([...inBank(2.3, 0.9, s), 0]);
  }
}

/** Foot of the liner, open towards the V. */
function spigot(side: number): Shape {
  const shape = new Shape();
  const open = 1;
  const middle = side > 0 ? 0 : Math.PI;
  const [from, to] = [middle - Math.PI + open, middle + Math.PI - open];
  shape.absarc(0, 0, WALL - 0.012, from, to, false);
  shape.absarc(0, 0, dims.boreR, to, from, true);
  return shape;
}

/** Four studs for each cylinder, screwed into the crankcase. */
export function studs(p: Part, moving: VTwinMoving): void {
  const stud = ([x, z]: readonly [number, number]) => [
    Kit.at(Kit.cyl(0.024, 1.64, 'y', 10), x, 2.06, z),
    Kit.at(Kit.cyl(0.031, 0.16, 'y', 12), x, 1.3, z),
    Kit.at(Kit.cyl(0.034, 0.02, 'y', 12), x, 1.4, z),
  ];
  seat(p, moving, { zinc: HEAD_CORNERS.flatMap(stud) });
  for (const s of [1, -1]) p.anchors.push([...inBank(2.1, HEAD_BOLT, s), HEAD_BOLT]);
}

/** Paper gasket, O-ring and dowels below each cylinder. */
export function basegaskets(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const sheet = Kit.rect(FOOT.inner + FOOT.outer + 0.01, 1.33, 0.12, (s * (FOOT.outer - FOOT.inner)) / 2);
    Kit.hole(sheet, 0, 0, WALL + 0.004);
    for (const [x, z] of HEAD_CORNERS) Kit.hole(sheet, x, z, 0.036);
    p.addBank(c, 'friction', Kit.plan(sheet, DECK, DECK + 0.008, { bevel: 0, curve: 22 }));
    p.addBank(c, 'zinc', [-1, 1].map((z) => Kit.at(Kit.ring(0.032, 0.042, 0.07, 'y', 14), s * HEAD_BOLT, DECK + 0.03, z * HEAD_BOLT))); // prettier-ignore
    p.anchors.push([...inBank(DECK, FOOT.outer, s), 0.4]);
  }
}

/** A steel ring around the bore that flexes, with a coated sheet around it. */
export function headgaskets(p: Part, moving: VTwinMoving): void {
  const sheet = Kit.rect(1.15, 1.15, 0.2);
  const inside = new Path();
  inside.absarc(0, 0, 0.56, 0, Math.PI * 2, true);
  sheet.holes.push(inside);
  for (const [x, z] of HEAD_CORNERS) Kit.hole(sheet, x, z, 0.036);
  seat(p, moving, {
    black: [Kit.plan(sheet, dims.deckY, dims.headY - 0.001, { bevel: 0, curve: 24 })],
    steel: [Kit.at(Kit.ring(dims.boreR + 0.004, 0.562, 0.0095, 'y', 52, 0.002), 0, (dims.deckY + dims.headY) / 2, 0)],
  });
  for (const s of [1, -1]) p.anchors.push([...inBank(dims.deckY, 0.57, s), 0.3]);
}
