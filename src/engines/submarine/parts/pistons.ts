import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';

const C = dims.pinToCrown;
const R = 0.196;
/** Bottom of the skirt, below the pin. */
const SKIRT = -0.22;
/** Middle of each groove, below the crown, and its height: four gas rings, then two oil rings on the skirt. */
const GAS_RINGS = [0.045, 0.078, 0.111, 0.144];
const OIL_RINGS = [0.41, 0.45];

/** One piston with its rings and pin. The pin is at the origin, and the crown at the top. */
function piston() {
  const groove = (y: number): Vec2[] => [
    [R, y - 0.009],
    [R - 0.02, y - 0.009],
    [R - 0.02, y + 0.009],
    [R, y + 0.009],
  ];
  const grooves = [...OIL_RINGS, ...GAS_RINGS].toSorted((a, b) => b - a).flatMap((below) => groove(C - below));
  const body: Vec2[] = [
    [0.165, C - 0.1],
    [0.165, SKIRT + 0.02],
    [0.17, SKIRT],
    [R - 0.008, SKIRT],
    [R, SKIRT + 0.008],
    ...grooves,
    [R, C - 0.012],
    [R - 0.01, C],
    [0.165, C],
  ];
  // Two shallow dishes facing each other form the combustion chamber
  const dish: Vec2[] = [
    [0.165, C],
    [0.155, C - 0.006],
    [0.13, C - 0.03],
    [0.09, C - 0.043],
    [0.04, C - 0.036],
    [0, C - 0.03],
  ];
  const ring = (y: number, h: number) =>
    Kit.lathe(
      [
        [R - 0.004, y - h / 2],
        [0.1985, y - h / 2],
        [0.1985, y + h / 2],
        [R - 0.004, y + h / 2],
      ],
      20,
    );
  const pinEnd = (s: number) => Kit.at(Kit.cyl(0.066, 0.004, 'z', 16, 0), 0, 0, s * 0.192);
  return {
    satin: [Kit.lathe(body, 20)],
    bowl: [Kit.lathe(dish, 20), Kit.at(Kit.cyl(0.164, 0.01, 'y', 16, 0), 0, C - 0.1, 0)],
    ringA: GAS_RINGS.map((below) => ring(C - below, 0.014)),
    ringB: OIL_RINGS.map((below) => ring(C - below, 0.014)),
    forged: [-1, 1].map((s) => Kit.at(Kit.ring(0.07, 0.105, 0.07, 'z', 16, 0), 0, 0, s * 0.125)),
    steel: [Kit.at(Kit.ring(0.035, 0.069, 0.33, 'z', 18, 0), 0, 0, 0), pinEnd(1), pinEnd(-1)],
  };
}

/** Lower pistons, which open the exhaust ports. */
export function pistons(p: Part, moving: SubmarineMoving): void {
  moving.pistons = p.instanced(piston(), dims.cylinders.length);
  for (const z of dims.cylinders) p.anchors.push([0, 1, z]);
}

/** Upper pistons, upside down, which open the air ports. */
export function upperpistons(p: Part, moving: SubmarineMoving): void {
  moving.upperPistons = p.instanced(piston(), dims.cylinders.length);
  for (const z of dims.cylinders) p.anchors.push([0, dims.top - 1, z]);
}
