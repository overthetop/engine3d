import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper, splitRing } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.4315;
/** Height of each ring's groove. */
const GROOVES = [0.015, 0.018, 0.024];

/** Cast pistons with a short skirt, and pockets for the valves; rings and pins are parts of their own. Their origin is the pin. */
export function pistons(p: Part, moving: BmwMoving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.392, y - half], [0.392, y + half], [R, y + half]]; // prettier-ignore
  });
  const crown = Kit.lathe([[0, c - 0.055], [0.33, c - 0.075], [0.36, 0.11], [R, 0.11], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0, c]], 32); // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.62, [0.2, 0.27]);
  skirt.holes.push(slipper(new Path(), 0.395, 0.52, [0.16, 0.225]));
  const pockets = [
    [dims.intake.x, dims.intake.z, 0.15],
    [dims.intake.x, -dims.intake.z, 0.15],
    [-dims.exhaust.x, dims.exhaust.z, 0.13],
    [-dims.exhaust.x, -dims.exhaust.z, 0.13],
  ].map(([x, z, r]) => Kit.at(Kit.cyl(r, 0.004, 'y', 14, 0), x, c + 0.001, z));
  moving.piston = p.instanced(
    {
      piston: [crown, ...[-1, 1].map((s) => Kit.at(Kit.ring(0.106, 0.165, 0.13, 'z', 12), 0, 0, s * 0.215))],
      // The skirt is coated with graphite
      aluDark: [Kit.plan(skirt, -0.2, 0.115, { bevel: 0.006, curve: 9 })],
      bowl: pockets,
      dark: [Kit.at(Kit.ext(Kit.poly([[-0.025, -0.04], [0.025, -0.04], [0, 0.04]]), 0.003, { bevel: 0 }), 0, c + 0.001, 0.33, Math.PI / 2)], // prettier-ignore
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.55, z]);
}

/** Pins that float in piston and rod. Their holes get wider toward both ends, and rings of wire hold them. */
export function pins(p: Part, moving: BmwMoving): void {
  const tapered = Kit.lathe([[0.06, -0.1], [0.082, -0.27], [0.1, -0.27], [0.104, -0.265], [0.104, 0.265], [0.1, 0.27], [0.082, 0.27], [0.06, 0.1], [0.06, -0.1]], 18, 'z'); // prettier-ignore
  const clips = [-0.279, 0.279].map((z) => Kit.at(Kit.torus(0.098, 0.007, 'z', 14, 3), 0, 0, z));
  moving.pins = p.instanced({ steel: [tapered], satin: clips }, dims.bores.length);
  for (const z of dims.bores) p.anchors.push([0, 1.4, z]);
}

/** Three rings per piston: 1.2 and 1.5 mm compression rings, and a 2 mm oil ring in three pieces. */
export function rings(p: Part, moving: BmwMoving): void {
  const count = dims.bores.length;
  const ring = (height: number) => splitRing(dims.boreR - 0.0005, 0.396, 0.04, height, 13);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.0135)], count * 2),
    oil: p.instanced('ringB', [Kit.at(ring(0.007), 0, 0.007, 0), Kit.at(ring(0.007), 0, -0.007, 0), Kit.ring(0.395, 0.41, 0.008, 'y', 24, 0)], count), // prettier-ignore
  };
  for (const z of dims.bores) p.anchors.push([0.43, 1.6, z]);
}
