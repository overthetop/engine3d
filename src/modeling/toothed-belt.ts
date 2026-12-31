/* Toothed belts around any number of wheels and rollers: their way, the band, and the teeth that travel along it. */
import { type BufferGeometry, Matrix4, type Shape } from 'three';
import type { Vec2 } from '../types';
import * as Kit from './kit';
import type { Part, PartInstances } from './part';

/** A wheel inside the loop has teeth. A smooth roller outside of it presses on the back, and has a radius. */
export type BeltWheel = { x: number; y: number } & ({ teeth: number } | { roller: number });

export interface BeltLoop {
  teeth: number;
  pitch: number;
  /** Radius on which the belt runs, and the turn that puts a gap of the wheel under one of the teeth. */
  wheels: readonly { x: number; y: number; r: number; turn: number }[];
  /** Place at a distance along the loop, and the direction the belt runs there. */
  at: (distance: number, out: BeltPlace) => void;
}

export interface BeltPlace {
  x: number;
  y: number;
  angle: number;
}

/** Of the band, without its teeth. */
export const BELT = 0.02;
const DEPTH = 0.028;
const TAU = Math.PI * 2;

interface Stretch {
  start: number;
  length: number;
  at: BeltLoop['at'];
}

/** A belt around wheels listed counterclockwise. Its pitch gives way a little, so that whole teeth close the loop. */
export function beltLoop(wheels: readonly BeltWheel[], nominal: number): BeltLoop {
  let loop = layOut(wheels, nominal);
  for (let i = 0; i < 8; i++) loop = layOut(wheels, loop.pitch, loop.teeth);
  return loop;
}

function layOut(wheels: readonly BeltWheel[], nominal: number, count?: number): BeltLoop {
  // A roller outside turns the belt the other way, so its radius counts as negative
  const list = wheels.map((wheel) => ({ ...wheel, r: 'teeth' in wheel ? (nominal * wheel.teeth) / TAU : -wheel.roller - BELT })); // prettier-ignore
  const n = list.length;
  /** Direction of the straight run from wheel i to the next one. */
  const runs = list.map((a, i) => {
    const b = list[(i + 1) % n];
    return Math.atan2(b.y - a.y, b.x - a.x) + Math.asin((a.r - b.r) / Math.hypot(b.x - a.x, b.y - a.y));
  });
  const stretches: Stretch[] = [];
  const meets: { angle: number; start: number }[] = [];
  let total = 0;
  const push = (length: number, at: Stretch['at']) => {
    stretches.push({ start: total, length, at });
    total += length;
  };
  /** Where the belt touches a wheel while it runs in a direction. */
  const touch = ({ x, y, r }: (typeof list)[number], angle: number, out: BeltPlace) => {
    out.x = x + Math.sin(angle) * r;
    out.y = y - Math.cos(angle) * r;
    out.angle = angle;
    return out;
  };
  list.forEach((wheel, i) => {
    const from = runs[(i + n - 1) % n];
    const way = Math.sign(wheel.r);
    const wrapped = ((((runs[i] - from) * way) % TAU) + TAU) % TAU;
    meets.push({ angle: from, start: total });
    push(wrapped * Math.abs(wheel.r), (distance, out) => touch(wheel, from + distance / wheel.r, out));
    const [a, b] = [wheel, list[(i + 1) % n]].map((each) => touch(each, runs[i], { x: 0, y: 0, angle: 0 }));
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    push(length, (distance, out) => {
      out.x = a.x + ((b.x - a.x) * distance) / length;
      out.y = a.y + ((b.y - a.y) * distance) / length;
      out.angle = a.angle;
    });
  });
  const teeth = count ?? Math.round(total / nominal);
  const pitch = total / teeth;
  return {
    teeth,
    pitch,
    wheels: list.map(({ x, y, r }, i) => {
      const { angle, start } = meets[i];
      return { x, y, r, turn: angle - Math.PI / 2 + (Math.ceil(start / pitch) * pitch - start) / r };
    }),
    at: (distance, out) => {
      const d = ((distance % total) + total) % total;
      let i = stretches.length - 1;
      while (stretches[i].start > d) i--;
      stretches[i].at(d - stretches[i].start, out);
    },
  };
}

const place: BeltPlace = { x: 0, y: 0, angle: 0 };

/** Outline at a height above the line on which the teeth stand. */
function outline(loop: BeltLoop, height: number, steps: number): Vec2[] {
  const total = loop.teeth * loop.pitch;
  return Array.from({ length: steps }, (_, i): Vec2 => {
    loop.at((i / steps) * total, place);
    const { x, y, angle } = place;
    return [x + Math.sin(angle) * height, y - Math.cos(angle) * height];
  });
}

/** The smooth band, which stands still because nobody can see it move. Its teeth do. */
export function beltBand(p: Part, loop: BeltLoop, z: number, width: number): PartInstances {
  const steps = loop.teeth * 2;
  p.add('rubber', Kit.wall(outline(loop, BELT, steps), outline(loop, 0, steps), z - width / 2, z + width / 2, 0));
  const w = loop.pitch * 0.27;
  const tooth = Kit.poly([[-w, -0.004], [w, -0.004], [w * 0.7, DEPTH], [-w * 0.7, DEPTH]]); // prettier-ignore
  return p.instanced('rubber', [Kit.ext(tooth, width - 0.004, { bevel: 0 })], loop.teeth);
}

const m = new Matrix4();

/** Lay the teeth along the loop in the plane z. "travel" counts how many teeth the belt has moved on, clockwise. */
export function poseBelt(teeth: PartInstances, loop: BeltLoop, z: number, travel: number): void {
  for (let i = 0; i < loop.teeth; i++) {
    loop.at((i - travel) * loop.pitch, place);
    teeth.setMatrixAt(i, m.makeRotationZ(place.angle).setPosition(place.x, place.y, z));
  }
  teeth.instanceMatrix.needsUpdate = true;
}

/** Wheel whose gaps hold the teeth of the belt, around its own middle. */
export function beltWheel({ wheels, pitch }: BeltLoop, index: number): Shape {
  const { r, turn } = wheels[index];
  const count = Math.round((TAU * r) / pitch);
  const gap = (pitch * 0.33) / r;
  const point = (a: number, radius: number): Vec2 => [Math.cos(a) * radius, Math.sin(a) * radius];
  return Kit.poly(
    Array.from({ length: count }, (_, i) => {
      const a = turn + (i / count) * TAU;
      return [point(a - gap, r - 0.002), point(a - gap * 0.75, r - DEPTH - 0.004), point(a + gap * 0.75, r - DEPTH - 0.004), point(a + gap, r - 0.002)]; // prettier-ignore
    }).flat(),
  );
}

/** A wheel of the belt with a given width, bored out to a radius. */
export const toothedWheel = (loop: BeltLoop, index: number, width: number, bore: number): BufferGeometry =>
  Kit.ext(Kit.hole(beltWheel(loop, index), 0, 0, bore), width, { bevel: 0, curve: 12 });
