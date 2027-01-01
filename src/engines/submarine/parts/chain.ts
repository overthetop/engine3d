import * as Kit from '../../../modeling/kit';
import { chainLinks, chainLoop, sprocket } from '../../../modeling/chain';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { bolts, slab } from '../shapes';

const { top, camX, camY, chainZ } = dims;
export const SPROCKET_TEETH = 16;
const IDLER_TEETH = 8;
/** An inch and a half. */
const PITCH = 0.0762;
const ROWS = [-0.026, 0.026];

/**
 * The chain runs over the sprocket of the upper crankshaft, under the two timing sprockets, over those of the
 * camshafts, and under the tightener. Counterclockwise from the crankshaft.
 */
export const loop = chainLoop(
  [
    { x: 0, y: top, teeth: SPROCKET_TEETH },
    { x: -0.27, y: 3.5, teeth: IDLER_TEETH, outside: true },
    { x: -camX, y: camY, teeth: SPROCKET_TEETH },
    { x: 0, y: 2.93, teeth: IDLER_TEETH },
    { x: camX, y: camY, teeth: SPROCKET_TEETH },
    { x: 0.27, y: 3.5, teeth: IDLER_TEETH, outside: true },
  ],
  PITCH,
);
/** Wheels of the loop: crankshaft, left timing wheel, left camshaft, tightener, right camshaft, right timing wheel. */
const at = (wheel: number, dz: number, bore: number) => Kit.at(sprocket(loop, wheel, bore, false), 0, 0, chainZ + dz);
const pair = (wheel: number, bore: number) => ROWS.map((dz) => at(wheel, dz, bore));

/** The double roller chain with its three driving and driven sprockets. */
export function chain(p: Part, moving: SubmarineMoving): void {
  moving.links = chainLinks(p, loop, ROWS, 1);
  const hub = (r: number) => Kit.at(Kit.ring(r, r + 0.05, 0.13, 'z', 24), 0, 0, chainZ);
  const wheels = [
    { wheel: 0, x: 0, y: top, r: 0.1 },
    { wheel: 2, x: -camX, y: camY, r: 0.05 },
    { wheel: 4, x: camX, y: camY, r: 0.05 },
  ];
  for (const { wheel, x, y, r } of wheels) {
    const spin = turning(moving, p.addGroup(x, y), 'upper', 1);
    p.mesh('satin', [...pair(wheel, r), hub(r)], spin);
    p.mesh('bolt', bolts(Kit.circle(4, r + 0.03, 0.4).map(([a, b]): Vec3 => [a, b, chainZ + 0.065]), [0, 0, 1], 0.012), spin); // prettier-ignore
  }
  p.anchors.push([0, top + 0.2, chainZ], [0.4, 3.07, chainZ], [-0.4, 3.07, chainZ]);
}

/** Timing sprockets on the lever that shifts them, and the tightener below. */
export function tightener(p: Part, moving: SubmarineMoving): void {
  const wheels = [
    { wheel: 1, x: -0.27, y: 3.5 },
    { wheel: 5, x: 0.27, y: 3.5 },
    { wheel: 3, x: 0, y: 2.93 },
  ];
  const back = chainZ - 0.1;
  for (const { wheel, x, y } of wheels) {
    const rate = (wheel === 3 ? 1 : -1) * (SPROCKET_TEETH / IDLER_TEETH);
    const spin = turning(moving, p.addGroup(x, y), 'upper', rate);
    p.mesh('satin', [...pair(wheel, 0.03), Kit.at(Kit.ring(0.03, 0.06, 0.1, 'z', 18), 0, 0, chainZ)], spin);
    p.add('steel', Kit.at(Kit.cyl(0.03, 0.2, 'z', 12, 0), x, y, chainZ - 0.02));
    p.add('zinc', Kit.at(Kit.hex(0.032, 0.03, 'z'), x, y, chainZ + 0.085));
  }
  // The lever carries both timing sprockets: moving it up or down shifts the camshafts against the crankshaft
  p.add('forged', Kit.at(Kit.ext(Kit.poly(Kit.hull([[-0.27, 3.5, 0.06], [0.27, 3.5, 0.06]], 0, 20)), 0.035, { bevel: 0.006 }), 0, 0, back)); // prettier-ignore
  p.add('forged', Kit.at(Kit.ext(Kit.poly(Kit.hull([[-0.04, 2.93, 0.055], [-0.34, 2.84, 0.05]], 0, 20)), 0.035, { bevel: 0.006 }), 0, 0, back)); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.018, 0.34, 'y', 8, 0), 0, 3.32, back), Kit.at(Kit.cyl(0.03, 0.12, 'z', 12, 0), -0.34, 2.84, back - 0.03)); // prettier-ignore
  p.add('zinc', ...[3.4, 3.24].map((y) => Kit.at(Kit.hex(0.032, 0.03), 0, y, back)));
  p.add('forged', Kit.at(slab(0.12, 0.05, 0.14, 0.006), 0, 3.32, back - 0.03), Kit.at(slab(0.05, 0.16, 0.05, 0.006), -0.16, 2.8, back)); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.16, 'y', 8, 0), -0.16, 2.74, back));
  p.anchors.push([0.27, 3.5, chainZ + 0.1], [0, 2.93, chainZ + 0.1]);
}
