/* Roller chains around any number of wheels: where their joints are, and the pieces they are made of. */
import { type BufferGeometry, Matrix4, Shape } from 'three';
import type { Vec2 } from '../types';
import * as Kit from './kit';
import type { Part, PartInstances } from './part';

/** Links of a chain in turn: rollers between inner plates, then pins with outer plates. */
export interface ChainLinks {
  inner: PartInstances;
  outer: PartInstances;
}

interface Wheel {
  x: number;
  y: number;
  teeth: number;
  /** The chain runs around it the other way, with its back toward the inside of the loop. */
  outside?: boolean;
}

/** A straight run or an arc of the chain, with the length before it. */
interface Stretch {
  start: number;
  length: number;
  at: (distance: number, out: { x: number; y: number }) => void;
}

export interface ChainLoop {
  links: number;
  pitch: number;
  /** Radius on which the joints lie, and the turn that puts a gap of the wheel under one of them. */
  wheels: readonly { x: number; y: number; r: number; teeth: number; turn: number }[];
  /** Place of a joint, counted in links along the loop. */
  joint: (index: number, out: { x: number; y: number }) => void;
}

/**
 * A chain around wheels listed counterclockwise. It moves clockwise, as the crankshaft does. The pitch gives way by
 * a fraction of a percent, so that a whole and even number of links closes the loop.
 */
export function chainLoop(wheels: readonly Wheel[], nominal: number): ChainLoop {
  // The wheels take on the pitch that closes the loop, which changes the loop a little in turn
  let loop = layOut(wheels, nominal);
  for (let i = 0; i < 8; i++) loop = layOut(wheels, loop.pitch, loop.links);
  return loop;
}

function layOut(wheels: readonly Wheel[], nominal: number, count?: number): ChainLoop {
  const radius = (teeth: number) => (nominal * teeth) / (Math.PI * 2);
  // A wheel outside the loop counts with a negative radius: the chain then touches it on the other side
  const list = wheels
    .toReversed()
    .map(({ outside = false, ...wheel }) => ({ ...wheel, r: radius(wheel.teeth) * (outside ? -1 : 1) }));
  const next = (i: number) => list[(i + 1) % list.length];
  /** Direction from the centers to where the chain leaves wheel i and meets the next one. */
  const leaves = list.map((a, i) => {
    const b = next(i);
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    return Math.atan2(dy, dx) + Math.PI / 2 + Math.asin((b.r - a.r) / Math.hypot(dx, dy));
  });
  const stretches: Stretch[] = [];
  const meets: { angle: number; start: number }[] = [];
  let total = 0;
  const push = (length: number, at: Stretch['at']) => {
    stretches.push({ start: total, length, at });
    total += length;
  };
  list.forEach((wheel, i) => {
    const { x, y, r } = wheel;
    const angle = leaves[(i + list.length - 1) % list.length];
    const wrapped = (Math.sign(r) * (angle - leaves[i]) + Math.PI * 4) % (Math.PI * 2);
    meets.push({ angle, start: total });
    push(wrapped * Math.abs(r), (distance, out) => {
      out.x = x + Math.cos(angle - distance / r) * r;
      out.y = y + Math.sin(angle - distance / r) * r;
    });
    const b = next(i);
    const [c, s] = [Math.cos(leaves[i]), Math.sin(leaves[i])];
    const from: Vec2 = [x + c * r, y + s * r];
    const to: Vec2 = [b.x + c * b.r, b.y + s * b.r];
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    push(length, (distance, out) => {
      out.x = from[0] + ((to[0] - from[0]) * distance) / length;
      out.y = from[1] + ((to[1] - from[1]) * distance) / length;
    });
  });
  const links = count ?? Math.round(total / nominal / 2) * 2;
  const pitch = total / links;
  return {
    links,
    pitch,
    wheels: list
      .map(({ x, y, r, teeth }, i) => {
        const { angle, start } = meets[i];
        // The first joint that lies on this wheel at phase 0
        const joint = Math.ceil(start / pitch) * pitch - start;
        return { x, y, r: Math.abs(r), teeth, turn: angle - joint / r + (r < 0 ? Math.PI : 0) };
      })
      .toReversed(),
    joint: (index, out) => {
      const distance = (((index * pitch) % total) + total) % total;
      let i = stretches.length - 1;
      while (stretches[i].start > distance) i--;
      stretches[i].at(distance - stretches[i].start, out);
    },
  };
}

