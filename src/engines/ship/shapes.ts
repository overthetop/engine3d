/* Frames and small hardware that several parts of the ship engine share. */
import { BoxGeometry, type BufferGeometry, Matrix4 } from 'three';
import * as Kit from '../../modeling/kit';
import type { Vec3 } from '../../types';
import { dims, FRAME } from './dims';

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** Plain bar for gratings and other rows of thin pieces, whose edges nobody can see. */
export const bar = (w: number, h: number, d: number, x: number, y: number, z: number): BufferGeometry =>
  Kit.at(new BoxGeometry(w, h, d).toNonIndexed(), x, y, z);

/** Nut on the end of a stud, standing on y = 0. Open below, where it sits on the metal. */
export const nut = (r: number, h = r * 1.3): BufferGeometry[] =>
  [
    [r, 0, h],
    [r * 0.55, h, h * 1.5],
  ].map(([radius, from, to]) => Kit.crease(Kit.lathe([[radius, from], [radius, to], [0, to]], 6), 0.2)); // prettier-ignore

/** Nuts at several places, all pointing the same way. */
export const nuts = (r: number, places: readonly Vec3[], direction: Vec3 = [0, 1, 0], h?: number): BufferGeometry[] =>
  places.flatMap((place) => nut(r, h).map((g) => Kit.aim(g, place, direction)));

/** Slope of the frame's side walls. */
const SLOPE = Math.atan(FRAME.taper);
export const wallX = (y: number): number => FRAME.half - FRAME.taper * y;

/** Put a piece that faces +Z on a side wall of the frame: its x runs along the engine, its y up the wall. */
export function onWall(g: BufferGeometry, side: 1 | -1, y: number, z: number, out = 0): BufferGeometry {
  return g
    .rotateY((side * Math.PI) / 2)
    .translate(side * out, 0, 0)
    .rotateZ(side * SLOPE)
    .translate(side * wallX(y), y, z);
}
