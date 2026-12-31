/* A ribbed belt that also runs around rollers with its smooth back. */
import * as Kit from '../../modeling/kit';
import type { Vec2 } from '../../types';

/** "back" marks a roller outside of the loop, which presses on the back of the belt. */
export interface BeltWheel {
  x: number;
  y: number;
  r: number;
  back?: boolean;
}

const THICK = 0.036;
const STEP = 0.12;

/** The belt around wheels that are listed counterclockwise, and its length along the middle. */
export function serpentine(wheels: readonly BeltWheel[], z: number, width: number) {
  // Seen from the loop, a roller at the back is a circle of negative radius
  const signed = wheels.map(({ x, y, r, back }) => ({ x, y, r: back ? -(r + THICK / 2) : r + THICK / 2 }));
  const leave = (i: number) => {
    const [a, b] = [signed[i], signed[(i + 1) % signed.length]];
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    return Math.atan2(dy, dx) - Math.PI / 2 - Math.asin((b.r - a.r) / Math.hypot(dx, dy));
  };
  const path = signed.flatMap(({ x, y, r }, i) => {
    const start = leave((i + signed.length - 1) % signed.length);
    const full = Math.PI * 2;
    const wrap = Math.sign(r) * ((((leave(i) - start) * Math.sign(r)) % full + full) % full); // prettier-ignore
    const steps = Math.max(2, Math.ceil(Math.abs(wrap) / STEP));
    return Array.from({ length: steps + 1 }, (_, k) => {
      const angle = start + (wrap * k) / steps;
      const [nx, ny] = [Math.cos(angle), Math.sin(angle)];
      return { x: x + nx * r, y: y + ny * r, nx, ny };
    });
  });
  const side = (away: number) => path.map(({ x, y, nx, ny }): Vec2 => [x + nx * away, y + ny * away]);
  const length = path.reduce((sum, { x, y }, i) => {
    const next = path[(i + 1) % path.length];
    return sum + Math.hypot(next.x - x, next.y - y);
  }, 0);
  const band = Kit.wall(side(THICK / 2), side(-THICK / 2), z - width / 2, z + width / 2, 0);
  return { band, length };
}
