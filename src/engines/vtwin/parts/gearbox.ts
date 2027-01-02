/* The motorcycle's separate gearbox behind the engine, and the starter on top of it. */
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { CLUTCH, COUNTER } from '../dims';
import { CLUTCH_RATIO } from '../drives';
import type { VTwinMoving } from '../moving';
import { screwsOn } from '../shapes';

const [mx, my] = CLUTCH;
const [kx, ky] = COUNTER;
/** Outline of the housing. */
const CASE: readonly Vec2[] = [[-2.06, 0.3], [-2.1, -0.6], [-2.25, -0.86], [-3.5, -0.86], [-3.64, -0.7], [-3.64, 0.44], [-3.5, 0.58], [-2.25, 0.56]]; // prettier-ignore
const SCREWS: readonly Vec2[] = [[-2.28, 0.45], [-2.85, 0.5], [-3.46, 0.48], [-3.55, -0.1], [-3.5, -0.72], [-2.9, -0.78], [-2.3, -0.74], [-2.15, -0.15]]; // prettier-ignore

/** Housing with the door on the right, which carries the bearings. */
export function gearcase(p: Part): void {
  const box = Kit.poly(CASE);
  box.holes.push(new Path(Kit.inset(CASE.toReversed(), 0.08).map(([x, y]) => ({ x, y })) as never));
  p.add('case', Kit.ext(box, 1.2, { bevel: 0.02 }));
  for (const f of [1, -1]) {
    const wall = Kit.poly(CASE);
    Kit.hole(wall, mx, my, f > 0 ? 0.12 : 0.2);
    Kit.hole(wall, kx, ky, 0.14);
    p.add('case', Kit.at(Kit.ext(wall, 0.09, { bevel: 0.014, curve: 20 }), 0, 0, f * 0.59));
  }
  const door = Kit.poly(Kit.inset(CASE.toReversed(), 0.03).toReversed());
  p.add('polish', Kit.at(Kit.ext(door, 0.1, { bevel: 0.03, round: 2 }), 0, 0, 0.7));
  p.add('chrome', Kit.at(Kit.cyl(0.24, 0.05, 'z', 40), mx, my, 0.76), Kit.at(Kit.cyl(0.18, 0.05, 'z', 36), kx, ky, 0.76)); // prettier-ignore
  p.add('zinc', screwsOn(SCREWS, 0.748, 1, 0.03));
  for (let i = 0; i < 5; i++) p.add('case', Kit.at(Kit.box(1.1, 0.03, 0.045, 0.01), -2.87, -0.87, -0.44 + i * 0.22));
  p.add('zinc', Kit.at(Kit.hex(0.085, 0.05), -2.5, -0.9, 0.33)); // drain plug
  p.anchors.push([-3.3, 0.3, 0.75], [-3.64, -0.2, 0]);
}

/** Radius on the main shaft and z of the five pairs of gears. */
const PAIRS = [[0.3, -0.42], [0.42, -0.2], [0.36, 0], [0.25, 0.2], [0.34, 0.42]] as const; // prettier-ignore
const TEETH = 84;

/** Main shaft and countershaft with five pairs of gears, and the drum and forks that choose one. */
export function gears(p: Part, moving: VTwinMoving): void {
  const main = turning(moving, p.addGroup(mx, my), CLUTCH_RATIO);
  const counter = turning(moving, p.addGroup(kx, ky), -CLUTCH_RATIO * 0.84);
  const gap = my - ky;
  const wheel = (r: number, z: number) => {
    const light = r > 0.24 ? { holes: 6, holeR: 0.03, holeAt: r * 0.62 } : {};
    return Kit.at(Kit.gear(r + 0.016, Math.round(r * TEETH), 0.13, { bore: 0.07, depth: 0.034, ...light }), 0, 0, z);
  };
  const dogs = (z: number) => Kit.circle(5, 0.14).map(([x, y]) => Kit.at(Kit.box(0.05, 0.05, 0.05, 0.008), x, y, z));
  p.mesh('satin', [...PAIRS.map(([r, z]) => wheel(r, z)), ...dogs(-0.105), ...dogs(0.1)], main);
  p.mesh('forged', PAIRS.map(([r, z]) => wheel(gap - r, z).rotateZ(0.06)), counter); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.095, 1.36, 'z', 26), 0, 0, 0), Kit.at(Kit.cyl(0.085, 1.0, 'z', 26), 0, 0, -1.1)], main); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.08, 1.36, 'z', 26), 0, 0, 0)], counter);
  for (const z of [-0.59, 0.59]) p.add('steel', Kit.at(Kit.ring(0.1, z < 0 ? 0.196 : 0.118, 0.085, 'z', 32), mx, my, z), Kit.at(Kit.ring(0.085, 0.138, 0.085, 'z', 30), kx, ky, z)); // prettier-ignore
  const drum: Vec2 = [-3.38, -0.34];
  p.add('alu', Kit.at(Kit.cyl(0.13, 0.9, 'z', 32), ...drum, 0));
  for (const z of [-0.22, 0.12]) {
    const slot = Array.from({ length: 41 }, (_, i): Vec3 => {
      const t = (i / 40) * Math.PI * 2;
      return [drum[0] + Math.cos(t) * 0.131, drum[1] + Math.sin(t) * 0.131, z + 0.05 * Math.max(-1, Math.min(1, Math.sin(t * 2) * 2))]; // prettier-ignore
    });
    p.add('dark', Kit.tube(slot, 0.013, 48, 5));
  }
  p.add('steel', Kit.at(Kit.cyl(0.035, 1.1, 'z', 16), -3.4, 0.0, 0));
  for (const z of [-0.105, 0.1]) {
    const fork = new Shape();
    fork.absarc(0, 0, 0.24, 2.0, 4.3, false);
    fork.absarc(0, 0, 0.17, 4.3, 2.0, true);
    p.add('bronze', Kit.at(Kit.ext(fork, 0.03, { bevel: 0.005 }), mx, my, z), Kit.at(Kit.box(0.36, 0.06, 0.03, 0.006), -3.24, 0.05, z, 0, 0, 0.2), Kit.at(Kit.cyl(0.06, 0.1, 'z', 18), -3.4, 0, z)); // prettier-ignore
  }
  p.anchors.push([mx, my, 0.1], [kx, ky, 0.1]);
}

