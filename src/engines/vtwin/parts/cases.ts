/* The two halves of the crankcase, the bolts that hold them, and the plugs in them. */
import type { BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, PLANES } from '../dims';
import { arc, BREATHER, BREATHER_R, CASE_BOLTS, CASE_R, chest, CHEST_SCREWS, CYLINDERS, DECK, HEAD_BOLT, inBank, sideOf, SLOPE } from '../shapes'; // prettier-ignore

const { joint, rightWall, chamber, leftWall, driveFace } = PLANES;
/** Inside of the flywheel chamber. */
const CHAMBER_R = 1.095;
/** Half the width of the cylinder decks away from the V, and of the openings in them. */
const DECK_W = 0.66;
const MOUTH = 0.57;
const SWEEP = 0.42;
/** Bolts to the frame, seen from above: 5.083 inch behind the crankshaft and 5.480 in front of it. */
const MOUNTS: readonly Vec2[] = [
  [-1.291, 0.381],
  [-1.291, -0.508],
  [1.392, 0.381],
  [1.392, -0.4445],
];

/** Outline of both halves, seen along the crankshaft. */
const outline = (): Vec2[] => [
  inBank(DECK, DECK_W),
  ...arc(CASE_R, SWEEP, -Math.PI - SWEEP, 48),
  inBank(DECK, DECK_W, -1),
  [0, 1.513],
];

/** The wall around the flywheels, open at both cylinders. */
function rim(): Shape {
  const side = Math.sqrt(CHAMBER_R ** 2 - MOUTH ** 2);
  const start = inBank(side, MOUTH);
  const from = Math.atan2(start[1], start[0]);
  return Kit.poly([
    inBank(DECK, DECK_W),
    ...arc(CASE_R, SWEEP, -Math.PI - SWEEP, 48),
    inBank(DECK, DECK_W, -1),
    inBank(DECK, MOUTH, -1),
    ...arc(CHAMBER_R, -Math.PI - from, from, 48),
    inBank(DECK, MOUTH),
  ]);
}

/** What both halves share. "f" is +1 for the right one. */
function half(p: Part, f: 1 | -1, outer: number): void {
  const wall = f * chamber;
  const middle = (outer + wall) / 2;
  const around = Kit.at(Kit.ext(rim(), chamber, { bevel: 0.01, crease: 0.5 }), 0, 0, wall / 2);
  const end = Kit.poly(outline());
  Kit.hole(end, 0, 0, f > 0 ? 0.255 : 0.3);
  if (f > 0) {
    Kit.hole(end, 0, dims.camY, 0.135);
    Kit.hole(end, ...BREATHER, BREATHER_R + 0.004);
  }
  p.add('case', around, Kit.at(Kit.ext(end, Math.abs(outer - wall), { bevel: 0.014, crease: 0.5, curve: 20 }), 0, 0, middle)); // prettier-ignore
  // Seats of the cylinders, with the holes that the studs are screwed into
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const edge = [-s * 0.566, s * DECK_W];
    const opening = arc(MOUTH - 0.01, s > 0 ? Math.PI : 0, s > 0 ? 0 : Math.PI, 24).map(([x, z]): Vec2 => [x, -f * Math.abs(z)]); // prettier-ignore
    const deck = Kit.poly([[edge[0], 0], ...opening, [edge[1], 0], [edge[1], -f * DECK_W], [edge[0], -f * DECK_W]]);
    p.add('deck', Kit.plan(deck, DECK - 0.03, DECK, { bevel: 0.003 }).rotateZ((-s * Math.PI) / 8));
  }
  for (const [x, y] of CASE_BOLTS.slice(0, 7)) {
    const [from, to] = [f * 0.012, f * 0.66];
    p.add('case', Kit.at(Kit.ring(0.03, 0.082, Math.abs(to - from), 'z', 20, 0.01), x, y, (from + to) / 2));
  }
  p.add('case', Kit.at(Kit.ring(0.026, 0.055, 0.05, 'z', 18, 0.008), 0, CASE_BOLTS[7][1], f * 0.7));
}

