/* The box around the rocker arms: housing, seals and cover. */
import type { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { BOX, CYLINDERS, inBank, sideOf, socketHead, valveX } from '../shapes';

const { base, cover, top, half, z0, z1 } = BOX;
const MIDDLE = (z0 + z1) / 2;
const DEPTH = z1 - z0;
/** Outline of the box in plan view, moved inward by "less". Plan shapes have y = -z. */
const outline = (less = 0) => Kit.rect((half - less) * 2, DEPTH - less * 2, 0.17 - less / 2, 0, -MIDDLE);
function frame(less: number, wall: number): Shape {
  const shape = outline(less);
  const inner = less + wall;
  shape.holes.push(Kit.rectPath((half - inner) * 2, DEPTH - inner * 2, 0.17 - inner / 2, 0, -MIDDLE));
  return shape;
}
/** Six screws of the cover, as x and z. */
const SCREWS: readonly Vec2[] = [-0.55, 0.05, 0.62].flatMap((t) => [-1, 1].map((x): Vec2 => [x * (half - 0.075), MIDDLE + t * (DEPTH / 2) * 1.05])); // prettier-ignore

/** Lower housing. It stands on the head, and the rocker supports are bolted through it. */
export function rockerbase(p: Part): void {
  for (const c of CYLINDERS) {
    p.addBank(c, 'polish', Kit.plan(frame(0, 0.075), base + 0.012, cover - 0.012, { bevel: 0.01 }));
    const floor = outline(0.06);
    for (const e of [0, 1] as const) {
      const x = valveX(c, e);
      Kit.hole(floor, x, 0, 0.228);
      Kit.hole(floor, x, -dims.tipZ, 0.075);
    }
    p.addBank(c, 'alu', Kit.plan(floor, base + 0.012, base + 0.055, { bevel: 0.004, curve: 16 }));
    for (const [x, z] of SCREWS) p.addBank(c, 'alu', Kit.at(Kit.cyl(0.055, 0.2, 'y', 14), x, 3.85, z));
    p.anchors.push([...inBank(3.85, half, sideOf(c)), 0.4]);
  }
}

/** Gasket below the housing, the seal below the cover, and the O-ring in the middle of the housing. */
export function rockergaskets(p: Part): void {
  for (const c of CYLINDERS) {
    const sheet = outline(0.005);
    for (const e of [0, 1] as const) {
      const x = valveX(c, e);
      Kit.hole(sheet, x, 0, 0.23);
      Kit.hole(sheet, x, -dims.tipZ, 0.08);
    }
    p.addBank(c, 'friction', Kit.plan(sheet, base, base + 0.011, { bevel: 0, curve: 16 }));
    p.addBank(c, 'rubber', Kit.plan(frame(0.02, 0.035), cover - 0.012, cover, { bevel: 0 }));
    p.addBank(c, 'rubber', Kit.at(Kit.torus(0.055, 0.01, 'y', 20, 6), sideOf(c) * 0.02, base + 0.06, 0.27));
    p.anchors.push([...inBank(cover, half - 0.05, sideOf(c)), 0.9]);
  }
}

/** Die-cast chrome cover with a round dish in the middle. */
export function rockercovers(p: Part): void {
  for (const c of CYLINDERS) {
    p.addBank(c, 'chrome', Kit.plan(frame(0, 0.05), cover, 4.14, { bevel: 0.004 }));
    const ring = (y: number, less: number) => ({ y, w: (half - less) * 2, d: DEPTH - less * 2, r: 0.17 - less / 2, z: MIDDLE }); // prettier-ignore
    const skin = [ring(4.135, 0), ring(4.18, 0.006), ring(4.225, 0.03), ring(4.255, 0.07), ring(top, 0.13), ring(top, 0.3)]; // prettier-ignore
    p.addBank(c, 'chrome', Kit.crease(Kit.loft(skin, { capBottom: false, seg: 7 }), 0.7));
    // The round dish in the middle of the lid
    p.addBank(c, 'chrome', Kit.at(Kit.lathe([[0.3, 0], [0.42, 0], [0.43, 0.012], [0.41, 0.028], [0.35, 0.03], [0.3, 0.012], [0.2, 0.004], [0, 0.002]], 48), 0, top, MIDDLE)); // prettier-ignore
    for (const [x, z] of SCREWS) {
      p.addBank(c, 'chrome', Kit.at(Kit.cyl(0.062, 0.14, 'y', 20, 0.01), x, 4.187, z));
      p.addBank(c, 'satin', Kit.at(Kit.ring(0.02, 0.055, 0.012, 'y', 18), x, 4.262, z));
      p.addBank(c, 'chrome', Kit.at(socketHead(0.032), x, 4.268, z));
    }
    p.anchors.push([...inBank(4.25, 0.5, sideOf(c)), MIDDLE]);
  }
}
