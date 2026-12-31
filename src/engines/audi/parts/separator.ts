import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TURBO } from '../shapes';
import { TOP_Y } from './cover';

const X = 0.53;
const Y = TOP_Y + 0.02;

/** Fine oil separator of black plastic on top of the engine, with the valve that sets the pressure in the crankcase. */
export function separator(p: Part): void {
  const layer = (y: number, w: number, d: number, r = 0.08) => ({ y, w, d, r, x: X, z: -0.42 });
  p.add('plastic', Kit.loft([layer(Y, 0.5, 1.66), layer(Y + 0.13, 0.5, 1.66), layer(Y + 0.16, 0.44, 1.6)], { seg: 5 }));
  p.add('plastic', Kit.at(Kit.box(0.56, 0.035, 1.72, 0.01), X, Y + 0.02, -0.42));
  // Ribs over the passages that whirl the oil out of the gas
  for (let i = 0; i < 8; i++) p.add('plastic', Kit.at(Kit.box(0.4, 0.03, 0.022, 0.005), X, Y + 0.165, -0.98 + i * 0.1));
  for (const x of [-0.1, 0.1]) p.add('plastic', Kit.at(Kit.box(0.022, 0.034, 0.74, 0.005), X + x, Y + 0.165, -0.63));
  // Pressure valve: a wide membrane under a round lid
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.27, 0], [0.27, 0.05], [0.245, 0.07], [0.24, 0.12], [0.2, 0.15], [0.07, 0.16], [0.06, 0.19], [0, 0.19]], 40), X, Y + 0.13, 0.12)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.255)) p.add('plastic', Kit.at(Kit.box(0.03, 0.05, 0.03, 0.005), X + dx, Y + 0.175, 0.12 + dz, 0, Math.atan2(dx, dz))); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.014, 0.004, 'y', 10, 0), X, Y + 0.321, 0.12));
  for (const [dx, dz] of [
    [-0.29, 0.38],
    [0.29, 0.38],
    [-0.29, -0.42],
    [0.29, -0.42],
    [-0.29, -1.2],
    [0.29, -1.2],
  ]) {
    // prettier-ignore
    if (dx > 0) p.add('plastic', Kit.at(Kit.cyl(0.045, 0.09, 'y', 14), X + dx, Y + 0.035, dz));
    if (dx > 0) p.add('zinc', Kit.boltAt(0.026, 0.035, X + dx, Y + 0.08, dz));
  }
  p.label('TFSI', 0.34, 0.12, [X, Y + 0.163, -1.12, -Math.PI / 2, 0, Math.PI / 2], { color: '#cfd4da', metalness: 0.2 }); // prettier-ignore
  p.anchors.push([X, Y + 0.3, 0.12]);
}

/** Two ways for the cleaned gas: one while there is boost, and one while there is none. */
export function breather(p: Part): void {
  // To the inlet of the turbocharger, across the front of the cover
  const inlet = TURBO.compressor + 0.62;
  p.add('plastic', Kit.tube([[X - 0.18, Y + 0.24, 0.22], [X - 0.32, Y + 0.25, 0.4], [0.02, Y + 0.28, 0.66], [-0.45, Y + 0.34, 0.86], [-0.95, Y + 0.31, 1.0], [-1.3, 3.6, 1.22], [TURBO.x + 0.15, 3.14, inlet - 0.02], [TURBO.x + 0.06, 3.02, inlet]], 0.066, 46, 12)); // prettier-ignore
  for (const [x, y, z, ry] of [[X - 0.21, Y + 0.243, 0.255, -0.75], [-1.3, 3.6, 1.22, 0]]) p.add('black', Kit.at(Kit.ring(0.06, 0.082, 0.09, ry ? 'z' : 'y', 18), x, y, z, 0, ry, ry ? 0 : -0.5)); // prettier-ignore
  // Second way out: into the intake manifold while there is no boost
  p.add('plastic', Kit.tube([[X + 0.2, Y + 0.08, -0.9], [X + 0.36, Y + 0.1, -0.9], [0.98, Y + 0.02, -0.9], [1.12, 3.72, -0.89], [1.2, 3.4, -0.88], [1.24, 3.32, -0.88]], 0.045, 26, 12)); // prettier-ignore
  p.add('black', Kit.at(Kit.ring(0.04, 0.062, 0.08, 'x', 16), X + 0.33, Y + 0.095, -0.9));
  p.anchors.push([-0.45, Y + 0.34, 0.86], [1.12, 3.72, -0.89]);
}
