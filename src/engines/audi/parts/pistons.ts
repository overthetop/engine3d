import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { AudiMoving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.409;
/** Height of each ring's groove. */
const GROOVES = [0.015, 0.018, 0.023];

/** Cast pistons with a shallow bowl that turns the spray toward the spark plug. Their origin is the pin. */
export function pistons(p: Part, moving: AudiMoving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.37, y - half], [0.37, y + half], [R, y + half]]; // prettier-ignore
  });
  const outside: Vec2[] = [[0, c - 0.075], [0.3, c - 0.09], [0.33, 0.1], [R, 0.1], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0.27, c]]; // prettier-ignore
  const bowl: Vec2[] = [[0.27, c], [0.25, c - 0.012], [0.19, c - 0.03], [0.1, c - 0.036], [0, c - 0.036]]; // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.6, [0.19, 0.255]);
  skirt.holes.push(slipper(new Path(), 0.376, 0.5, [0.15, 0.215]));
  const pocket = (x: number, z: number, r: number) => {
    // Only the part of the pocket that lies on the flat rim shows
    const s = new Shape();
    const out = Math.atan2(z, x);
    s.absarc(0, 0, 0.392, out - 0.36, out + 0.36, false);
    s.absarc(x, z, r, out + 0.62, out - 0.62, true);
    return Kit.plan(s, c + 0.0005, c + 0.003, { bevel: 0, curve: 10 });
  };
  const { intake, exhaust } = dims;
  moving.piston = p.instanced(
    {
      piston: [Kit.lathe(outside, 36), ...[-1, 1].map((s) => Kit.at(Kit.ring(0.115, 0.17, 0.12, 'z', 20), 0, 0, s * 0.2))], // prettier-ignore
      // The skirt is coated against wear
      aluDark: [Kit.plan(skirt, -0.19, 0.105, { bevel: 0.006, curve: 14 })],
      bowl: [Kit.lathe(bowl, 32), ...[-1, 1].flatMap((s) => [pocket(intake.x, s * intake.z, 0.1), pocket(-exhaust.x, s * exhaust.z, 0.1)])], // prettier-ignore
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.6, z]);
}

/** Pins with a coat as hard as diamond, black and glossy, and the rings that keep them in. */
export function pins(p: Part, moving: AudiMoving): void {
  moving.pins = p.instanced(
    {
      gloss: [Kit.ring(0.066, 0.115, 0.56, 'z', 24)],
      zinc: [-1, 1].map((s) => Kit.at(Kit.torus(0.112, 0.009, 'z', 24, 6), 0, 0, s * 0.286)),
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.6, z]);
}
