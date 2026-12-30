/* Outlines, gears and bearings that several parts of the drive unit share. */
import { type BufferGeometry, Group, Path, Vector2, Vector3 } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import type { Vec2, Vec3 } from '../../types';

/** Pressure angle of the gear teeth: how steeply they push on each other. */
const PRESSURE = 20 * RAD;
const BACKLASH = 0.0012;

/** A group that turns around an axis parallel to Z. */
export function spinner(p: Part, [x, y]: Vec2 = [0, 0]): Group {
  const group = new Group();
  group.position.set(x, y, 0);
  p.content.add(group);
  return group;
}

/** Tight outline around circles given as x, y and radius, counterclockwise. */
export function hull(circles: readonly Vec3[], grow = 0): Vec2[] {
  const points = circles
    .flatMap(([x, y, r]) => Kit.circle(64, r + grow).map(([dx, dy]): Vec2 => [x + dx, y + dy]))
    .toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: readonly Vec2[]) => {
    const chain: Vec2[] = [];
    for (const point of list) {
      while (chain.length > 1 && !turnsLeft(chain[chain.length - 2], chain[chain.length - 1], point)) chain.pop();
      chain.push(point);
    }
    return chain.slice(0, -1);
  };
  return [...half(points), ...half(points.toReversed())];
}

const turnsLeft = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 1e-9;

export const holeOf = (outline: readonly Vec2[]): Path =>
  new Path(outline.toReversed().map(([x, y]) => new Vector2(x, y)));

/** A wall that follows an outline, from z0 to z1. */
export function wall(outer: readonly Vec2[], inner: readonly Vec2[], z0: number, z1: number, bevel = 0.008) {
  const shape = Kit.poly(outer);
  shape.holes.push(holeOf(inner));
  return Kit.at(Kit.ext(shape, Math.abs(z1 - z0), { bevel }), 0, 0, (z0 + z1) / 2);
}

/** A flat bar bent along points. "face" gives the direction its thickness points to at each of them. */
export function bar(points: readonly Vec3[], width: number, thick: number, face: (i: number) => Vec3): BufferGeometry {
  const P = points.map((point) => new Vector3(...point));
  const last = P.length - 1;
  const frames = P.map((point, i) => {
    const along = P[Math.min(last, i + 1)]
      .clone()
      .sub(P[Math.max(0, i - 1)])
      .normalize();
    const n = new Vector3(...face(i));
    n.addScaledVector(along, -n.dot(along)).normalize();
    const w = along.clone().cross(n);
    const corner = (a: number, b: number) =>
      point
        .clone()
        .addScaledVector(w, (a * width) / 2)
        .addScaledVector(n, (b * thick) / 2);
    return { along, n, w, corners: [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)] };
  });
  const pos: number[] = [];
  const nrm: number[] = [];
  const quad = (corners: readonly Vector3[], normals: readonly Vector3[]) => {
    for (const k of [0, 1, 2, 0, 2, 3]) {
      pos.push(...corners[k].toArray());
      nrm.push(...normals[k].toArray());
    }
  };
  for (let i = 0; i < last; i++) {
    const [a, b] = [frames[i], frames[i + 1]];
    const sides = [a, b].map(({ n, w }) => [n, w.clone().negate(), n.clone().negate(), w]);
    for (let k = 0; k < 4; k++) {
      const next = (k + 1) % 4;
      const normals = [sides[0][k], sides[0][k], sides[1][k], sides[1][k]];
      quad([a.corners[k], a.corners[next], b.corners[next], b.corners[k]], normals);
    }
  }
  const back = frames[0].along.clone().negate();
  quad(frames[0].corners, [back, back, back, back]);
  const ahead = frames[last].along;
  quad(frames[last].corners, [ahead, ahead, ahead, ahead]);
  return Kit.faceOut(Kit.geo(pos, nrm));
}

