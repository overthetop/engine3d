import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { COOLER, FILTER } from '../layout';

const PLATES = 13;
const PITCH = 0.024;

/** Stack of plates where the oil passes its heat to the coolant, and the oil filter beside it. */
export function heatexchanger(p: Part): void {
  cooler(p);
  filter(p);
  p.anchors.push([COOLER.x, COOLER.top - 0.2, COOLER.z + 0.3], [FILTER[0], FILTER[1], -0.4]);
}

function cooler(p: Part): void {
  const { x, top, z, w, d } = COOLER;
  // Bracket with the oil passages, bolted to the gear housing
  const back = dims.motorZ;
  const front = z + d / 2;
  p.add('diecast', Kit.at(Kit.box(w * 0.7, 0.1, front - back - 0.12, 0.016), x, top - 0.02, (front + back - 0.12) / 2));
  p.add('diecast', Kit.at(Kit.box(w * 0.7, 0.3, 0.1, 0.02), x, top - 0.1, back + 0.05));
  for (const dx of [-0.21, 0.21]) p.add('zinc', Kit.boltsOn([[x + dx, top - 0.14]], back + 0.1, 1, 0.034));
  for (let i = 0; i < PLATES; i++) {
    const y = top - 0.07 - i * PITCH;
    p.add('polish', Kit.loft([
      { y: y - PITCH + 0.002, w: w - 0.045, d: d - 0.045, r: 0.07, x, z },
      { y: y - 0.007, w, d, r: 0.085, x, z },
      { y, w, d, r: 0.085, x, z },
    ], { seg: 4 })); // prettier-ignore
  }
  const bottom = top - 0.07 - PLATES * PITCH;
  p.add('polish', Kit.plan(Kit.rect(w - 0.02, d - 0.02, 0.08, x, -z), bottom - 0.02, bottom + 0.004, { bevel: 0.004 }));
  for (const [dx, dz] of [[-0.29, -0.2], [0.29, 0.2], [0.29, -0.2]] as const)
    p.add('polish', Kit.at(Kit.lathe([[0, -0.012], [0.05, -0.012], [0.075, 0], [0.075, 0.01], [0, 0.01]], 28), x + dx, bottom - 0.02, z + dz)); // prettier-ignore
  for (const dz of COOLER_PORTS) {
    p.add('polish', Kit.at(Kit.ring(0.05, 0.063, 0.22, 'x', 28), x - w / 2 - 0.08, top - 0.2, z + dz));
    p.add('polish', Kit.at(Kit.torus(0.064, 0.011, 'x', 28, 8), x - w / 2 - 0.17, top - 0.2, z + dz));
  }
}

/** Where the coolant goes in and out, along Z from the middle. */
export const COOLER_PORTS = [-0.17, 0.17] as const;

/** Spin-on oil filter, screwed to the gear housing. */
function filter(p: Part): void {
  const [x, y, r] = FILTER;
  const at = (g: BufferGeometry) => Kit.at(g, x, y, dims.motorZ);
  p.add('diecast', at(Kit.cyl(r + 0.03, 0.16, 'z', 48)).translate(0, 0, 0.08));
  p.add('rubber', at(Kit.ring(r - 0.05, r - 0.012, 0.02, 'z', 48)).translate(0, 0, 0.168));
  const can: Vec2[] = [[0, 0.176], [r - 0.012, 0.176], [r, 0.186], [r, 0.215], [r - 0.012, 0.23], [r - 0.012, 0.74], [r - 0.03, 0.79], [r - 0.07, 0.81], [0, 0.81]]; // prettier-ignore
  p.add('gloss', at(Kit.lathe(can, 56, 'z')));
  // Flutes for the wrench
  for (const [dx, dy] of Kit.circle(15, r - 0.02))
    p.add('gloss', Kit.at(Kit.cyl(0.016, 0.1, 'z', 8), x + dx, y + dy, dims.motorZ + 0.74));
  p.label('OIL FILTER', 0.34, 0.08, [x, y - r + 0.0105, dims.motorZ + 0.48, Math.PI / 2, 0, Math.PI / 2], {
    color: '#e6e9ec',
    metalness: 0.1,
  });
}
