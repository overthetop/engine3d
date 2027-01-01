/* Solids of revolution, blades and pipes, written in millimeters as in dims.ts. */
import { BoxGeometry, type BufferGeometry, Euler, Matrix4 } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2, Vec3 } from '../../types';
import { dims, type Row } from './dims';

/** Millimeters in units of the model. */
export const mm = (length: number): number => length / dims.mmPerUnit;
/** z of a place along the engine. */
export const zAt = (place: number): number => mm(dims.middle - place);

/** A point around the engine: place, angle from +X toward +Y in degrees, and radius. */
export type Around = readonly [place: number, angle: number, radius: number];
export const point = ([place, angle, r]: Around): Vec3 => [
  mm(r) * Math.cos(angle * RAD),
  mm(r) * Math.sin(angle * RAD),
  zAt(place),
];

/** Revolve [place, radius] points around the engine axis: along the outside to the rear, and back along the inside. */
export const turned = (profile: readonly Vec2[], segments = 72): BufferGeometry =>
  Kit.lathe(profile.map(([place, r]): Vec2 => [mm(r), zAt(place)]).reverse(), segments, 'z');

/** Wall that follows an outer line. */
export const shell = (line: readonly Vec2[], wall: number, segments = 72): BufferGeometry =>
  turned([...line, ...line.map(([place, r]): Vec2 => [place, r - wall]).reverse(), line[0]], segments);

/** Plain ring with chamfered outer edges. */
export function ring(from: number, to: number, inner: number, outer: number, segments = 72): BufferGeometry {
  const c = Math.min(2, (to - from) / 4, (outer - inner) / 4);
  return turned(
    [
      [from, inner],
      [from, outer - c],
      [from + c, outer],
      [to - c, outer],
      [to, outer - c],
      [to, inner],
      [from, inner],
    ],
    segments,
  );
}

/** Rib or band that stands on a round wall. It has no inner face, since nobody can see it. */
export const rib = (from: number, to: number, inner: number, outer: number, segments = 72): BufferGeometry =>
  turned([[from, inner], [from, outer], [to, outer], [to, inner]], segments); // prettier-ignore

/** Plain box for small pieces that repeat often. Kit.box has rounded edges, and costs ten times more. */
export const block = (w: number, h: number, d: number): BufferGeometry =>
  new BoxGeometry(mm(w), mm(h), mm(d)).toNonIndexed();

/** Ring of bolt heads that stand on a flange at a place and face the front or the rear. */
export function bolts(
  count: number,
  [place, r]: Vec2,
  size: number,
  height: number,
  facing: 'front' | 'rear' = 'rear',
): BufferGeometry[] {
  const head = Kit.crease(turned([[place - height, 0], [place - height, size], [place, size]], 6), 0.2); // prettier-ignore
  if (facing === 'rear') Kit.at(head, 0, 0, 2 * zAt(place), 0, Math.PI);
  return around(Kit.at(head, 0, mm(r), 0), count);
}

/** Round boss that stands on the engine and points outward. */
export function boss([place, angle, r]: Around, radius: number, height: number, sides = 16): BufferGeometry {
  const c = Math.min(2, height / 4);
  const piece = Kit.lathe([[mm(radius), 0], [mm(radius), mm(height - c)], [mm(radius - c), mm(height)], [0, mm(height)]], sides); // prettier-ignore
  return outward(piece, [place, angle, r]);
}

/** Turn a piece that stands on y = 0, with z along the engine, so that it stands on the engine. */
export const outward = (piece: BufferGeometry, [place, angle, r]: Around): BufferGeometry =>
  Kit.at(Kit.at(piece, 0, mm(r), zAt(place)), 0, 0, 0, 0, 0, (angle - 90) * RAD);

/**
 * Turn a piece that was drawn at the bottom of the engine, with the axis of its gear on x = y = 0 and -y pointing
 * away from the engine, so that it sits on the axis of a gear of the accessory gearbox.
 */
export const onWheel = (piece: BufferGeometry, { x, y, angle }: { x: number; y: number; angle: number }) =>
  Kit.at(piece, mm(x), mm(y), 0, 0, 0, (angle + 90) * RAD);

/** The same for a point, in millimeters from the gear and along the engine. */
export function byWheel(
  { x, y, angle }: { x: number; y: number; angle: number },
  [a, b, place]: readonly [across: number, up: number, place: number],
): Vec3 {
  const [c, s] = [Math.cos((angle + 90) * RAD), Math.sin((angle + 90) * RAD)];
  return [mm(x + a * c - b * s), mm(y + a * s + b * c), zAt(place)];
}

/** Place for a label that lies on the engine and reads toward the rear. */
export function labelOn(place: Around): readonly number[] {
  const turn = new Matrix4().makeRotationZ(place[1] * RAD).multiply(new Matrix4().makeRotationY(Math.PI / 2));
  const { x, y, z } = new Euler().setFromRotationMatrix(turn);
  return [...point(place), x, y, z];
}

/** Pipe through points around the engine. Long steps around it follow the circle. */
export function pipe(points: readonly Around[], radius: number, sides = 8): BufferGeometry {
  const path = points.flatMap((to, i): Vec3[] => {
    const from = points[Math.max(0, i - 1)];
    const steps = Math.max(1, Math.round(Math.abs(to[1] - from[1]) / 20));
    return Array.from({ length: steps }, (_, k) => {
      const t = (k + 1) / steps;
      return point([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t]);
    });
  });
  return Kit.tube(path, mm(radius), path.length * 4, sides);
}

