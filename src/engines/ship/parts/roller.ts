import * as Kit from '../../../modeling/kit';
import type { Part, PartInstances } from '../../../modeling/part';
import { dims } from '../dims';

/** Rollers that follow the cams, each in its guide (instanced, origin at the roller's center). */
export function roller(p: Part): PartInstances {
  const r = dims.rollerR;
  return p.instanced(
    {
      steel: [Kit.cyl(r, 0.08, 'z', 28)],
      forged: [
        ...[-1, 1].map((s) => Kit.at(Kit.box(0.075, 0.13, 0.014, 0.004), 0, 0.035, s * 0.05)),
        Kit.at(Kit.cyl(0.058, 0.09, 'y', 20), 0, 0.125, 0),
        Kit.at(Kit.cyl(0.028, 0.12, 'y', 14), 0, 0.2, 0),
      ],
      bolt: [Kit.cyl(0.02, 0.125, 'z', 12)],
    },
    dims.bores.length,
  );
}
