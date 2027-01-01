import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { camCenter, CASE_Z, COVER_Y, HALF, HEAD_W, SIDES } from '../shapes';

/** Floor of the channel between the camshafts, where the coils sit. */
export const CHANNEL_Y = 3.765;
export const TOP = 3.86;

/** Place of the oil filler on the cover: x and z. */
const FILLER = [-0.47, 1.95] as const;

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
  chainEnd(p);
  for (const side of SIDES) {
    // Machined ribs along the humps, bright where the paint is cut away
    for (const x of [0.37, 0.45, 0.53])
      for (const [z, length] of [
        [1.9, 1.5],
        [0, 1.6],
        [-1.9, 1.5],
      ]) {
        // prettier-ignore
        if (side < 0 && z >= 0) continue; // oil filler and separator sit there
        p.add('wrinkle', Kit.at(Kit.box(0.034, 0.03, length, 0.006), side * x, TOP + 0.012, z));
        p.add('polish', Kit.at(Kit.box(0.022, 0.008, length - 0.03, 0.002), side * x, TOP + 0.029, z));
      }
    for (const z of [-2.75, -1.82, -0.91, 0, 0.91, 1.82, 2.7]) {
      p.add('wrinkle', Kit.at(Kit.cyl(0.055, 0.1, 'y', 14), side * (w + 0.005), COVER_Y + 0.05, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * (w + 0.005), COVER_Y + 0.1, z));
    }
  }
  p.label('3.2  24V', 0.56, 0.14, [-0.45, TOP + 0.004, 1.42, -Math.PI / 2, 0, Math.PI / 2], { color: '#dfe5ec' });
  p.anchors.push([-w, COVER_Y, 2.8], [w, COVER_Y, 2.8], [w, COVER_Y, -2.8], [-w, COVER_Y, -2.8]);
}

/** Front end above the chain: wider, so that the wheels of the camshafts fit below it. */
function chainEnd(p: Part): void {
  const over = (grow: number): Vec2[] => {
    const hull = Kit.hull(SIDES.map((side) => [...camCenter(side), 0.405 + grow] as const), 0).filter((_, i) => i % 2 === 0); // prettier-ignore
    const top = hull.filter(([, y]) => y > COVER_Y + 0.01).toSorted((a, b) => b[0] - a[0]);
    const x = top[0][0];
    return [[x, COVER_Y], ...top, [-x, COVER_Y]];
  };
  const [outer, inner] = [over(0.045), over(0)];
  const from = HALF - 0.02;
  p.add('wrinkle', Kit.at(Kit.ext(Kit.poly([...outer, ...inner.toReversed()]), CASE_Z - from, { bevel: 0.006, crease: 0.75 }), 0, 0, (CASE_Z + from) / 2)); // prettier-ignore
  // Wall toward the camshafts, where the cover gets narrower
  p.add('wrinkle', Kit.at(Kit.ext(Kit.poly(outer), 0.03, { bevel: 0.006 }), 0, 0, from + 0.015));
}

/** Seal around the edge, six rings around the spark plugs, and the rubber washers under the nuts. */
export function covergasket(p: Part): void {
  const rim = Kit.rect(HEAD_W * 2 + 0.05, HALF * 2, 0.08);
  rim.holes.push(Kit.rectPath(HEAD_W * 2 - 0.07, HALF * 2 - 0.1, 0.05));
  p.add('rubber', Kit.plan(rim, COVER_Y, COVER_Y + 0.0065, { bevel: 0 }));
  for (const side of SIDES) p.add('rubber', Kit.at(Kit.box(0.055, 0.0065, 0.42, 0), side * 0.9, COVER_Y + 0.00325, 3.14)); // prettier-ignore
  for (const z of dims.bores) p.add('rubber', Kit.at(Kit.ring(0.1, 0.13, 0.035, 'y', 24), 0, CHANNEL_Y + 0.0175, z));
  p.anchors.push([HEAD_W, COVER_Y, 1.8], [-HEAD_W, COVER_Y, -1.8]);
}

