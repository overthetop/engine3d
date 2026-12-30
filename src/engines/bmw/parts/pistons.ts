import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.4315;
/** Height of each ring's groove. */
const GROOVES = [0.015, 0.018, 0.024];

/** Cast pistons with a short skirt, pockets for the valves, and floating pins. Their origin is the pin. */
export function pistons(p: Part, moving: BmwMoving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.392, y - half], [0.392, y + half], [R, y + half]]; // prettier-ignore
  });
  const crown = Kit.lathe([[0, c - 0.055], [0.33, c - 0.075], [0.36, 0.11], [R, 0.11], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0, c]], 40); // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.62, [0.2, 0.27]);
  skirt.holes.push(slipper(new Path(), 0.395, 0.52, [0.16, 0.225]));
  const pockets = [
    [dims.intake.x, dims.intake.z, 0.15],
    [dims.intake.x, -dims.intake.z, 0.15],
    [-dims.exhaust.x, dims.exhaust.z, 0.13],
    [-dims.exhaust.x, -dims.exhaust.z, 0.13],
  ].map(([x, z, r]) => Kit.at(Kit.cyl(r, 0.004, 'y', 20, 0), x, c + 0.001, z));
  moving.piston = p.instanced(
    {
      piston: [crown, ...[-1, 1].map((s) => Kit.at(Kit.ring(0.106, 0.165, 0.13, 'z', 16), 0, 0, s * 0.215))],
      // The skirt is coated with graphite
      aluDark: [Kit.plan(skirt, -0.2, 0.115, { bevel: 0.006, curve: 12 })],
      bowl: pockets,
      dark: [Kit.at(Kit.ext(Kit.poly([[-0.025, -0.04], [0.025, -0.04], [0, 0.04]]), 0.003, { bevel: 0 }), 0, c + 0.001, 0.33, Math.PI / 2)], // prettier-ignore
      steel: [Kit.ring(0.062, 0.105, 0.62, 'z', 18)],
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.55, z]);
}