interface GearSpec {
  teeth: number;
  /** Pitch radius. */
  r: number;
}

/** Radius and angle of the points along one tooth, from gap to gap, with true involute flanks. */
function toothProfile({ teeth, r }: GearSpec, addendum: number): Vec2[] {
  const module = (2 * r) / teeth;
  const base = r * Math.cos(PRESSURE);
  const involute = (radius: number) => {
    const a = Math.acos(Math.min(1, base / radius));
    return Math.tan(a) - a;
  };
  const half = (radius: number) => {
    const at = Math.max(radius, base);
    const fillet = radius < base ? 0.12 * module : 0;
    return Math.PI / (2 * teeth) + (fillet - BACKLASH) / r + involute(r) - involute(at);
  };
  const root = r - 1.25 * module;
  const tip = r + addendum * module;
  const flank = [root, Math.max(base, root + 0.1 * module), r, tip];
  return [
    ...flank.map((radius): Vec2 => [radius, -half(radius)]),
    ...flank.toReversed().map((radius): Vec2 => [radius, half(radius)]),
  ];
}

/** Rows of points joined to a skin. Every row closes on itself. */
function skin(rows: readonly (readonly Vec3[])[], crease = 0.5): BufferGeometry {
  const pos: number[] = [];
  for (let j = 0; j < rows.length - 1; j++) {
    const [low, high] = [rows[j], rows[j + 1]];
    for (let i = 0; i < low.length; i++) {
      const k = (i + 1) % low.length;
      for (const point of [low[i], low[k], high[k], low[i], high[k], high[i]]) pos.push(...point);
    }
  }
  return Kit.crease(Kit.geo(pos, new Float32Array(pos.length)), crease);
}

/** Toothed ring in the XY plane with slanted teeth. "inner" is the radius up to which its faces are closed. */
export function helicalGear(gear: GearSpec, width: number, helixDeg: number, inner: number): BufferGeometry {
  const profile = toothProfile(gear, 1);
  const chamfer = 0.012;
  const tip = Math.max(...profile.map(([r]) => r));
  const heights = [-width / 2, chamfer - width / 2, -width / 6, width / 6, width / 2 - chamfer, width / 2];
  const twist = Math.tan(helixDeg * RAD) / gear.r;
  const row = (z: number, limit: number, flat?: number) =>
    Array.from({ length: gear.teeth }, (_, tooth) =>
      profile.map(([r, angle]): Vec3 => {
        const a = (tooth / gear.teeth) * Math.PI * 2 + angle + z * twist;
        const radius = flat ?? Math.min(r, limit);
        return [Math.cos(a) * radius, Math.sin(a) * radius, z];
      }),
    ).flat();
  const rows = heights.map((z, i) => row(z, i === 0 || i === heights.length - 1 ? tip - chamfer : tip));
  return skin([row(-width / 2, tip, inner), ...rows, row(width / 2, tip, inner)]);
}

/** Bevel gear around +Z whose teeth all point at the origin. "z" is where its wide end sits. */
export function bevelGear(gear: GearSpec, z: number, bore: number, turn = 0): BufferGeometry {
  const profile = toothProfile(gear, 0.7);
  const row = (scale: number, flat?: number) =>
    Array.from({ length: gear.teeth }, (_, tooth) =>
      profile.map(([r, angle]): Vec3 => {
        const a = (tooth / gear.teeth) * Math.PI * 2 + angle + turn;
        const radius = flat ?? r * scale;
        return [Math.cos(a) * radius, Math.sin(a) * radius, z * scale];
      }),
    ).flat();
  return skin([row(0.58, bore), row(0.58), row(1), row(1, bore)]);
}

/** Bolts standing on the plane z, facing dir. */
export const boltsOn = (points: readonly Vec2[], z: number, dir: 1 | -1, r = 0.034): BufferGeometry[] =>
  points.flatMap(([x, y]) => Kit.bolt(r, r * 1.3).map((g) => Kit.at(g, x, y, z, (dir * Math.PI) / 2)));

