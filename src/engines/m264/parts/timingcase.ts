import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { camCenter, HALF, type Side, SIDES } from '../shapes';
import { COOLANT_PUMP, GUIDE, TENSIONER } from './accessory';

const BOTTOM = -0.55;
/** Joint of the lower cover with the one in front of the head. */
const JOINT = 2.86;
export const CASE_Z = 2.46;
/** Face of the upper cover. */
export const UPPER_Z = 2.53;
const BACK = HALF + 0.005;
/** Tower of the oil filter on the front of the cover. */
export const FILTER = { x: 0.1, z: 2.8, r: 0.22, from: 1.68, to: 2.56 };

/** Around the camshafts and their chain. */
const UPPER: Vec3[] = [...SIDES.map((side): Vec3 => [...camCenter(side), 0.62]), [0, 3.66, 0.62], [0, 0.6, 0.55]];
/** Around the seats of the coolant pump, of the chain tensioner and of the pulleys, and down to the oil pan. */
const LOWER: Vec3[] = [[...COOLANT_PUMP, 0.37], [-1.0, 2.1, 0.3], [...GUIDE, 0.12], [...TENSIONER, 0.14], [0.75, -0.9, 0.3], [-0.75, -0.9, 0.3], [0.5, 2.2, 0.4]]; // prettier-ignore

/** Counterclockwise around both, between two heights. */
function outline(grow: number, from: number, to: number): Vec2[] {
  const hulls = [Kit.hull(UPPER, grow), Kit.hull(LOWER, grow)];
  const reach = (y: number, side: Side) => Math.max(...hulls.flatMap((hull) => hull.flatMap((a, i) => crossing(a, hull[(i + 1) % hull.length], y))).map((x) => x * side)) * side; // prettier-ignore
  const top = Math.max(...hulls[0].map(([, y]) => y));
  const end = Math.min(to, top);
  // Closer together near the top, where the outline turns
  const heights = Array.from({ length: 23 }, (_, i) => from + (end - from) * Math.sin((i / 22) * (Math.PI / 2)));
  const side = (s: Side) => heights.map((y): Vec2 => [reach(Math.min(y, top - 1e-6), s), y]);
  return [...side(1), ...side(-1).reverse()];
}

/** x where the edge from a to b crosses the height y. */
function crossing([ax, ay]: Vec2, [bx, by]: Vec2, y: number): number[] {
  if ((ay - y) * (by - y) > 0 || ay === by) return [];
  return [ax + ((bx - ax) * (y - ay)) / (by - ay)];
}

/** Cover of die-cast aluminum over both chains. The oil filter, the coolant pump and two pulleys are fixed to it. */
export function timingcover(p: Part): void {
  const front = shell(p, BOTTOM, JOINT, CASE_Z);
  Kit.hole(front, 0, 0, 0.25);
  Kit.hole(front, ...COOLANT_PUMP, 0.27);
  p.add('diecast', Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 9 }), 0, 0, CASE_Z - 0.022));
  for (const flange of strips(outline(0.05, BOTTOM, JOINT), outline(0, BOTTOM, JOINT))) p.add('diecast', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006 }), 0, 0, BACK + 0.03)); // prettier-ignore
  // Seal of the crankshaft, in a raised ring
  p.add('diecast', Kit.at(Kit.ring(0.25, 0.34, 0.05, 'z', 34), 0, 0, CASE_Z + 0.005));
  p.add('rubber', Kit.at(Kit.ring(0.16, 0.252, 0.05, 'z', 28), 0, 0, CASE_Z));
  // Pocket in which the wheel of the coolant pump turns
  p.add('diecast', Kit.at(Kit.ring(0.27, 0.3, 0.16, 'z', 28), ...COOLANT_PUMP, CASE_Z - 0.1), Kit.at(Kit.cyl(0.28, 0.02, 'z', 28), ...COOLANT_PUMP, CASE_Z - 0.175)); // prettier-ignore
  for (const [x, y, r] of [[...COOLANT_PUMP, 0.36], [...GUIDE, 0.13], [...TENSIONER, 0.16]] as const) p.add('diecast', Kit.at(r > 0.3 ? Kit.ring(0.27, r, 0.05, 'z', 32) : Kit.cyl(r, 0.05, 'z', 22), x, y, CASE_Z + 0.01)); // prettier-ignore
  for (const [x, y, length, turn] of [
    [0.05, 0.62, 1.0, 0],
    [0.05, 1.0, 1.2, 0],
    [0.3, 1.36, 1.1, 0],
    [0.66, 0.28, 0.66, 0.5],
    [-0.52, 0.72, 0.9, -1.1],
    [-0.62, -0.05, 0.6, 0.2],
    [0.72, 2.0, 1.1, -1.15],
    [-0.46, 2.3, 0.9, 1.3],
    [0.66, -0.26, 0.5, -0.3],
    [-0.6, 0.35, 0.5, -0.4],
  ]) {
    // prettier-ignore
    p.add('diecast', Kit.at(Kit.box(length, 0.04, 0.05, 0.014), x, y, CASE_Z + 0.02, 0, 0, turn));
  }
  filterTower(p);
  const edge = Kit.along([...outline(0.02, BOTTOM, JOINT)], 0.5).filter(([x, y]) => y > BOTTOM + 0.08 && y < JOINT - 0.1 && Math.abs(x) > 0.5); // prettier-ignore
  bosses(p, edge, CASE_Z);
  p.anchors.push([0.95, 0.9, CASE_Z], [-0.7, 0.4, CASE_Z]);
}

