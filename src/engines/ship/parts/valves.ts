import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';

/** Exhaust valves (instanced, drawn closed). */
export function valves(p: Part, moving: ShipMoving): void {
  const head = Kit.lathe(
    [
      [0, 5.172],
      [0.105, 5.172],
      [0.114, 5.18],
      [0.116, 5.19],
      [0.1, 5.212],
      [0.06, 5.235],
      [0.034, 5.28],
      [0.025, 5.36],
    ],
    28,
  );
  const spindle = Kit.lathe(
    [
      [0.025, 5.36],
      [0.024, 6.16],
      [0.018, 6.17],
      [0, 6.17],
    ],
    16,
  );
  // Vanes let the leaving gas turn the valve, so that it wears evenly
  const vanes = Kit.circle(6, 1).map((_, i) =>
    Kit.at(Kit.box(0.045, 0.07, 0.008, 0.002), 0.045, 5.56, 0, 0.5).rotateY((i / 6) * Math.PI * 2),
  );
  const piston = [Kit.at(Kit.cyl(0.1, 0.035, 'y', 32), 0, 5.99, 0), Kit.at(Kit.cyl(0.045, 0.06, 'y', 20), 0, 6.03, 0)];
  const seals = [-0.01, 0.01].map((dy) => Kit.at(Kit.ring(0.09, 0.104, 0.008, 'y', 24, 0), 0, 5.99 + dy, 0));
  moving.valves = p.instanced(
    { exvalve: [head], steel: [spindle], satin: vanes, alu: piston, rubber: seals },
    dims.bores.length,
  );
  dims.bores.forEach((z) => p.anchors.push([0, 5.5, z]));
}
