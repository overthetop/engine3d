import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { HP_PUMP } from '../chain';
import type { M47Moving } from '../moving';
import { camCenter, HALF } from '../shapes';
import { SKIRT_Y } from './block';

export const CASE_Z = 2.48;
/** Around the chains: crankshaft at the bottom, the high-pressure pump to the right, the camshafts at the top. */
const EDGE: Vec2[] = [[0.98, SKIRT_Y], [0.98, 0.1], [1.08, 0.62], [1.36, 0.98], [1.5, 1.38], [1.38, 1.8], [1.12, 2.3], [0.93, 2.9], [0.85, 3.3], [0.84, 3.72], [0.68, 3.99], [0.4, 4.08], [-0.4, 4.0], [-0.7, 3.9], [-0.83, 3.62], [-0.83, 2.7], [-0.8, 1.7], [-0.9, 1.0], [-0.98, 0.55], [-0.98, 0.1], [-0.98, SKIRT_Y]]; // prettier-ignore
/** Height of the joint between the lower and the upper cover. */
const JOINT = 2.2;

/** Aluminum case over the chains, with the vacuum pump for the brakes on the end of the exhaust camshaft. */
export function timingcase(p: Part, moving: M47Moving): void {
  const from = HALF + 0.005;
  const outer = Kit.curveThrough(EDGE.map(([x, y]) => [x, y, 0])).getSpacedPoints(72).map(({ x, y }): Vec2 => [x, Math.max(y, SKIRT_Y)]); // prettier-ignore
  const inner = Kit.inset(outer, 0.045).map(([x, y]): Vec2 => [x, y < SKIRT_Y + 0.05 ? SKIRT_Y : y]);
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...outer, ...inner.toReversed()]), CASE_Z - from - 0.02, { bevel: 0 }), 0, 0, (from + CASE_Z - 0.02) / 2)); // prettier-ignore
  const flange = Kit.inset(outer, -0.05).map(([x, y]): Vec2 => [x, y < SKIRT_Y + 0.05 ? SKIRT_Y : y]);
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...flange, ...outer.toReversed()]), 0.05, { bevel: 0.006 }), 0, 0, from + 0.03)); // prettier-ignore
  const front = Kit.poly(outer);
  Kit.hole(front, 0, 0, 0.27);
  p.add('diecast', Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 24 }), 0, 0, CASE_Z - 0.022));
  // Seal around the crankshaft
  p.add('rubber', Kit.at(Kit.ring(0.172, 0.27, 0.04, 'z', 36), 0, 0, CASE_Z - 0.02));
  p.add('diecast', Kit.at(Kit.ring(0.27, 0.34, 0.05, 'z', 40), 0, 0, CASE_Z + 0.012));
  // The wall bulges over the chain wheels, and a large plug gives access to the nut of the pump
  p.add('diecast', Kit.at(Kit.cyl(0.42, 0.05, 'z', 48, 0.018), ...HP_PUMP, CASE_Z + 0.01));
  p.add('diecast', Kit.at(Kit.cyl(0.4, 0.05, 'z', 48, 0.018), ...camCenter(1), CASE_Z + 0.01));
  for (const [x, y, r] of [[...HP_PUMP, 0.2], [...camCenter(1), 0.17]]) p.add('satin', Kit.at(Kit.cyl(r, 0.05, 'z', 36), x, y, CASE_Z + 0.05), Kit.at(Kit.hex(r * 0.45, 0.05, 'z'), x, y, CASE_Z + 0.09)); // prettier-ignore
  const ribs: [number, number, number, number][] = [
    [0, 0.72, 1.3, 0],
    [0, 2.62, 1.45, 0],
    [0.1, 3.12, 1.4, 0],
    [0.44, 0.62, 0.9, 0.97],
    [-0.5, 0.5, 0.8, 2.36],
    [0.64, 2.55, 1.3, 1.87],
    [-0.62, 1.3, 1.1, Math.PI / 2],
    [0.56, -0.28, 0.6, -0.4],
    [-0.56, -0.28, 0.6, 0.4],
  ];
  for (const [x, y, length, turn] of ribs) p.add('diecast', Kit.at(Kit.box(length, 0.045, 0.05, 0.014), x, y, CASE_Z + 0.01, 0, 0, turn)); // prettier-ignore
  p.add('dark', Kit.at(Kit.box(1.92, 0.008, 0.008, 0), 0.16, JOINT, CASE_Z + 0.001));
  // Bolts in bosses around the edge
  const bolts = Kit.along(outer.toSpliced(-1), 0.47).filter(([, y]) => y > SKIRT_Y + 0.1);
  for (const [x, y] of bolts) p.add('diecast', Kit.at(Kit.cyl(0.058, CASE_Z - from - 0.01, 'z', 16), x, y, (CASE_Z + from) / 2)); // prettier-ignore
  p.add('zinc', Kit.boltsOn(bolts, CASE_Z - 0.006, 1, 0.03));
  vacuumPump(p, moving);
  p.anchors.push([0.8, 0.4, CASE_Z], [-0.8, 0.4, CASE_Z], [0, 3.1, CASE_Z]);
}

/** Vane pump. It makes the vacuum for the brake booster, and for the valves and flaps of this engine. */
function vacuumPump(p: Part, moving: M47Moving): void {
  const [x, y] = camCenter(-1);
  const put = (g: ReturnType<typeof Kit.cyl>, z: number) => Kit.at(g, x, y, z);
  p.add('diecast', put(Kit.lathe([[0.1, 0], [0.33, 0], [0.33, 0.05], [0.28, 0.07], [0.28, 0.24], [0.25, 0.28], [0, 0.28]], 44, 'z'), CASE_Z)); // prettier-ignore
  for (const [dx, dy] of Kit.circle(3, 0.33, 0.52)) {
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.07, 'z', 16), x + dx, y + dy, CASE_Z + 0.035));
    p.add('zinc', Kit.boltsOn([[x + dx, y + dy]], CASE_Z + 0.07, 1, 0.032));
  }
  for (const a of [0.2, 0.72, 1.24, 1.77, 2.29, 2.81]) p.add('diecast', Kit.at(Kit.box(0.44, 0.022, 0.022, 0.005), x, y, CASE_Z + 0.285, 0, 0, a)); // prettier-ignore
  // Connection for the brake booster, with a thin one for the engine beside it
  const pipe: Vec3[] = [[x - 0.1, y + 0.2, CASE_Z + 0.16], [x - 0.16, y + 0.36, CASE_Z + 0.16], [x - 0.24, y + 0.48, CASE_Z + 0.1], [x - 0.38, y + 0.54, CASE_Z - 0.04]]; // prettier-ignore
  p.add('plastic', Kit.tube(pipe, 0.05, 20, 14));
  p.add(
    'dark',
    Kit.aim(Kit.cyl(0.036, 0.006, 'y', 14, 0), [x - 0.381, y + 0.541, CASE_Z - 0.041], [-0.14, 0.06, -0.14]),
  );
  // The rotor sits off center, and its vane slides to and fro
  const inside = p.addHidden();
  const spin = p.addGroup(x, y, 0, inside);
  p.mesh('steel', [Kit.at(Kit.cyl(0.13, 0.16, 'z', 28), 0, 0, CASE_Z + 0.13), Kit.at(Kit.box(0.4, 0.04, 0.15, 0.01), 0, 0, CASE_Z + 0.13)], spin); // prettier-ignore
  moving.vacuumPump = { spin, ratio: -0.5 };
}
