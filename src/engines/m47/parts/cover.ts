import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { camCenter, COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';
import { SENSOR_Z } from './cams';

/** Floor of the channel for the injectors, and top of the humps over the camshafts. */
export const CHANNEL_Y = 3.78;
export const TOP_Y = 3.93;
/** Outlet of the oil separator, where the hose to the air pipe starts. */
export const BREATHER = [-0.42, 4.05, -0.62] as const;

/** Cover over the camshafts with the oil separator on top. The injectors stand in the channel between its humps. */
export function cover(p: Part): void {
  const w = HEAD_W;
  const right: Vec2[] = [[w, COVER_Y], [w, 3.66], [w - 0.03, 3.75], [w - 0.1, 3.86], [w - 0.2, TOP_Y], [0.25, TOP_Y], [0.2, 3.9], [0.165, CHANNEL_Y]]; // prettier-ignore
  const outline = [...right, ...right.map(([x, y]): Vec2 => [-x, y]).reverse()];
  const inside = Kit.inset(outline, 0.04).map(([x, y]): Vec2 => [x, y < COVER_Y + 0.05 ? COVER_Y : y]);
  p.add('diecast', Kit.ext(Kit.poly([...outline, ...inside.toReversed()]), HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 })); // prettier-ignore
  for (const f of [-1, 1]) p.add('diecast', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, f * (HALF - 0.035))); // prettier-ignore
  const rim = Kit.rect(w * 2 + 0.07, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('diecast', Kit.plan(rim, COVER_Y + 0.006, COVER_Y + 0.055, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.006, { bevel: 0 }));
  for (const side of SIDES) {
    for (const z of [-1.8, -1.12, -0.46, 0.2, 0.9, 1.54]) {
      p.add('diecast', Kit.at(Kit.cyl(0.052, 0.1, 'y', 14), side * (w + 0.012), COVER_Y + 0.05, z));
      p.add('rubber', Kit.at(Kit.cyl(0.044, 0.02, 'y', 14), side * (w + 0.012), COVER_Y + 0.105, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (w + 0.012), COVER_Y + 0.115, z));
    }
    // Ribs along both humps
    for (const x of [0.3, 0.4, 0.5]) p.add('diecast', Kit.at(Kit.box(0.02, 0.03, side > 0 ? 3.2 : 1.05, 0.006), side * x, TOP_Y + 0.004, side > 0 ? -0.2 : 1.2)); // prettier-ignore
  }
  for (const z of dims.bores) {
    p.add('diecast', Kit.at(Kit.ring(0.1, 0.155, 0.07, 'y', 28), 0, CHANNEL_Y + 0.014, z));
    p.add('rubber', Kit.at(Kit.ring(0.086, 0.12, 0.03, 'y', 24), 0, CHANNEL_Y + 0.06, z));
  }
  for (const z of [0.91, 0, -0.91]) p.add('diecast', Kit.at(Kit.box(0.38, 0.1, 0.035, 0.01), 0, CHANNEL_Y + 0.05, z));
  separator(p);
  filler(p);
  p.add('diecast', Kit.at(Kit.cyl(0.13, 0.06, 'y', 22), camCenter(1)[0], TOP_Y - 0.01, SENSOR_Z));
  p.label('DIESEL 16V', 0.74, 0.12, [0.4, TOP_Y + 0.0215, 0.62, -Math.PI / 2, 0, Math.PI / 2], { color: '#e8ecf0' });
  p.anchors.push([-w, COVER_Y, 1.8], [w, COVER_Y, 1.8], [w, COVER_Y, -1.8], [-w, COVER_Y, -1.8]);
}

/** Cyclone that spins the oil out of the crankcase gas before the engine breathes it in again. */
function separator(p: Part): void {
  const [x, y, z] = BREATHER;
  p.add('plastic', Kit.at(Kit.box(0.44, 0.1, 1.3, 0.025), x, TOP_Y + 0.03, -1.0));
  p.add('plastic', Kit.at(Kit.cyl(0.17, 0.2, 'y', 32, 0.02), x, TOP_Y + 0.14, -1.34));
  p.add('plastic', Kit.at(Kit.box(0.24, 0.12, 0.62, 0.02), x, TOP_Y + 0.12, -0.98));
  for (const dx of [-0.17, 0.17]) for (const dz of [-1.58, -1.12, -0.42]) p.add('zinc', Kit.boltAt(0.022, 0.03, x + dx, TOP_Y + 0.08, dz)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.075, 0.14, 'z', 22), x, y, z));
}

function filler(p: Part): void {
  const [x, z] = [-0.42, 1.36];
  p.add('diecast', Kit.at(Kit.cyl(0.2, 0.06, 'y', 30), x, TOP_Y + 0.01, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.15, 0], [0.15, 0.04], [0.175, 0.05], [0.175, 0.12], [0.15, 0.14], [0, 0.145]], 30), x, TOP_Y + 0.04, z), Kit.at(Kit.box(0.26, 0.05, 0.045), x, TOP_Y + 0.2, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.173)) p.add('plastic', Kit.at(Kit.cyl(0.014, 0.065, 'y', 6, 0), x + dx, TOP_Y + 0.125, z + dz)); // prettier-ignore
}
