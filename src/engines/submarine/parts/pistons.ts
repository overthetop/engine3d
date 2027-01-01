import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { following, type SubmarineMoving } from '../moving';
import { boltsAround, slab } from '../shapes';

const { pinToCrown: CROWN, skirt: SKIRT, cylinders } = dims;
const R = dims.boreR - 0.0035;
const INNER = 0.168;
/** Middle of each groove below the crown: four gas rings, then three oil rings at the end of the skirt. */
export const GAS_RINGS = [0.055, 0.082, 0.109, 0.136];
export const OIL_RINGS = [0.5, 0.526, 0.552];
const GROOVE = 0.007;
const SEG = 16;

/** One piston. The pin is at the origin, and the crown at the top. */
function piston() {
  const groove = (y: number): Vec2[] => [
    [R, y - GROOVE],
    [R - 0.018, y - GROOVE],
    [R, y + GROOVE],
  ];
  const grooves = [...OIL_RINGS, ...GAS_RINGS].toSorted((a, b) => b - a).flatMap((below) => groove(CROWN - below));
  const body: Vec2[] = [
    [INNER, CROWN - 0.09],
    [INNER, 0.02 - SKIRT],
    [INNER + 0.006, -SKIRT],
    [R - 0.008, -SKIRT],
    [R, 0.008 - SKIRT],
    ...grooves,
    [R, CROWN - 0.012],
    [R - 0.01, CROWN],
    [0.172, CROWN],
  ];
  // Two shallow dishes facing each other form the combustion chamber
  const dish: Vec2[] = [[0.172, CROWN], [0.16, CROWN - 0.005], [0.13, CROWN - 0.026], [0.085, CROWN - 0.036], [0.04, CROWN - 0.03], [0, CROWN - 0.025]]; // prettier-ignore
  return {
    satin: [Kit.lathe(body, SEG)],
    bowl: [Kit.lathe(dish, SEG), Kit.at(Kit.cyl(INNER, 0.01, 'y', 16, 0), 0, CROWN - 0.09, 0)],
  };
}

/** Piston ring with its gap turned to an angle. */
function ring(below: number, turn: number, h: number) {
  // Many steps outside, where the ring shows, and few inside
  const arc = (r: number, steps: number) =>
    Array.from({ length: steps + 1 }, (_, i): Vec2 => {
      const a = 0.05 + ((Math.PI * 2 - 0.1) * i) / steps;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
  const s = Kit.poly([...arc(dims.boreR - 0.0004, 16), ...arc(R - 0.016, 6).toReversed()]);
  return Kit.at(Kit.ext(s, h, { bevel: 0 }), 0, CROWN - below, 0, Math.PI / 2, 0, turn);
}
const rings = (): Partial<Record<Finish, ReturnType<typeof ring>[]>> => ({
  ringA: GAS_RINGS.map((below, i) => ring(below, i * 2.1, 0.0105)),
  ringB: OIL_RINGS.map((below, i) => ring(below, i * 2.4, 0.0105)),
});

/** Hollow pin in its carrier, which is bolted into the piston from the open end. */
function carrier() {
  const boss = (s: 1 | -1) => Kit.at(Kit.ring(0.081, 0.125, 0.064, 'z', 12, 0), 0, 0, s * 0.121);
  const post = (s: 1 | -1) => Kit.at(slab(0.2, 0.15, 0.06, 0), 0, 0.15, s * 0.121);
  const foot = Kit.at(Kit.ring(0.13, INNER - 0.002, 0.03, 'y', 14, 0), 0, -0.1, 0);
  const ears = [-1, 1].map((s) => Kit.at(slab(0.24, 0.1, 0.05, 0), 0, -0.07, s * 0.128));
  return {
    iron: [boss(1), boss(-1), post(1), post(-1), foot, ...ears, Kit.at(Kit.cyl(0.155, 0.024, 'y', 14, 0), 0, 0.232, 0)],
    steel: [Kit.ring(0.04, 0.08, 0.31, 'z', 12, 0)],
    zinc: boltsAround(4, 0.148, [0, -0.115, 0], -1, 0.016),
  };
}

const COUNT = cylinders.length;
const mark = (p: Part, y: number) => {
  for (const i of [1, 4, 8]) p.anchors.push([0, y, cylinders[i]]);
};

/** Lower pistons, which open the exhaust ports. */
export const pistons = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(piston(), COUNT), 'lower', 'piston');
  mark(p, 1.45);
};
/** Upper pistons, upside down, which open the air ports. */
export const upperpistons = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(piston(), COUNT), 'upper', 'piston');
  mark(p, 2.65);
};
export const lowerrings = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(rings(), COUNT), 'lower', 'piston');
  mark(p, 1.45);
};
export const upperrings = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(rings(), COUNT), 'upper', 'piston');
  mark(p, 2.65);
};
export const lowerpins = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(carrier(), COUNT), 'lower', 'piston');
  mark(p, 1.4);
};
export const upperpins = (p: Part, moving: SubmarineMoving): void => {
  following(moving, p.instanced(carrier(), COUNT), 'upper', 'piston');
  mark(p, 2.7);
};
