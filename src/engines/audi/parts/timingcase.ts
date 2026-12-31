import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BALANCE } from '../chain';
import { camCenter, HALF, type Side, SIDES } from '../shapes';

const BOTTOM = -0.55;
/** Joint of the aluminum lower cover with the plastic upper one. */
const JOINT = 2.86;
export const CASE_Z = 2.42;

/** Around the camshafts and their chain, and around the balance shafts and the oil pump. */
const UPPER: Vec3[] = [...SIDES.map((side): Vec3 => [...camCenter(side), 0.5]), [0, 0.6, 0.5]];
const LOWER: Vec3[] = [...BALANCE.loop.wheels.slice(1).map(({ x, y }): Vec3 => [x, y, 0.27]), [0.05, 1.95, 0.42], [0.66, -0.9, 0.3], [-0.66, -0.9, 0.3]]; // prettier-ignore

/** Counterclockwise around both, between two heights. */
function outline(grow: number, from: number, to: number): Vec2[] {
  const hulls = [Kit.hull(UPPER, grow), Kit.hull(LOWER, grow)];
  const reach = (y: number, side: Side) => Math.max(...hulls.flatMap((hull) => hull.flatMap((a, i) => crossing(a, hull[(i + 1) % hull.length], y))).map((x) => x * side)) * side; // prettier-ignore
  const top = Math.max(...hulls[0].map(([, y]) => y));
  const end = Math.min(to, top);
  // Closer together near the top, where the outline turns
  const heights = Array.from({ length: 31 }, (_, i) => from + (end - from) * Math.sin((i / 30) * (Math.PI / 2)));
  const side = (s: Side) => heights.map((y): Vec2 => [reach(Math.min(y, top - 1e-6), s), y]);
  return [...side(1), ...side(-1).reverse()];
}

/** x where the edge from a to b crosses the height y. */
function crossing([ax, ay]: Vec2, [bx, by]: Vec2, y: number): number[] {
  if ((ay - y) * (by - y) > 0 || ay === by) return [];
  return [ax + ((bx - ax) * (y - ay)) / (by - ay)];
}

/** Two covers over the chains: die-cast below, plastic above, where the valves of the cam adjusters sit. */
export function timingcase(p: Part): void {
  const from = HALF + 0.005;
  shell(p, 'diecast', BOTTOM, JOINT, from, CASE_Z);
  shell(p, 'plastic', JOINT, 9, from, CASE_Z);
  p.add('rubber', Kit.at(Kit.ring(0.16, 0.25, 0.04, 'z', 36), 0, 0, CASE_Z - 0.02));
  p.add('diecast', Kit.at(Kit.ring(0.25, 0.31, 0.05, 'z', 40), 0, 0, CASE_Z + 0.012));
  // The wall bulges where the chain wheels turn behind it
  const bulge = Kit.poly(
    Kit.hull([
      [0, 0.5, 0.36],
      [0.1, 2.5, 0.46],
      [-0.1, 2.5, 0.46],
    ]).filter((_, i) => i % 3 === 0),
  );
  p.add('diecast', Kit.at(Kit.ext(bulge, 0.05, { bevel: 0.02, curve: 4, round: 2 }), 0, 0, CASE_Z + 0.01));
  for (const [x, y, r] of [[-0.84, 1.06, 0.2], [0.91, 0.346, 0.2]]) p.add('diecast', Kit.at(Kit.cyl(r, 0.05, 'z', 32, 0.018), x, y, CASE_Z + 0.01)); // prettier-ignore
  for (const [x, y, length, turn] of [
    [0, 0.95, 0.66, 0],
    [0, 1.45, 0.76, 0],
    [0, 1.95, 0.82, 0],
    [0, 2.45, 0.84, 0],
    [0, 1.7, 1.9, Math.PI / 2],
    [0.62, 1.05, 0.6, -0.9],
    [-0.56, 0.62, 0.6, -0.9],
    [0.62, 0.0, 0.5, 0.5],
    [-0.62, 0.0, 0.5, -0.5],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.box(length, 0.045, 0.05, 0.014), x, y, CASE_Z + 0.03, 0, 0, turn));
  }
  p.add('diecast', Kit.at(Kit.box(1.66, 0.1, 0.06, 0.012), 0, JOINT - 0.02, CASE_Z));
  for (const x of [-0.72, -0.25, 0.25, 0.72]) p.add('zinc', Kit.boltAt(0.03, 0.04, x, JOINT - 0.02, CASE_Z + 0.03, Math.PI / 2)); // prettier-ignore
  // Bolts in bosses around the edge
  const edge = Kit.along([...outline(0.02, BOTTOM, JOINT)], 0.46).filter(([x, y]) => y > BOTTOM + 0.08 && y < JOINT - 0.1 && Math.abs(x) > 0.5); // prettier-ignore
  const top = Kit.along([...outline(0.02, JOINT, 9)], 0.5).filter(([, y]) => y > JOINT + 0.12);
  for (const [finish, list] of [
    ['diecast', edge],
    ['plastic', top],
  ] as const) {
    // prettier-ignore
    for (const [x, y] of list) p.add(finish, Kit.at(Kit.cyl(0.055, CASE_Z - from - 0.01, 'z', 16), x, y, (CASE_Z + from) / 2)); // prettier-ignore
    p.add('zinc', Kit.boltsOn(list, CASE_Z - 0.006, 1, 0.028));
  }
  solenoids(p);
  p.anchors.push([0.7, 0.4, CASE_Z], [-0.7, 0.4, CASE_Z], [0, 3.3, CASE_Z]);
}