/** Tabs that carry the engine in the frame, each split between the halves. */
function mounts(p: Part, f: 1 | -1): void {
  const rear = Kit.poly([[-1.5, 0.27], [-1.1, 0.27], [-1.0, 0.9], [-1.12, 0.96], [-1.47, 0.87]]); // prettier-ignore
  const front = Kit.poly([[1.12, -0.16], [1.53, -0.16], [1.53, 0.05], [1.1, 0.57], [1.0, 0.57], [1.12, 0.2]]); // prettier-ignore
  const depth = f > 0 ? 0.5 : 0.62;
  for (const tab of [rear, front]) p.add('case', Kit.at(Kit.ext(tab, depth, { bevel: 0.02 }), 0, 0, (f * depth) / 2 + f * 0.004)); // prettier-ignore
  for (const [x, z] of MOUNTS) {
    if (Math.sign(z) !== f) continue;
    const top = x < 0 ? 0.9 : 0.24;
    const bottom = x < 0 ? 0.265 : -0.165;
    for (const y of [top, bottom]) p.add('deck', Kit.at(Kit.ring(0.032, 0.07, 0.012, 'y', 20, 0), x, y, z));
    p.add('dark', Kit.at(Kit.cyl(0.032, 0.008, 'y', 16, 0), x, bottom - 0.003, z));
  }
}

/** Wall of the gear chest between two heights along z, with openings for the tappet guides if asked. */
function chestWall(z0: number, z1: number, open: boolean): BufferGeometry[] {
  const outer = Kit.along(chest(), 0.03);
  if (!open) return [Kit.wall(outer, chest(-0.055), z0, z1, 0.004)];
  const inner = outer.map(([x, y]): Vec2 => {
    // The nearest point of the inner outline is straight across the wall
    const near = Kit.along(chest(-0.055), 0.012);
    return near.reduce((best, q) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(best[0] - x, best[1] - y) ? q : best));
  });
  const inGuide = ([x, y]: Vec2) => {
    const a = (Math.sign(x) * dims.tappetDeg * Math.PI) / 180;
    const up = Math.sin(a) * x + Math.cos(a) * (y - dims.camY);
    const along = Math.abs(Math.cos(a) * x - Math.sin(a) * (y - dims.camY));
    return up > SLOPE - 0.03 && along < 0.14;
  };
  const runs: [Vec2[], Vec2[]][] = [[[], []]];
  // Start inside an opening, so that no run is split at the seam of the outline
  const first = outer.findIndex(inGuide);
  for (let i = 0; i < outer.length; i++) {
    const k = (first + i) % outer.length;
    const run = runs[runs.length - 1];
    if (!inGuide(outer[k])) {
      run[0].push(outer[k]);
      run[1].push(inner[k]);
    } else if (run[0].length) runs.push([[], []]);
  }
  return runs
    .filter(([out]) => out.length > 1)
    .map(([out, back]) => Kit.at(Kit.ext(Kit.poly([...out, ...back.toReversed()]), z1 - z0, { bevel: 0 }), 0, 0, (z0 + z1) / 2)); // prettier-ignore
}

/** Right half: the one with the gear chest, where camshaft, breather and oil pump sit. */
export function rightcase(p: Part): void {
  half(p, 1, rightWall);
  mounts(p, 1);
  p.add('case', ...chestWall(rightWall - 0.01, 0.755, false), ...chestWall(0.755, 1.345, true), ...chestWall(1.345, joint - 0.002, false)); // prettier-ignore
  p.add('deck', Kit.wall(chest(-0.006), chest(-0.05), joint - 0.003, joint, 0));
  for (const [x, y] of CHEST_SCREWS) p.add('case', Kit.at(Kit.cyl(0.05, 0.3, 'z', 14), x, y, joint - 0.155));
  // Ribs between the chamber and the chest, and the face of the front mount
  for (const q of [-0.5, -0.95, -1.35, -1.8]) {
    p.add('case', Kit.at(Kit.box(0.34, 0.04, 0.05, 0.01), Math.cos(q) * 0.94, Math.sin(q) * 0.94, rightWall + 0.02, 0, 0, q)); // prettier-ignore
  }
  p.add('steel', Kit.at(Kit.ring(0.252, 0.285, 0.15, 'z', 36), 0, 0, 0.632));
  p.anchors.push([0.9, 0.6, 1.3], [0.62, -0.98, 0.6], [1.2, 1.0, 0.3]);
}

/** Left half: the alternator and the primary drive are bolted to its outer face. */
export function leftcase(p: Part): void {
  half(p, -1, leftWall);
  mounts(p, -1);
  p.add('case', Kit.at(Kit.ring(0.78, 0.86, leftWall - driveFace, 'z', 64, 0.01), 0, 0, (leftWall + driveFace) / 2));
  p.add('steel', Kit.at(Kit.ring(0.297, 0.34, 0.25, 'z', 40), 0, 0, -0.685));
  for (let i = 0; i < 12; i++) {
    const q = (i * Math.PI) / 6 + 0.1;
    if (Math.abs(q - Math.PI / 2) > 0.3) p.add('case', Kit.at(Kit.box(0.42, 0.035, 0.05, 0.01), Math.cos(q) * 0.55, Math.sin(q) * 0.55, leftWall - 0.02, 0, 0, q)); // prettier-ignore
  }
  // Four screws of the alternator, and the eye of the timing hole
  for (const [x, y] of Kit.circle(4, 0.4, 0.785)) p.add('case', Kit.at(Kit.ring(0.02, 0.055, 0.08, 'z', 16), x, y, leftWall - 0.035)); // prettier-ignore
  p.add('case', Kit.at(Kit.ring(0.06, 0.1, 0.06, 'z', 24), 0, TIMING_HOLE, leftWall - 0.02));
  p.anchors.push([0.62, -0.98, -0.6], [-1.3, 0.6, -0.5], [1.2, 1.0, -0.3]);
}

