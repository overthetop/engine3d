import type { BufferGeometry } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { type JetMoving, turning } from '../moving';
import { around, blade, block, bolts, mm, point, type Section, turned, zAt } from '../shapes';

/** Radius, front, rear, front angle, rear angle, thickness: broad and curved at the root, thin and flat at the tip. */
const SECTIONS = (
  [
    [178, 8, 212, 37, -15, 0.105],
    [250, 3, 217, 41, -5, 0.095],
    [330, 0, 222, 46, 10, 0.08],
    [410, 0, 222, 50, 24, 0.066],
    [500, 4, 214, 54, 38, 0.052],
    [590, 16, 202, 58, 49, 0.042],
    [670, 32, 192, 62, 57, 0.034],
    [730, 46, 188, 64, 61, 0.03],
    [dims.fan.tip, 58, 186, 65, 63, 0.028],
  ] as const
).map(([r, from, to, inlet, outlet, thickness]): Section => ({ r, from, to, inlet, outlet, thickness }));

const { count } = dims.fan;
/** Slots of the disk, and with them the roots, run at this angle to the engine axis. */
const SKEW = 12 * RAD;
/** Front and rear of the roots and of the slots, and the middle of a root. */
const ROOT = { from: 12, to: 212, r: 160 };

/** A piece that lies along a slot of the disk, at the top of the engine. */
const inSlot = (piece: BufferGeometry, r: number, across = 0) =>
  Kit.at(Kit.at(piece, mm(across), 0, 0, 0, -SKEW), 0, mm(r), zAt((ROOT.from + ROOT.to) / 2));
const ring24 = (piece: BufferGeometry, from = 0) => around(piece, count, from);

/** Half of a dovetail: across and up, from the neck down to the foot. */
const DOVETAIL: readonly Vec2[] = [
  [7, 24],
  [7, 12],
  [15, -6],
  [15, -14],
  [12, -17],
];
const dovetail = () =>
  Kit.poly([...DOVETAIL, ...DOVETAIL.map(([x, y]): Vec2 => [-x, y]).reverse()].map(([x, y]): Vec2 => [mm(x), mm(y)]));

/** 24 blades of solid titanium with dovetail roots. */
export function fanblades(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('titanium', ring24(blade(SECTIONS, 11)), group);
  const root = Kit.ext(dovetail(), mm(ROOT.to - ROOT.from), { bevel: 0, curve: 1 });
  p.mesh('titanium', ring24(inSlot(root, ROOT.r)), group);
  // Bright coat on both pressure faces of the root
  const coat = [-1, 1].map((side) => inSlot(Kit.at(block(1.2, 15, 190), mm(side * 11.4), mm(3), 0, 0, 0, side * 0.42), ROOT.r)); // prettier-ignore
  p.mesh('copper', coat.flatMap((piece) => ring24(piece)), group); // prettier-ignore
  p.anchors.push(point([120, 62, 600]));
}

/** Sideways way of a blade at its foot, in millimeters from its middle: the platforms follow it. */
function camber(place: number): number {
  const [{ from, to, inlet, outlet }] = SECTIONS;
  const STEPS = 20;
  const way = (share: number) =>
    Array.from({ length: STEPS }, (_, i) => Math.tan((inlet + (outlet - inlet) * ((i + 0.5) / STEPS) * share) * RAD))
      .reduce((sum, slope) => sum + (slope * share * (to - from)) / STEPS, 0); // prettier-ignore
  return way((place - from) / (to - from)) - way(1) / 2;
}

