import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { M264Moving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.4115;
/** Height of each ring's groove. */
const GROOVES = [0.015, 0.018, 0.023];

/** Cast pistons with a round bowl right below the injector, and a duct for cooling oil behind the rings. Their origin is the pin. */
export function pistons(p: Part, moving: M264Moving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.37, y - half], [0.37, y + half], [R, y + half]]; // prettier-ignore
  });
  const outside: Vec2[] = [[0, c - 0.075], [0.3, c - 0.09], [0.335, 0.1], [R, 0.1], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0.27, c]]; // prettier-ignore
  const bowl: Vec2[] = [[0.27, c], [0.262, c - 0.01], [0.25, c - 0.045], [0.21, c - 0.058], [0.1, c - 0.05], [0, c - 0.042]]; // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.6, [0.19, 0.255]);
  skirt.holes.push(slipper(new Path(), 0.376, 0.5, [0.15, 0.215]));
  const pocket = (x: number, z: number, r: number) => {
    // Only the part of the pocket that lies on the flat rim shows
    const s = new Shape();
    const out = Math.atan2(z, x);
    s.absarc(0, 0, 0.394, out - 0.3, out + 0.3, false);
    s.absarc(x, z, r, out + 0.55, out - 0.55, true);
    return Kit.plan(s, c + 0.0005, c + 0.003, { bevel: 0, curve: 8 });
  };
  const { intake, exhaust } = dims;
  moving.piston = p.instanced(
    {
      piston: [Kit.lathe(outside, 32), ...[-1, 1].map((s) => Kit.at(Kit.ring(0.115, 0.17, 0.12, 'z', 14), 0, 0, s * 0.2))], // prettier-ignore
      // The skirt is coated against wear
      aluDark: [Kit.plan(skirt, -0.19, 0.105, { bevel: 0.006, curve: 8 })],
      // Way in and way out of the cooling duct
      dark: [-1, 1].map((s) => Kit.at(Kit.cyl(0.028, 0.008, 'y', 10, 0), 0.325, 0.098, s * 0.12)),
      bowl: [Kit.lathe(bowl, 32), ...[-1, 1].flatMap((s) => [pocket(intake.x, s * intake.z, 0.1), pocket(-exhaust.x, s * exhaust.z, 0.1)])], // prettier-ignore
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.6, z]);
}

/** Hollow pins, and the rings that keep them in. */
export function pins(p: Part, moving: M264Moving): void {
  moving.pins = p.instanced(
    {
      steel: [Kit.ring(0.066, 0.115, 0.56, 'z', 16)],
      zinc: [-1, 1].map((s) => Kit.at(Kit.torus(0.112, 0.009, 'z', 14, 4), 0, 0, s * 0.286)),
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.6, z]);
}
