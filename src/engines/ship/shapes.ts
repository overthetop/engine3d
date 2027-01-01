/* Frames and small hardware that several parts of the ship engine share. */
import { BoxGeometry, type BufferGeometry, Matrix4 } from 'three';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import { crankAt } from '../../motion/crank';
import type { Vec3 } from '../../types';
import { dims, FRAME, LEVEL } from './dims';

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Plain bar for gratings and other rows of thin pieces, whose edges nobody can see. */
export const bar = (w: number, h: number, d: number, x = 0, y = 0, z = 0): BufferGeometry =>
  Kit.at(new BoxGeometry(w, h, d).toNonIndexed(), x, y, z);

/** Nut on the end of a stud, standing on y = 0. Open below, where it sits on the metal. Small ones are plain bolt heads. */
export const nut = (r: number, h = r * 1.3): BufferGeometry[] =>
  [
    [r, 0, h, 6],
    ...(r > 0.016 ? [[r * 0.55, h, h * 1.5, 5]] : []),
  ].map(([radius, from, to, sides]) => Kit.crease(Kit.lathe([[radius, from], [radius, to], [0, to]], sides), 0.2)); // prettier-ignore

/** Nuts at several places, all pointing the same way. */
export const nuts = (r: number, places: readonly Vec3[], direction: Vec3 = [0, 1, 0], h?: number): BufferGeometry[] =>
  places.flatMap((place) => nut(r, h).map((g) => Kit.aim(g, place, direction)));

/** Slope of the frame's side walls. */
const SLOPE = Math.atan(FRAME.taper);
export const wallX = (y: number): number => FRAME.half - FRAME.taper * (y - LEVEL.split);

/** Put a piece that faces +Z on a side wall of the frame: its x runs along the engine, its y up the wall. */
export function onWall(g: BufferGeometry, side: 1 | -1, y: number, z: number, out = 0): BufferGeometry {
  return g
    .rotateY((side * Math.PI) / 2)
    .translate(side * out, 0, 0)
    .rotateZ(side * SLOPE)
    .translate(side * wallX(y), y, z);
}

/** Pipe flange with its bolts, around a pipe of radius r that runs along "direction". */
export function flange(p: Part, place: Vec3, direction: Vec3, r: number, bolts = 6, reach = r * 1.55): void {
  p.add('bolt', Kit.aim(Kit.ring(r * 0.95, reach, 0.035, 'y', 16, 0), place, direction));
  const size = Math.min(0.016, (reach - r) * 0.32);
  const heads = Kit.circle(bolts, (r + reach) / 2).map(([a, b]) => Kit.at(Kit.hex(size, 0.066), a, 0, b));
  p.add('zinc', heads.map((g) => Kit.aim(g, place, direction))); // prettier-ignore
}

/** Straight pipe between two points. */
export function pipe(r: number, from: Vec3, to: Vec3, seg = 12): BufferGeometry {
  const direction: Vec3 = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const length = Math.hypot(...direction);
  return Kit.aim(Kit.at(Kit.cyl(r, length, 'y', seg, 0), 0, length / 2, 0), from, direction);
}

/** A point for the name of a piece that travels with the crosshead pin, while the engine stands still. */
export const pinAnchor = (cylinder: number, up: number, x = 0): Vec3 => [x, crankAt(dims, 0, cylinder).pin + up, dims.bores[cylinder]]; // prettier-ignore