/** Links of a chain with one row of rollers at each z in "rows". "curve" is lower for a small chain that nobody sees up close. */
export function chainLinks(
  p: Part,
  { links: count, pitch }: ChainLoop,
  rows: readonly number[],
  curve = 2,
): ChainLinks {
  const plate = linkPlate(pitch);
  const width = rows[rows.length - 1] - rows[0];
  const plates = (gap: number) => rows.flatMap((dz) => [-gap, gap].map((g) => Kit.at(Kit.ext(plate, 0.008, { bevel: 0, curve }), 0, 0, dz + g))); // prettier-ignore
  const both = (make: () => BufferGeometry) => [0, pitch].map((x) => Kit.at(make(), x, 0, 0));
  return {
    inner: p.instanced({ forged: plates(0.0165), steel: rows.flatMap((dz) => both(() => Kit.at(Kit.cyl(pitch * 0.3, 0.025, 'z', 3 + curve * 2, 0), 0, 0, dz))) }, count / 2), // prettier-ignore
    outer: p.instanced({ satin: plates(0.0255), steel: both(() => Kit.cyl(0.012, width + 0.068, 'z', 5, 0)) }, count / 2), // prettier-ignore
  };
}

/** Wheel whose gaps hold the rollers of the chain. */
export function sprocket({ wheels, pitch }: ChainLoop, index: number, inner: number, light: boolean): BufferGeometry {
  const { r, teeth, turn } = wheels[index];
  const step = (Math.PI * 2) / teeth;
  const seat = pitch * 0.3 + 0.001;
  const outline = Array.from({ length: teeth }, (_, i): Vec2[] => {
    const a = turn + i * step;
    const gap = [-1.1, -0.4, 0.4, 1.1].map((b): Vec2 => [Math.cos(a) * r + Math.cos(a + Math.PI + b) * seat, Math.sin(a) * r + Math.sin(a + Math.PI + b) * seat]); // prettier-ignore
    const tip = [0.42, 0.58].map((share): Vec2 => [Math.cos(a + step * share) * (r + 0.02), Math.sin(a + step * share) * (r + 0.02)]); // prettier-ignore
    return [...gap, ...tip];
  }).flat();
  const s = Kit.poly(outline);
  Kit.hole(s, 0, 0, inner);
  if (light) for (const [x, y] of Kit.circle(6, 0.23, 0.5)) Kit.hole(s, x, y, 0.05);
  return Kit.ext(s, 0.022, { bevel: 0, curve: 5 });
}

function linkPlate(pitch: number): Shape {
  const s = new Shape();
  const h = pitch * 0.36;
  s.absarc(0, 0, h, Math.PI / 2, Math.PI * 1.5, false);
  s.quadraticCurveTo(pitch / 2, -h * 0.55, pitch, -h);
  s.absarc(pitch, 0, h, -Math.PI / 2, Math.PI / 2, false);
  s.quadraticCurveTo(pitch / 2, h * 0.55, 0, h);
  return s;
}

const m = new Matrix4();
const from = { x: 0, y: 0 };
const to = { x: 0, y: 0 };

/** Lay the links along the loop in the plane z. "travel" counts how many links the chain has moved on. */
export function poseChain({ inner, outer }: ChainLinks, loop: ChainLoop, z: number, travel: number): void {
  loop.joint(travel, from);
  for (let i = 0; i < loop.links; i++) {
    loop.joint(travel + i + 1, to);
    m.makeRotationZ(Math.atan2(to.y - from.y, to.x - from.x)).setPosition(from.x, from.y, z);
    (i % 2 ? outer : inner).setMatrixAt(i >> 1, m);
    from.x = to.x;
    from.y = to.y;
  }
  inner.instanceMatrix.needsUpdate = outer.instanceMatrix.needsUpdate = true;
}