/** Housing for the filter element, cast onto the cover. It opens upward. */
function filterTower(p: Part): void {
  const { x, z, r, from, to } = FILTER;
  p.add('diecast', Kit.at(Kit.lathe([[0, from], [r - 0.06, from], [r + 0.01, from + 0.06], [r + 0.02, to - 0.04], [r + 0.04, to - 0.02], [r + 0.04, to], [r - 0.02, to], [r - 0.02, from + 0.08], [0, from + 0.06]], 32), x, 0, z)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.box(0.34, to - from - 0.16, z - CASE_Z - 0.12, 0.02), x, (from + to) / 2, (z + CASE_Z) / 2 - 0.05)); // prettier-ignore
  for (const y of [1.95, 2.25]) p.add('diecast', Kit.at(Kit.torus(r + 0.018, 0.014, 'y', 28, 6), x, y, z));
  // Thread for the oil pressure sensor
  p.add('diecast', Kit.at(Kit.cyl(0.075, 0.1, 'x', 16), x + r + 0.05, 1.86, z));
}

/** Cover in front of the camshaft adjusters. It carries the two solenoids. */
export function frontcover(p: Part): void {
  const front = shell(p, JOINT, 9, UPPER_Z);
  for (const side of SIDES) Kit.hole(front, ...camCenter(side), 0.1);
  p.add('diecast', Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 9 }), 0, 0, UPPER_Z - 0.022));
  const [left, right] = [-1, 1].map((s) => s * 0.98);
  p.add('diecast', Kit.at(Kit.box(right - left, 0.1, 0.12, 0.012), 0, JOINT + 0.01, CASE_Z + 0.02));
  for (const x of [-0.82, -0.3, 0.42, 0.82]) p.add('zinc', Kit.boltAt(0.03, 0.04, x, JOINT + 0.01, CASE_Z + 0.08, Math.PI / 2)); // prettier-ignore
  bosses(p, Kit.along([...outline(0.02, JOINT, 9)], 0.52).filter(([, y]) => y > JOINT + 0.14), UPPER_Z); // prettier-ignore
  for (const side of SIDES) p.add('diecast', Kit.at(Kit.ring(0.1, 0.3, 0.035, 'z', 32), ...camCenter(side), UPPER_Z + 0.012)); // prettier-ignore
  for (const x of [-0.24, 0.24]) p.add('diecast', Kit.at(Kit.box(0.035, 0.66, 0.04, 0.01), x, 3.28, UPPER_Z + 0.01, 0, 0, x * 0.8)); // prettier-ignore
  p.anchors.push([0, 3.3, UPPER_Z]);
}

/** Bolts in bosses around the edge. */
function bosses(p: Part, list: readonly Vec2[], to: number): void {
  for (const [x, y] of list) p.add('diecast', Kit.at(Kit.cyl(0.055, to - BACK - 0.01, 'z', 14), x, y, (to + BACK) / 2));
  p.add('zinc', Kit.boltsOn(list, to - 0.006, 1, 0.028));
}

/** The wall around the chain, open where the covers meet and at the oil pan. Returns the shape of the front. */
function shell(p: Part, y0: number, y1: number, to: number) {
  const outer = outline(0, y0, y1);
  const within = outline(-0.045, y0, y1);
  const walls = y1 > JOINT ? [Kit.poly([...outer, ...within.toReversed()])] : strips(outer, within);
  for (const wall of walls) p.add('diecast', Kit.at(Kit.ext(wall, to - BACK - 0.02, { bevel: 0 }), 0, 0, (BACK + to - 0.02) / 2)); // prettier-ignore
  return Kit.poly(outer);
}

/** Between two outlines, one strip for each side, so that the chain can pass at the top. */
function strips(outer: readonly Vec2[], within: readonly Vec2[]) {
  const half = outer.length / 2;
  return [[0, half], [half, half * 2]].map(([a, b]) => Kit.poly([...outer.slice(a, b), ...within.slice(a, b).toReversed()])); // prettier-ignore
}

/** One magnet in front of each camshaft pushes on the oil valve in the middle of its adjuster. */
export function camsolenoids(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    p.add('zinc', Kit.at(Kit.lathe([[0, 0], [0.19, 0], [0.19, 0.03], [0.15, 0.04], [0.15, 0.17], [0.13, 0.19], [0, 0.19]], 26, 'z'), x, y, UPPER_Z + 0.02)); // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.125, 0.03, 'z', 20), x, y, UPPER_Z + 0.215));
    for (const [dx, dy] of Kit.circle(3, 0.225, 0.5)) {
      p.add('zinc', Kit.at(Kit.box(0.09, 0.07, 0.02, 0.005), x + dx * 0.88, y + dy * 0.88, UPPER_Z + 0.035, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
      p.add('bolt', Kit.at(Kit.hex(0.03, 0.03, 'z'), x + dx, y + dy, UPPER_Z + 0.055));
    }
    p.add('steel', Kit.at(Kit.cyl(0.03, 0.06, 'z', 12), x, y, UPPER_Z - 0.01));
    p.anchors.push([x, y, UPPER_Z + 0.2]);
  }
}