/** Row of bearing balls around the engine axis, with few faces since they are small and deep inside. */
export const balls = (count: number, [place, r]: Vec2, size: number): BufferGeometry[] => {
  const half = [-1, -0.5, 0, 0.5, 1].map((t): Vec2 => [Math.cos((t * Math.PI) / 2) * mm(size), Math.sin((t * Math.PI) / 2) * mm(size)]); // prettier-ignore
  return around(Kit.at(Kit.lathe(half, 9), 0, mm(r), zAt(place)), count);
};

/** Copies of a piece spread evenly around the engine axis. */
export const around = (piece: BufferGeometry, count: number, from = 0): BufferGeometry[] =>
  Array.from({ length: count }, (_, i) => Kit.at(piece.clone(), 0, 0, 0, 0, 0, (from + i / count) * Math.PI * 2));

/** The pieces above and below the engine axis. */
export function halves(pieces: readonly BufferGeometry[]): readonly [upper: BufferGeometry[], lower: BufferGeometry[]] {
  const cut = (piece: BufferGeometry, side: number) => {
    const from = { p: piece.getAttribute('position').array, n: piece.getAttribute('normal').array };
    const to: { p: number[]; n: number[] } = { p: [], n: [] };
    for (let i = 0; i < from.p.length; i += 9) {
      if ((from.p[i + 1] + from.p[i + 4] + from.p[i + 7]) * side <= 0) continue;
      to.p.push(...from.p.slice(i, i + 9));
      to.n.push(...from.n.slice(i, i + 9));
    }
    return Kit.geo(to.p, to.n);
  };
  return [pieces.map((piece) => cut(piece, 1)), pieces.map((piece) => cut(piece, -1))];
}

/** Cross-section of a blade at one radius. */
export interface Section {
  r: number;
  /** Extent along the engine. */
  from: number;
  to: number;
  /** Direction of the front and rear edge, in degrees from the engine axis. Positive runs toward +X at the top. */
  inlet: number;
  outlet: number;
  /** Thickest point, as a share of the length. */
  thickness: number;
}

/** A blade at the top of the engine, from its root section to its tip. "sides" is the points along each face. */
export function blade(sections: readonly Section[], sides = 5, closed = true): BufferGeometry {
  const loops = sections.map((section) => outline(section, sides));
  const pos: number[] = [];
  const quad = (a: Vec3, b: Vec3, c: Vec3, d: Vec3) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  const n = sides * 2;
  for (let k = 0; k < loops.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      quad(loops[k][i], loops[k][j], loops[k + 1][j], loops[k + 1][i]);
    }
  }
  const tip = loops[loops.length - 1];
  if (closed) for (let i = 0; i < sides; i++) quad(tip[i], tip[i + 1], tip[(n - i - 1) % n], tip[(n - i) % n]);
  return Kit.crease(Kit.geo(pos, pos), 0.75);
}

/** Outline of a section: along the +X face to the rear edge, and back along the other. */
function outline({ r, from, to, inlet, outlet, thickness }: Section, sides: number): Vec3[] {
  const STEPS = 40;
  const line: { s: number; x: number; turn: number }[] = [{ s: 0, x: 0, turn: inlet * RAD }];
  for (let i = 1; i <= STEPS; i++) {
    const turn = (inlet + ((outlet - inlet) * i) / STEPS) * RAD;
    const { s, x } = line[i - 1];
    line.push({ s: s + Math.cos(turn) / STEPS, x: x + Math.sin(turn) / STEPS, turn });
  }
  const length = (to - from) / line[STEPS].s; // of the curve, so that the section fills its extent
  const shift = line[STEPS].x / 2;
  const at = (t: number, face: 1 | -1): Vec3 => {
    const { s, x, turn } = line[Math.round(t * STEPS)];
    const half = face * thickness * wing(t);
    const across = mm((x - shift + half * Math.cos(turn)) * length);
    const place = from + (s - half * Math.sin(turn)) * length;
    const angle = across / mm(r); // wrapped around the axis, so that roots and tips sit on round walls
    return [Math.sin(angle) * mm(r), Math.cos(angle) * mm(r), zAt(place)];
  };
  const spread = (i: number) => (1 - Math.cos((Math.PI * i) / sides)) / 2;
  return [
    ...Array.from({ length: sides + 1 }, (_, i) => at(spread(i), 1)),
    ...Array.from({ length: sides - 1 }, (_, i) => at(spread(sides - 1 - i), -1)),
  ];
}

/** Half the thickness of a common wing section, for a thickness of 1. */
const wing = (t: number) =>
  5 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4);

/** How a ring of blades bends the air: front and rear edge angles at the root and at the tip. */
export interface Bend {
  root: readonly [inlet: number, outlet: number];
  tip: readonly [inlet: number, outlet: number];
  thickness?: number;
}

/**
 * A whole ring of blades, set into the walls. With a gap at the tip they are closed there, and long ones twist
 * more smoothly: those are the ones that turn.
 */
export function blades(row: Row, { root, tip, thickness = 0.1 }: Bend, tipGap = 0, sides = 3): BufferGeometry[] {
  const { count, from, to } = row;
  const outer = tipGap ? row.tip - tipGap : row.tip + 1.5;
  const section = (t: number): Section => ({
    r: row.hub - 2 + (outer - row.hub + 2) * t,
    from,
    to,
    inlet: root[0] + (tip[0] - root[0]) * t,
    outlet: root[1] + (tip[1] - root[1]) * t,
    thickness: thickness * (1.15 - 0.4 * t),
  });
  const sections = (tipGap && row.tip - row.hub > 75 ? [0, 0.5, 1] : [0, 1]).map(section);
  return around(blade(sections, sides, tipGap > 0), count, 0.5 / count);
}
