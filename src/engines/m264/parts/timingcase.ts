import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { camCenter, HALF, type Side, SIDES, boltAt, box } from '../shapes';
import { SKIRT_Y } from './block';

const BOTTOM = SKIRT_Y;
/** Joint of the lower cover with the one in front of the head. */
const JOINT = 2.86;
export const CASE_Z = 2.46;
/** Face of the upper cover. */
export const UPPER_Z = 2.53;
const BACK = HALF + 0.005;
/** Bowl of the oil filter on the cover: foot, direction of its axis, radius and height. It leans forward. */
const LEAN = (26 * Math.PI) / 180;
export const FILTER = { foot: [0.2, 2.04, 2.72] as Vec3, up: [0, Math.cos(LEAN), Math.sin(LEAN)] as Vec3, r: 0.31, high: 0.66 }; // prettier-ignore
/** Places a piece that is built upright on the axis of the filter. */
export const onFilter = (g: BufferGeometry, up = 0) => Kit.aim(g, FILTER.foot.map((v, i) => v + FILTER.up[i] * up) as unknown as Vec3, FILTER.up); // prettier-ignore

/** Around the camshafts and their chain. */
const UPPER: Vec3[] = [
  ...SIDES.map((side): Vec3 => [...camCenter(side), 0.62]),
  [0, 3.66, 0.62],
  [0, 0.6, 0.55],
  [0.8, 2.5, 0.32],
  [-0.8, 2.5, 0.32],
];
/** Around the seats of the oil cooler and of the chain tensioner, and down to the oil pan. */
const LOWER: Vec3[] = [[-0.95, 1.3, 0.3], [-1.0, 2.1, 0.3], [0.9, 1.3, 0.3], [0.75, -1.15, 0.3], [-0.75, -1.15, 0.3], [0.7, 2.2, 0.4]]; // prettier-ignore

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

/** Cover of die-cast aluminum over both chains. The bowl of the oil filter is cast on, and the cooler is bolted to it. */
export function timingcover(p: Part): void {
  const front = shell(p, BOTTOM, JOINT, CASE_Z);
  Kit.hole(front, 0, 0, 0.285);
  p.add('diecast', Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 9 }), 0, 0, CASE_Z - 0.022));
  for (const flange of strips(outline(0.05, BOTTOM, JOINT), outline(0, BOTTOM, JOINT))) p.add('diecast', Kit.at(Kit.ext(flange, 0.05, { bevel: 0.006 }), 0, 0, BACK + 0.03)); // prettier-ignore
  // Seat of the crankshaft's seal
  p.add('diecast', Kit.at(Kit.ring(0.285, 0.36, 0.06, 'z', 36), 0, 0, CASE_Z + 0.005));
  for (const [x, y, length, turn] of [[-0.52, 0.72, 0.9, -1.1], [-0.62, -0.05, 0.6, 0.2], [0.66, 0.5, 0.7, 0.9], [0.66, -0.26, 0.5, -0.3], [-0.6, 0.35, 0.5, -0.4], [-0.72, 2.2, 1.0, 1.35], [-0.46, 2.45, 0.9, 1.2], [0.78, 2.35, 0.9, -1.3], [0.45, -0.6, 0.5, -0.9], [-0.45, -0.6, 0.5, 0.9]]) p.add('diecast', Kit.at(box(length, 0.04, 0.05, 0.014), x, y, CASE_Z + 0.02, 0, 0, turn)); // prettier-ignore
  // Face with the two ways of oil and coolant into the cooler
  p.add('diecast', Kit.at(Kit.ext(Kit.rect(1.62, 0.96, 0.1), 0.1, { bevel: 0.012 }), COOLER.x, COOLER.y, CASE_Z + 0.03)); // prettier-ignore
  filterBowl(p);
  const edge = Kit.along([...outline(0.02, BOTTOM, JOINT)], 0.5).filter(([x, y]) => y > BOTTOM + 0.08 && y < JOINT - 0.1 && Math.abs(x) > 0.5); // prettier-ignore
  bosses(p, edge, CASE_Z);
  p.anchors.push([0.95, 0.9, CASE_Z], [-0.7, 0.4, CASE_Z]);
}

/** Middle of the oil cooler on the cover, right above the damper. */
export const COOLER = { x: 0.12, y: 1.42 };

/** Bowl for the filter element, cast onto the cover. It opens upward and forward. */
function filterBowl(p: Part): void {
  const { r, high } = FILTER;
  p.add('diecast', onFilter(Kit.lathe([[0, -0.06], [r - 0.12, -0.06], [r, 0.05], [r + 0.02, high - 0.1], [r + 0.05, high - 0.08], [r + 0.05, high], [r - 0.02, high], [r - 0.03, 0.08], [0, 0.04]], 28))); // prettier-ignore
  // Neck on the cover with its webs
  p.add('diecast', Kit.at(box(0.5, 0.56, 0.3, 0.03), 0.2, 2.1, CASE_Z + 0.06));
  for (const dx of [-0.24, 0, 0.24]) p.add('diecast', Kit.at(box(0.05, 0.56, 0.26, 0.012), 0.2 + dx, 2.3, CASE_Z + 0.16, 0.3)); // prettier-ignore
  for (const up of [0.2, 0.42]) p.add('diecast', onFilter(Kit.torus(r + 0.012, 0.014, 'y', 32, 6), up));
  // Thread for the oil pressure sensor
  p.add('diecast', Kit.at(Kit.cyl(0.085, 0.14, 'x', 10), PRESSURE_SEAT[0] - 0.06, PRESSURE_SEAT[1], PRESSURE_SEAT[2]));
}
export const PRESSURE_SEAT: Vec3 = [0.6, 2.16, 2.8];

