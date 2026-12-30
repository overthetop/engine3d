import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';

/** Crosshead pins with a guide shoe at each end (instanced, origin at the pin). */
export function crossheads(p: Part, moving: ShipMoving): void {
  const shoe = (s: 1 | -1) => {
    const plate = Kit.poly([
      [-0.285, -0.22],
      [0.285, -0.22],
      [0.285, 0.22],
      [0.17, 0.24],
      [-0.17, 0.24],
      [-0.285, 0.22],
    ]);
    return Kit.at(Kit.ext(plate, 0.076, { bevel: 0.01 }), 0, 0, s * 0.279);
  };
  const faces = [-1, 1].flatMap((s) =>
    [-1, 1].map((x) => Kit.at(Kit.box(0.02, 0.42, 0.076, 0.004), x * 0.294, 0, s * 0.279)),
  );
  const bolts = [-1, 1].flatMap((s) =>
    Kit.circle(6, 0.125).map(([x, y]) => Kit.at(Kit.hex(0.018, 0.02, 'z'), x, y, s * 0.325)),
  );
  moving.crossheads = p.instanced(
    {
      steel: [Kit.cyl(0.2, 0.48, 'z', 44)],
      forged: [shoe(1), shoe(-1), ...[-1, 1].map((s) => Kit.at(Kit.ring(0.03, 0.155, 0.02, 'z', 28), 0, 0, s * 0.32))],
      ringB: faces,
      bolt: bolts,
    },
    dims.bores.length,
  );
  dims.bores.forEach((z) => p.anchors.push([0, 1.7, z]));
}