const TIMING_HOLE = 0.965;

/** Through-bolts that clamp the halves together. */
export function casebolts(p: Part): void {
  for (const [i, [x, y]] of CASE_BOLTS.entries()) {
    const short = i === 7;
    const end = short ? 0.745 : 0.665;
    p.add('zinc', Kit.at(Kit.cyl(0.023, end * 2 + 0.06, 'z', 10, 0), x, y, 0));
    p.add('zinc', Kit.boltAt(0.045, 0.06, x, y, -end, -Math.PI / 2), Kit.boltAt(0.045, 0.06, x, y, end, Math.PI / 2));
  }
  p.anchors.push([0.62, -0.98, 0.7], [0, 1.5, 0.75], [-0.636, -0.98, 0.7]);
}

/** Magnetic drain plug at the bottom, and the plug of the timing hole. */
export function caseplugs(p: Part): void {
  const plug = (r: number) => [Kit.hex(r, 0.05), Kit.at(Kit.cyl(r * 0.8, 0.1, 'y', 18), 0, 0.06, 0)];
  p.add(
    'zinc',
    plug(0.085).map((g) => Kit.at(g, 0, -CASE_R - 0.022, -0.28)),
  );
  p.add('black', Kit.at(Kit.cyl(0.035, 0.03, 'y', 14), 0, -CASE_R + 0.1, -0.28)); // its magnet
  p.add('rubber', Kit.at(Kit.ring(0.066, 0.088, 0.014, 'y', 24), 0, -CASE_R - 0.004, -0.28));
  p.add('zinc', Kit.at(Kit.ring(0.03, 0.085, 0.03, 'z', 24), 0, TIMING_HOLE, leftWall - 0.065), Kit.at(Kit.cyl(0.056, 0.09, 'z', 20), 0, TIMING_HOLE, leftWall - 0.01)); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.03, 0.006, 'z', 6, 0), 0, TIMING_HOLE, leftWall - 0.07));
  // Oil pressure switch behind the tappet guides, for the lamp of the motorcycle
  const put = (g: BufferGeometry) => Kit.at(g, -0.715, 0.9, 0.95, 0, 0, 1.25);
  p.add(
    'brass',
    put(Kit.at(Kit.hex(0.095, 0.07), 0, 0.035, 0)),
    put(Kit.at(Kit.cyl(0.05, 0.16, 'y', 14), 0, -0.02, 0)),
  );
  p.add('plastic', put(Kit.lathe([[0, 0.07], [0.082, 0.07], [0.082, 0.15], [0.06, 0.18], [0, 0.18]], 20))); // prettier-ignore
  p.add('steel', put(Kit.at(Kit.cyl(0.016, 0.1, 'y', 8), 0, 0.22, 0)));
  p.anchors.push([0, -CASE_R - 0.03, -0.28], [0, TIMING_HOLE, leftWall - 0.08], [-0.85, 0.94, 0.95]);
}

/** Jets that spray oil at the underside of the pistons. */
export function oiljets(p: Part): void {
  for (const s of [1, -1]) {
    p.add('steel', Kit.at(Kit.box(0.19, 0.085, 0.025, 0.01), s * 0.115, 1.2, 0.545, 0, 0, s * -0.4));
    p.add('brass', Kit.tube([[s * 0.1, 1.2, 0.54], [s * 0.1, 1.2, 0.46], [s * 0.14, 1.25, 0.41]], 0.022, 8, 8)); // prettier-ignore
    for (const dx of [-0.065, 0.065]) p.add('bolt', Kit.at(Kit.cyl(0.021, 0.016, 'z', 10), s * 0.115 + dx, 1.2 - s * dx * 0.42, 0.525)); // prettier-ignore
    p.anchors.push([s * 0.1, 1.2, 0.5]);
  }
}

/** Studs in the case, and the sleeve nuts that hold head and cylinder on them. */
export const HEAD_CORNERS: readonly Vec2[] = [-1, 1].flatMap((x) => [-1, 1].map((z): Vec2 => [x * HEAD_BOLT, z * HEAD_BOLT])); // prettier-ignore