/** Pulley of the belt to the rear wheel. It sits between gearbox and primary drive. */
export function pulley(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(mx, my), CLUTCH_RATIO * 0.6);
  p.mesh('gloss', [
    Kit.at(Kit.gear(0.46, 32, 0.2, { bore: 0.12, holes: 5, holeR: 0.08, holeAt: 0.28, depth: 0.03 }), 0, 0, -0.77),
    Kit.at(Kit.ring(0.4, 0.5, 0.014, 'z', 52), 0, 0, -0.664),
  ], spin); // prettier-ignore
  p.mesh('zinc', [Kit.at(Kit.ring(0.1, 0.2, 0.04, 'z', 6), 0, 0, -0.878)], spin);
  p.anchors.push([mx, my + 0.4, -0.77]);
}

const STARTER: Vec2 = [-2.47, 0.863];

/** Electric starter on top of the gearbox. Its small gear reaches the clutch through the inner primary. */
export function starter(p: Part): void {
  const [x, y] = STARTER;
  p.add('chrome', Kit.at(Kit.cyl(0.19, 0.72, 'z', 44, 0.02), x, y, 0.12));
  p.add('gloss', Kit.at(Kit.lathe([[0, 0], [0.19, 0], [0.2, 0.015], [0.18, 0.07], [0.08, 0.1], [0, 0.1]], 36, 'z'), x, y, 0.47)); // prettier-ignore
  p.add('case', Kit.at(Kit.lathe([[0, -0.46], [0.13, -0.46], [0.15, -0.16], [0.2, 0], [0.2, 0.18], [0, 0.18]], 34, 'z'), x, y, -0.42)); // prettier-ignore
  p.add('zinc', ...[0.42, -0.2].map((z) => Kit.at(Kit.ring(0.188, 0.198, 0.03, 'z', 40), x, y, z)));
  p.add('chrome', Kit.at(Kit.cyl(0.1, 0.42, 'z', 30), x - 0.06, y + 0.29, -0.2));
  p.add('plastic', Kit.at(Kit.cyl(0.09, 0.08, 'z', 26), x - 0.06, y + 0.29, 0.05));
  for (const [dx, dy] of [[-0.1, 0.32], [-0.02, 0.26]] as const) p.add('copper', Kit.at(Kit.cyl(0.025, 0.09, 'z', 6), x + dx, y + dy, 0.12)); // prettier-ignore
  for (const a of [0.5, 2.6]) p.add('bolt', Kit.at(Kit.cyl(0.018, 1.06, 'z', 8), x + Math.cos(a) * 0.205, y + Math.sin(a) * 0.205, 0)); // prettier-ignore
  p.add('case', Kit.at(Kit.box(0.36, 0.26, 0.34, 0.03), x - 0.1, 0.63, 0.1)); // foot on the gearbox
  p.add('steel', Kit.at(Kit.gear(0.085, 9, 0.09, { bore: 0.02, depth: 0.035 }), x, y, -0.985), Kit.at(Kit.cyl(0.035, 0.3, 'z', 14), x, y, -0.96)); // prettier-ignore
  p.anchors.push([x, y, 0.3]);
}