/** Platforms between the blades: together they are the smooth inner wall of the air. */
export function platforms(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  const wall: readonly Vec2[] = [[-14, 174], [12, 181], [40, 189], [75, 198], [110, 208], [145, 220], [180, 232], [212, 243], [244, 254]]; // prettier-ignore
  const at = ([place, r]: Vec2, degrees: number) => {
    const turn = degrees * RAD + camber(Math.min(Math.max(place, 0), 220)) / r;
    return [Math.sin(turn) * mm(r), Math.cos(turn) * mm(r), zAt(place)] as const;
  };
  /** A strip from one angle to another, "drop" millimeters under the wall and "thick" high. */
  const strip = (angles: readonly number[], drop: number, thick: number): BufferGeometry => {
    const pos: number[] = [];
    const quad = (...c: (readonly [number, number, number])[]) =>
      pos.push(...c[0], ...c[1], ...c[2], ...c[0], ...c[2], ...c[3]);
    const line = (under: number) => wall.map(([s, r]): Vec2 => [s, r - drop - under]);
    const [top, bottom] = [line(0), line(thick)];
    const [low, high] = [angles[0], angles[angles.length - 1]];
    for (let i = 0; i < wall.length - 1; i++) {
      const [a, b, c, d] = [top[i], top[i + 1], bottom[i], bottom[i + 1]];
      for (let k = 0; k < angles.length - 1; k++) quad(at(a, angles[k]), at(a, angles[k + 1]), at(b, angles[k + 1]), at(b, angles[k])); // prettier-ignore
      quad(at(d, low), at(d, high), at(c, high), at(c, low));
      quad(at(a, high), at(c, high), at(d, high), at(b, high));
      quad(at(b, low), at(d, low), at(c, low), at(a, low));
    }
    return Kit.crease(Kit.geo(pos, pos), 0.5);
  };
  p.mesh('skin', ring24(strip([-4.6, 0, 4.6], 0, 4), 0.5 / count), group);
  p.mesh('rubber', [-1, 1].flatMap((side) => ring24(strip([side > 0 ? 4.6 : -5.3, side > 0 ? 5.3 : -4.6], 1, 2.5), 0.5 / count)), group); // prettier-ignore
  const feet = [40, 112, 184].map((place) => Kit.at(block(8, 16, 12), mm(camber(place)), mm(place * 0.3 + 161), zAt(place))); // prettier-ignore
  p.mesh('alu', feet.flatMap((piece) => ring24(piece, 0.5 / count)), group); // prettier-ignore
  p.anchors.push(point([60, 67, 194]));
}

/** Thin caps of nickel alloy that sit over the dovetails. */
export function shims(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  const sheet = [-1, 1].flatMap((side) => [
    Kit.at(block(1.4, 19, 196), mm(side * 12.8), mm(3), 0, 0, 0, side * 0.42),
    Kit.at(block(1.4, 11, 196), mm(side * 15.9), mm(-10), 0),
  ]);
  p.mesh('nickel', sheet.flatMap((piece) => ring24(inSlot(piece, ROOT.r))), group); // prettier-ignore
  p.anchors.push(point([112, 90, 164]));
}

/** Long wedges under the roots that press the blades outward against the slots. */
export function spacers(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  p.mesh('titanium', ring24(inSlot(Kit.at(block(20, 7, 198), 0, 0, 0), ROOT.r - 21.5)), group);
  p.mesh('titanium', ring24(inSlot(Kit.at(block(14, 20, 5), 0, mm(6), mm(102)), ROOT.r - 21.5)), group);
  p.mesh('zinc', ring24(inSlot(Kit.at(Kit.hex(mm(4), mm(6), 'z'), 0, mm(8), mm(107)), ROOT.r - 21.5)), group);
  p.anchors.push(point([20, 90, 140]));
}

/** Forged disk with 24 slots; the booster and the fan shaft are bolted to its rear. */
export function fandisk(p: Part, moving: JetMoving): void {
  const group = turning(moving, 'slow', p.addGroup());
  const hub = turned([[16, 92], [16, 131], [214, 131], [214, 200], [244, 200], [244, 140], [214, 132], [160, 128], [146, 110], [146, 84], [84, 78], [78, 92], [16, 92]], 60); // prettier-ignore
  p.mesh('satin', [hub], group);
  // Posts between the slots
  const half: readonly Vec2[] = [[5, 129], [4.5, 142], [3.2, 146], [3.2, 155], [11, 172], [11, 175.5]]; // prettier-ignore
  const post = Kit.poly([...half, ...half.map(([x, y]): Vec2 => [-x, y]).reverse()].map(([x, y]): Vec2 => [mm(x), mm(y - ROOT.r)])); // prettier-ignore
  p.mesh('satin', ring24(inSlot(Kit.ext(post, mm(196), { bevel: 0, curve: 1 }), ROOT.r), 0.5 / count), group);
  p.mesh('zinc', bolts(36, [16, 118], 5, 8, 'front'), group);
  p.anchors.push(point([30, 90, 130]));
}