/** Ring with a lip of Teflon that runs on the hub of the damper. It is renewed from the front, with the cover in place. */
export function frontseal(p: Part): void {
  p.add('black', Kit.at(Kit.lathe([[0.2, -0.03], [0.28, -0.03], [0.284, 0.02], [0.27, 0.035], [0.2, 0.03], [0.19, 0], [0.2, -0.03]], 31, 'z'), 0, 0, CASE_Z + 0.01)); // prettier-ignore
  p.add('coating', Kit.at(Kit.lathe([[0.158, 0.03], [0.2, 0.0], [0.205, 0.012], [0.166, 0.04], [0.158, 0.03]], 27, 'z'), 0, 0, CASE_Z)); // prettier-ignore
  p.add('steel', Kit.at(Kit.torus(0.192, 0.008, 'z', 18, 5), 0, 0, CASE_Z - 0.012));
  p.anchors.push([0.24, 0, CASE_Z + 0.04]);
}

/** Cover in front of the camshaft adjusters. It carries the two solenoids. */
export function frontcover(p: Part): void {
  const front = shell(p, JOINT, 9, UPPER_Z);
  for (const side of SIDES) Kit.hole(front, ...camCenter(side), 0.1);
  p.add('diecast', Kit.at(Kit.ext(front, 0.045, { bevel: 0.014, curve: 9 }), 0, 0, UPPER_Z - 0.022));
  const [left, right] = [-1, 1].map((s) => s * 0.98);
  p.add('diecast', Kit.at(box(right - left, 0.1, 0.12, 0.012), 0, JOINT + 0.01, CASE_Z + 0.02));
  for (const x of [-0.82, -0.3, 0.42, 0.82]) p.add('zinc', boltAt(0.03, 0.04, x, JOINT + 0.01, CASE_Z + 0.08, Math.PI / 2)); // prettier-ignore
  bosses(p, Kit.along([...outline(0.02, JOINT, 9)], 0.52).filter(([, y]) => y > JOINT + 0.14), UPPER_Z); // prettier-ignore
  for (const side of SIDES) p.add('diecast', Kit.at(Kit.ring(0.3, 0.39, 0.05, 'z', 36), ...camCenter(side), UPPER_Z + 0.016)); // prettier-ignore
  // Two webs that meet in a V between the camshafts, and more around the seats
  for (const x of [-0.11, 0.11]) p.add('diecast', Kit.at(box(0.045, 1.0, 0.06, 0.014), x, 3.52, UPPER_Z + 0.02, 0, 0, x * -1.1)); // prettier-ignore
  for (const side of SIDES) for (const [dx, dy, turn] of [[0.1, -0.52, 0.1], [0.34, -0.42, 0.7], [-0.24, -0.5, -0.5]]) p.add('diecast', Kit.at(box(0.035, 0.3, 0.05, 0.01), camCenter(side)[0] + side * dx, camCenter(side)[1] + dy, UPPER_Z + 0.012, 0, 0, side * turn)); // prettier-ignore
  for (const x of [-0.26, 0.26]) {
    p.add('diecast', Kit.at(Kit.cyl(0.06, 0.09, 'z', 10), x, 4.02, UPPER_Z));
    p.add('zinc', Kit.at(Kit.hex(0.04, 0.05, 'z'), x, 4.02, UPPER_Z + 0.06));
  }
  p.anchors.push([0, 3.3, UPPER_Z]);
}

/** Bolts in bosses around the edge. */
function bosses(p: Part, list: readonly Vec2[], to: number): void {
  for (const [x, y] of list) p.add('diecast', Kit.at(Kit.cyl(0.055, to - BACK - 0.01, 'z', 10), x, y, (to + BACK) / 2));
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
    p.add('black', Kit.at(Kit.lathe([[0, 0], [0.34, 0], [0.34, 0.03], [0.3, 0.05], [0.295, 0.14], [0.27, 0.165], [0, 0.17]], 30, 'z'), x, y, UPPER_Z + 0.02)); // prettier-ignore
    for (const [dx, dy] of Kit.circle(20, 0.305)) p.add('black', Kit.at(box(0.03, 0.02, 0.09, 0), x + dx, y + dy, UPPER_Z + 0.1, 0, 0, Math.atan2(dy, dx))); // prettier-ignore
    p.add('satin', Kit.at(Kit.cyl(0.1, 0.008, 'z', 14, 0), x, y, UPPER_Z + 0.19));
    // Socket for the plug points outward
    p.add('black', Kit.at(box(0.2, 0.14, 0.1, 0.014), x + side * 0.36, y + 0.06, UPPER_Z + 0.11));
    for (const [dx, dy] of Kit.circle(3, 0.37, side > 0 ? 2.1 : 1.05)) {
      p.add('black', Kit.at(Kit.cyl(0.062, 0.05, 'z', 10), x + dx, y + dy, UPPER_Z + 0.045));
      p.add('zinc', Kit.at(Kit.hex(0.042, 0.05, 'z'), x + dx, y + dy, UPPER_Z + 0.09));
    }
    p.add('steel', Kit.at(Kit.cyl(0.03, 0.06, 'z', 8), x, y, UPPER_Z - 0.01));
    p.anchors.push([x, y, UPPER_Z + 0.2]);
  }
}