function shell(p: Part, finish: 'diecast' | 'plastic', y0: number, y1: number, from: number, to: number): void {
  const outer = outline(0, y0, y1);
  // The wall is open where the two covers meet, and at the oil pan
  const inner = outline(-0.045, y0, y1);
  const wall = Kit.poly([...outer, ...inner.toReversed()]);
  p.add(finish, Kit.at(Kit.ext(wall, to - from - 0.02, { bevel: 0 }), 0, 0, (from + to - 0.02) / 2));
  const front = Kit.poly(outer);
  if (y0 < 0) Kit.hole(front, 0, 0, 0.25);
  else for (const side of SIDES) Kit.hole(front, ...camCenter(side), 0.1);
  p.add(finish, Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 20 }), 0, 0, to - 0.022));
  if (y0 > 0) return;
  const flange = Kit.poly([...outline(0.05, y0, y1), ...outer.toReversed()]);
  p.add(finish, Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006 }), 0, 0, from + 0.03));
}

/** One valve in front of each camshaft pushes on the oil valve in the middle of its adjuster. */
function solenoids(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    p.add('plastic', Kit.at(Kit.ring(0.1, 0.3, 0.035, 'z', 40), x, y, CASE_Z + 0.012));
    p.add('zinc', Kit.at(Kit.lathe([[0, 0], [0.19, 0], [0.19, 0.03], [0.15, 0.04], [0.15, 0.17], [0.13, 0.19], [0, 0.19]], 34, 'z'), x, y, CASE_Z + 0.02)); // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.125, 0.03, 'z', 26), x, y, CASE_Z + 0.215));
    for (const [dx, dy] of Kit.circle(3, 0.225, 0.5)) {
      p.add('zinc', Kit.at(Kit.box(0.09, 0.07, 0.02, 0.005), x + dx * 0.88, y + dy * 0.88, CASE_Z + 0.035, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
      p.add('bolt', Kit.at(Kit.hex(0.03, 0.03, 'z'), x + dx, y + dy, CASE_Z + 0.055));
    }
    p.add('steel', Kit.at(Kit.cyl(0.03, 0.09, 'z', 12), x, y, CASE_Z - 0.015));
  }
}
