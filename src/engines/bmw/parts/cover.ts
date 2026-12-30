import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';

/** Floor of the channel between the camshafts, where the coils sit. */
export const CHANNEL_Y = 3.765;
const TOP = 3.86;

/** Valve cover: two humps over the camshafts, and a channel for the ignition coils between them. */
export function cover(p: Part): void {
  const w = HEAD_W;
  const right: Vec2[] = [[w, COVER_Y], [w, 3.6], [w - 0.03, 3.7], [w - 0.13, 3.81], [w - 0.24, TOP], [0.3, TOP], [0.245, 3.84], [0.215, CHANNEL_Y]]; // prettier-ignore
  const outline = [...right, ...right.map(([x, y]): Vec2 => [-x, y]).reverse()];
  const inside = Kit.inset(outline, 0.045).map(([x, y]): Vec2 => [x, Math.abs(x) > 0.7 && y < 3.5 ? COVER_Y : y]);
  const skin = Kit.poly([...outline, ...inside.toReversed()]);
  p.add('wrinkle', Kit.ext(skin, HALF * 2 - 0.02, { bevel: 0.01, crease: 0.75 }));
  for (const f of [-1, 1]) p.add('wrinkle', Kit.at(Kit.ext(Kit.poly(outline), 0.05, { bevel: 0.012 }), 0, 0, f * (HALF - 0.035))); // prettier-ignore
  const rim = Kit.rect(w * 2 + 0.07, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(w * 2 - 0.09, HALF * 2 - 0.12, 0.05));
  p.add('wrinkle', Kit.plan(rim, COVER_Y + 0.006, COVER_Y + 0.055, { bevel: 0.01 }));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.006, { bevel: 0 }));
  for (const side of SIDES) {
    // Machined ribs along the humps, bright where the paint is cut away
    for (const x of [0.37, 0.45, 0.53])
      for (const [z, length] of [
        [1.9, 1.5],
        [0, 1.6],
        [-1.9, 1.5],
      ]) {
        // prettier-ignore
        if (side < 0 && z > 0) continue; // the oil filler sits there
        p.add('wrinkle', Kit.at(Kit.box(0.034, 0.03, length, 0.006), side * x, TOP + 0.012, z));
        p.add('polish', Kit.at(Kit.box(0.022, 0.008, length - 0.03, 0.002), side * x, TOP + 0.029, z));
      }
    for (const z of [-2.75, -1.82, -0.91, 0, 0.91, 1.82, 2.75]) {
      p.add('wrinkle', Kit.at(Kit.cyl(0.055, 0.1, 'y', 14), side * (w + 0.005), COVER_Y + 0.05, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (w + 0.005), COVER_Y + 0.1, z));
    }
  }
  for (const z of dims.bores) p.add('rubber', Kit.at(Kit.ring(0.1, 0.13, 0.03, 'y', 20), 0, CHANNEL_Y + 0.012, z));
  fillerAndBreather(p);
  p.label('3.2  24V', 0.62, 0.15, [-0.45, TOP + 0.004, 0.94, -Math.PI / 2, 0, Math.PI / 2], { color: '#dfe5ec' });
  p.anchors.push([-w, COVER_Y, 2.8], [w, COVER_Y, 2.8], [w, COVER_Y, -2.8], [-w, COVER_Y, -2.8]);
}

function fillerAndBreather(p: Part): void {
  const [x, z] = [-0.47, 1.95];
  p.add('wrinkle', Kit.at(Kit.cyl(0.21, 0.05, 'y', 28), x, TOP + 0.01, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.15, 0], [0.15, 0.05], [0.175, 0.06], [0.175, 0.13], [0.15, 0.15], [0, 0.155]], 28), x, TOP + 0.03, z), Kit.at(Kit.box(0.24, 0.05, 0.04), x, TOP + 0.2, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.173)) p.add('plastic', Kit.at(Kit.cyl(0.014, 0.075, 'y', 6, 0), x + dx, TOP + 0.125, z + dz)); // prettier-ignore
  // Blow-by leaves through a hose to the oil separator
  p.add('plastic', Kit.at(Kit.cyl(0.075, 0.1, 'y', 16), 0.62, TOP - 0.02, 2.3));
  p.add('rubber', Kit.tube([[0.62, 3.86, 2.3], [0.64, 3.98, 2.32], [0.8, 4.05, 2.42], [1.0, 3.92, 2.5], [1.1, 3.6, 2.68], [1.12, 3.2, 2.76]], 0.055, 26, 10)); // prettier-ignore
}
