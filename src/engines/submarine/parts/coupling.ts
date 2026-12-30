import { Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { SubmarineMoving } from '../moving';
import { boltRing } from '../shapes';

const Z = -3.1;

/** Flexible coupling between crankshaft and generator, with the teeth for turning the engine by hand. */
export function coupling(p: Part, moving: SubmarineMoving): void {
  const spin = (moving.coupling = new Group());
  p.content.add(spin);
  p.mesh(
    'forged',
    [
      Kit.at(Kit.gear(0.56, 90, 0.08, { bore: 0.12, depth: 0.028, bevel: 0.004 }), 0, 0, Z + 0.06),
      Kit.at(Kit.ring(0.1, 0.3, 0.07, 'z', 40), 0, 0, -3.018),
      Kit.at(Kit.ring(0.11, 0.46, 0.06, 'z', 48), 0, 0, Z - 0.11),
      Kit.at(Kit.ring(0.11, 0.19, 0.16, 'z', 36), 0, 0, Z - 0.19),
    ],
    spin,
  );
  // Thin steel discs flex between the flanges
  p.mesh(
    'steel',
    [-0.012, -0.032, -0.052].map((o) => Kit.at(Kit.ring(0.2, 0.44, 0.01, 'z', 48, 0), 0, 0, Z + o)),
    spin,
  );
  p.mesh(
    'satin',
    Kit.circle(12, 0.37).map(([x, y]) => Kit.at(Kit.cyl(0.045, 0.075, 'z', 18), x, y, Z - 0.05)),
    spin,
  );
  p.mesh(
    'bolt',
    [...boltRing(12, 0.37, [0, 0, Z + 0.1], 1, 0.026), ...boltRing(12, 0.37, [0, 0, Z - 0.14], -1, 0.026)],
    spin,
  );
  // Marks for setting the injection timing
  const marks = Kit.circle(24, 0.52).map(([x, y], i) =>
    Kit.at(Kit.box(i % 6 ? 0.025 : 0.05, 0.006, 0.002, 0), x, y, Z + 0.101, 0, 0, Math.atan2(y, x)),
  );
  p.mesh('yellow', marks, spin);
  p.anchors.push([0, 0, Z]);
}
