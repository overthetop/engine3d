/* Outlines and frames that several diesel parts share. */
import { Matrix4, type Shape } from 'three';
import * as Kit from '../../modeling/kit';
import type { Vec2 } from '../../types';
import { dims } from './dims';

/** Frame of a cylinder: y runs up its bore. */
export const bore = (cylinder: number): Matrix4 => new Matrix4().makeTranslation(0, 0, dims.bores[cylinder]);

/** z of the head bolt next to a main bearing. The end ones sit a little further out. */
export const headBoltZ = (z: number): number => z * 0.985 * (Math.abs(z) === 2 ? 1.03 : 1);

/** Housing around the cam gear pair: the upper half is on the cover, the lower on the head. */
export function gearCase(upper: boolean): Shape {
  const { camX, camY } = dims;
  const r = 0.375;
  const split = Math.asin((3.4 - camY) / r);
  const mid = Math.acos(camX / r); // where the two circles cross at x = 0
  const arc = (cx: number, from: number, to: number): Vec2[] =>
    Array.from({ length: 15 }, (_, i) => {
      const a = from + ((to - from) * i) / 14;
      return [cx + Math.cos(a) * r, camY + Math.sin(a) * r];
    });
  return Kit.poly(
    upper
      ? [...arc(camX, split, Math.PI - mid), ...arc(-camX, mid, Math.PI - split)]
      : [...arc(-camX, Math.PI - split, Math.PI * 2 - mid), ...arc(camX, Math.PI + mid, Math.PI * 2 + split)],
  );
}