/** Cap of the oil filler. */
export function oilcap(p: Part): void {
  const [x, z] = FILLER;
  p.add('rubber', Kit.at(Kit.ring(0.12, 0.17, 0.02, 'y', 28), x, TOP + 0.045, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0], [0.15, 0], [0.15, 0.03], [0.175, 0.04], [0.175, 0.11], [0.15, 0.13], [0, 0.135]], 28), x, TOP + 0.05, z), Kit.at(Kit.box(0.24, 0.05, 0.04), x, TOP + 0.2, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(12, 0.173)) p.add('plastic', Kit.at(Kit.cyl(0.014, 0.07, 'y', 6, 0), x + dx, TOP + 0.125, z + dz)); // prettier-ignore
  p.anchors.push([x, TOP + 0.15, z]);
}

/** Middle of the box on the cover, along the engine. */
const BOX_Z = 0.1;

/** Labyrinth on the cover that keeps back the oil, and the hose that sends the gas to the plenum. */
export function separator(p: Part): void {
  const x = -0.47;
  p.add('rubber', Kit.at(Kit.box(0.34, 0.012, 1.5, 0.003), x, TOP + 0.006, BOX_Z));
  p.add('plastic', Kit.loft([{ y: TOP + 0.012, w: 0.36, d: 1.52, r: 0.07, x, z: BOX_Z }, { y: TOP + 0.04, w: 0.36, d: 1.52, r: 0.07, x, z: BOX_Z }, { y: TOP + 0.05, w: 0.31, d: 1.46, r: 0.06, x, z: BOX_Z }, { y: TOP + 0.13, w: 0.28, d: 1.42, r: 0.06, x, z: BOX_Z }], { seg: 4 })); // prettier-ignore
  for (const dz of [-0.5, -0.25, 0, 0.25, 0.5]) p.add('plastic', Kit.at(Kit.box(0.24, 0.02, 0.04, 0.006), x, TOP + 0.135, BOX_Z + dz)); // prettier-ignore
  for (const [dx, dz] of [[-0.16, 0.7], [0.16, 0.7], [-0.16, -0.7], [0.16, -0.7], [0.16, 0]]) p.add('zinc', Kit.boltAt(0.022, 0.03, x + dx, TOP + 0.04, BOX_Z + dz)); // prettier-ignore
  p.add('plastic', Kit.at(Kit.cyl(0.05, 0.08, 'y', 14), x + 0.03, TOP + 0.16, BOX_Z + 0.35));
  p.add('rubber', Kit.tube([[x + 0.03, TOP + 0.18, BOX_Z + 0.35], [x + 0.09, 4.17, 0.45], [-0.1, 4.24, 0.45], [0.6, 4.24, 0.45], [1.2, 4.2, 0.45], [1.5, 4.06, 0.45], [1.66, 3.9, 0.45]], 0.05, 40, 10)); // prettier-ignore
  p.anchors.push([x, TOP + 0.1, BOX_Z]);
}

/** Pipe that leads the oil from the separator back to the pan, between the two exhaust manifolds. */
export function oilreturn(p: Part): void {
  const z = -0.06;
  p.add('satin', Kit.tube([[-0.6, TOP + 0.06, z], [-0.78, TOP + 0.05, z], [-0.92, 3.7, z], [-0.95, 3.2, z], [-0.95, 2.5, z], [-0.9, 1.9, z], [-0.88, 1.3, z], [-1.02, 0.55, z], [-1.08, 0, z], [-1.08, -0.3, z], [-1.0, -0.62, z]], 0.056, 70, 10)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.cyl(0.074, 0.22, 'y', 14), -0.95, 2.9, z));
  for (const dy of [-0.08, 0.08]) p.add('zinc', Kit.at(Kit.ring(0.074, 0.082, 0.03, 'y', 18, 0), -0.95, 2.9 + dy, z));
  p.add('zinc', Kit.at(Kit.box(0.28, 0.05, 0.012, 0.003), -0.74, 1.55, z), Kit.boltAt(0.026, 0.035, -0.64, 1.55, z + 0.006, Math.PI / 2)); // prettier-ignore
  p.add('bolt', Kit.at(Kit.hex(0.075, 0.06, 'x'), -0.95, -0.64, z));
  p.anchors.push([-0.95, 2.6, z], [-0.9, 1, z]);
}