/** Bolts standing on the height y, facing up. */
export const boltsUp = (points: readonly Vec2[], y: number, r = 0.034): BufferGeometry[] =>
  points.flatMap(([x, z]) => Kit.bolt(r, r * 1.3).map((g) => Kit.at(g, x, y, z)));

/** Ball bearing around Z: its races, its balls and the cage that spaces them. */
export function ballBearing(inner: number, outer: number, width: number, z: number) {
  const middle = (inner + outer) / 2;
  const ball = (outer - inner) * 0.29;
  const shoulder = ball * 0.5;
  const half = width / 2;
  const groove = [-1, -0.5, 0, 0.5, 1].map((t) => [t * ball * 0.8, Math.sqrt(1 - (t * 0.8) ** 2) * ball] as const);
  const count = Math.floor((Math.PI * 2 * middle) / (ball * 2.5));
  const sphere = Array.from({ length: 9 }, (_, i): Vec2 => {
    const a = (i / 8 - 0.5) * Math.PI;
    return [Math.cos(a) * ball, Math.sin(a) * ball];
  });
  const seat = (g: BufferGeometry) => Kit.at(g, 0, 0, z);
  return {
    innerRace: seat(
      Kit.lathe(
        [
          [inner, -half],
          [middle - shoulder, -half],
          ...groove.map(([y, r]): Vec2 => [middle - r, y]),
          [middle - shoulder, half],
          [inner, half],
          [inner, -half],
        ],
        40,
        'z',
      ),
    ),
    outerRace: seat(
      Kit.lathe(
        [
          [middle + shoulder, -half],
          [outer - 0.008, -half],
          [outer, 0.008 - half],
          [outer, half - 0.008],
          [outer - 0.008, half],
          [middle + shoulder, half],
          ...groove.toReversed().map(([y, r]): Vec2 => [middle + r, y]),
          [middle + shoulder, -half],
        ],
        48,
        'z',
      ),
    ),
    balls: Kit.circle(count, middle).map(([x, y]) => Kit.at(Kit.lathe(sphere, 12), x, y, z)),
    cage: [-1, 1].map((side) =>
      Kit.at(Kit.ring(middle - ball * 0.25, middle + ball * 0.25, 0.012, 'z', 40, 0), 0, 0, z + side * ball * 0.8),
    ),
  };
}

/** Taper roller bearing around Z. "side" is the end where its cone is widest. */
export function rollerBearing(inner: number, outer: number, width: number, z: number, side: 1 | -1) {
  const span = outer - inner;
  const count = Math.floor((Math.PI * (inner + outer)) / (span * 0.42));
  const flip = side === 1 ? 0 : Math.PI;
  const seat = (g: BufferGeometry) => Kit.at(g, 0, 0, z, flip);
  const half = width / 2;
  const cup: Vec2[] = [
    [outer - span * 0.3, -half],
    [outer, -half],
    [outer, half * 0.8],
    [outer - span * 0.12, half * 0.8],
    [outer - span * 0.3, -half],
  ];
  const cone: Vec2[] = [
    [inner, -half],
    [inner + span * 0.2, -half],
    [inner + span * 0.34, half * 0.86],
    [inner + span * 0.5, half * 0.86],
    [inner + span * 0.5, half],
    [inner, half],
    [inner, -half],
  ];
  return {
    cup: seat(Kit.lathe(cup, 48, 'z')),
    cone: seat(Kit.lathe(cone, 40, 'z')),
    rollers: Kit.circle(count, inner + span * 0.49).map(([x, y]) => {
      const roller = Kit.at(Kit.cyl(span * 0.17, width * 0.8, 'z', 10, 0), 0, 0, 0, 0, 0.13);
      return seat(roller.rotateZ(Math.atan2(y, x)).translate(x, y, 0));
    }),
  };
}
