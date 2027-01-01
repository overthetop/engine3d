import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { DieselMoving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.401;
/** Height of each ring's groove. */
const GROOVES = [0.021, 0.021, 0.029];

/** Aluminum pistons with the bowl of a diesel, where the fuel burns. The flat crown has no pockets for the valves. Their origin is the pin. */
export function pistons(p: Part, moving: DieselMoving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.355, y - half], [0.355, y + half], [R, y + half]]; // prettier-ignore
  });
  const outside: Vec2[] = [[0, 0.2], [0.32, 0.18], [0.34, 0.12], [R, 0.12], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0.228, c]]; // prettier-ignore
  // The bowl widens below its rim, and a cone in the middle turns the spray around
  const bowl: Vec2[] = [[0.228, c], [0.217, c - 0.012], [0.22, c - 0.04], [0.238, c - 0.08], [0.236, c - 0.12], [0.2, c - 0.155], [0.15, c - 0.158], [0.09, c - 0.12], [0.03, c - 0.075], [0, c - 0.07]]; // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.62, [0.2, 0.27]);
  skirt.holes.push(slipper(new Path(), 0.365, 0.52, [0.165, 0.225]));
  moving.piston = p.instanced(
    {
      piston: [Kit.lathe(outside, 28), ...[-1, 1].map((s) => Kit.at(Kit.ring(0.141, 0.17, 0.14, 'z', 14), 0, 0, s * 0.2))], // prettier-ignore
      // The skirt is coated against wear
      aluDark: [Kit.plan(skirt, -0.17, 0.125, { bevel: 0.006, curve: 6 })],
      bowl: [Kit.lathe(bowl, 22)],
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.7, z]);
}

/** Hollow pins that join piston and rod, each kept in place by two spring rings. */
export function pins(p: Part, moving: DieselMoving): void {
  moving.pins = p.instanced(
    {
      steel: [Kit.ring(0.08, 0.14, 0.6, 'z', 24)],
      zinc: [-1, 1].map((s) => Kit.at(Kit.torus(0.136, 0.009, 'z', 18, 5), 0, 0, s * 0.304)),
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.3, z]);
}
