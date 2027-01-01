import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { following, type SubmarineMoving } from '../moving';
import { bolts, slab } from '../shapes';

const SEAT = dims.pinR + 0.02;
const WIDTH = 0.19;
const BOLT_X = 0.245;
const COUNT = dims.cylinders.length;

/** Half of the big end, with the seats of two bolts on each side. y is up, away from the joint. */
function half(shoulder: number): Shape {
  const s = new Shape();
  s.moveTo(SEAT, 0.002);
  s.lineTo(0.295, 0.002);
  s.lineTo(0.295, shoulder);
  s.lineTo(0.2, shoulder + 0.03);
  s.absarc(0, 0, 0.245, 0.9, Math.PI - 0.9, false);
  s.lineTo(-0.2, shoulder + 0.03);
  s.lineTo(-0.295, shoulder);
  s.lineTo(-0.295, 0.002);
  s.lineTo(-SEAT, 0.002);
  s.absarc(0, 0, SEAT, Math.PI, 0, true);
  return s;
}

const boltPlaces = (y: number): Vec3[] => [-1, 1].flatMap((s) => [-0.045, 0.045].map((z): Vec3 => [s * BOLT_X, y, z]));

/** One connecting rod, with the crankpin at the origin and the piston pin at y = length. */
function rod(length: number) {
  const top = length - 0.08;
  const web = Kit.poly([[-0.08, 0.2], [0.08, 0.2], [0.056, top], [-0.056, top]] as Vec2[]); // prettier-ignore
  const rail = (s: 1 | -1) => Kit.ext(Kit.poly([[s * 0.092, 0.19], [s * 0.066, top], [s * 0.038, top], [s * 0.062, 0.19]]), 0.125, { bevel: 0 }); // prettier-ignore
  return {
    forged: [
      Kit.ext(half(0.11), WIDTH, { bevel: 0.01, curve: 5 }),
      Kit.ext(web, 0.05, { bevel: 0 }),
      rail(1),
      rail(-1),
      Kit.at(Kit.ring(0.092, 0.126, 0.16, 'z', 16, 0.006), 0, length, 0),
    ],
    bronze: [Kit.at(Kit.ring(0.081, 0.092, 0.164, 'z', 14, 0), 0, length, 0)],
    // The oil rises through the drilled rod to the pin
    dark: [Kit.at(Kit.cyl(0.012, 0.01, 'y', 8, 0), 0, length + 0.123, 0)],
  };
}

/** Cap of the big end with its four bolts. On the upper crankshaft the heads are on the other side. */
function bigEnd(headsBelow: boolean) {
  const cap = Kit.ext(half(0.085), WIDTH, { bevel: 0.01, curve: 5 });
  const [head, nut] = [headsBelow ? -0.085 : 0.11, headsBelow ? 0.11 : -0.085];
  return {
    forged: [Kit.at(cap, 0, 0, 0, 0, 0, Math.PI), Kit.at(slab(0.14, 0.035, WIDTH - 0.03, 0.006), 0, -0.25, 0)],
    zinc: [...bolts(boltPlaces(head), [0, Math.sign(head), 0], 0.026), ...bolts(boltPlaces(nut), [0, Math.sign(nut), 0], 0.029)], // prettier-ignore
    steel: boltPlaces(nut + Math.sign(nut) * 0.045).map((at) => Kit.at(Kit.cyl(0.014, 0.03, 'y', 6, 0), ...at)),
  };
}

/** Both half shells of one crankpin. */
function shells() {
  const piece = (turn: number) => {
    const s = new Shape();
    s.absarc(0, 0, SEAT - 0.0015, 0.015, Math.PI - 0.015, false);
    s.absarc(0, 0, dims.pinR + 0.001, Math.PI - 0.015, 0.015, true);
    return Kit.at(Kit.ext(s, WIDTH - 0.01, { bevel: 0, curve: 8 }), 0, 0, 0, 0, 0, turn);
  };
  return { alu: [piece(0), piece(Math.PI)], steel: [Kit.at(Kit.cyl(0.01, 0.02, 'y', 8, 0), 0, -SEAT, 0.03)] };
}

/** Anchors on a few cylinders, at a height. */
const mark = (p: Part, y: number) => {
  for (const i of [1, 4, 8]) p.anchors.push([0, y, dims.cylinders[i]]);
};

export const rods = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(rod(dims.rodL), COUNT), 'lower', 'rod');
  mark(p, 0.8);
};
export const upperrods = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(rod(dims.upperRodL), COUNT), 'upper', 'rod');
  mark(p, dims.top - 0.7);
};
export const lowerbigends = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(bigEnd(true), COUNT), 'lower', 'rod');
  mark(p, 0);
};
export const upperbigends = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(bigEnd(false), COUNT), 'upper', 'rod');
  mark(p, dims.top);
};
export const lowerpinshells = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(shells(), COUNT), 'lower', 'rod');
  mark(p, 0);
};
export const upperpinshells = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(shells(), COUNT), 'upper', 'rod');
  mark(p, dims.top);
};
