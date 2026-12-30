/* Ball and roller bearings, in the pieces that move differently. */
import type { BufferGeometry } from 'three';
import type { Vec2 } from '../../types';
import { at } from './buffer';
import { circle } from './hardware';
import { cyl, lathe, ring } from './solids';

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
  const seat = (g: BufferGeometry) => at(g, 0, 0, z);
  return {
    innerRace: seat(
      lathe(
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
      lathe(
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
    balls: circle(count, middle).map(([x, y]) => at(lathe(sphere, 12), x, y, z)),
    cage: [-1, 1].map((side) =>
      at(ring(middle - ball * 0.25, middle + ball * 0.25, 0.012, 'z', 40, 0), 0, 0, z + side * ball * 0.8),
    ),
  };
}

/** Taper roller bearing around Z. "side" is the end where its cone is widest. */
export function rollerBearing(inner: number, outer: number, width: number, z: number, side: 1 | -1) {
  const span = outer - inner;
  const count = Math.floor((Math.PI * (inner + outer)) / (span * 0.42));
  const flip = side === 1 ? 0 : Math.PI;
  const seat = (g: BufferGeometry) => at(g, 0, 0, z, flip);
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
    cup: seat(lathe(cup, 48, 'z')),
    cone: seat(lathe(cone, 40, 'z')),
    rollers: circle(count, inner + span * 0.49).map(([x, y]) => {
      const roller = at(cyl(span * 0.17, width * 0.8, 'z', 10, 0), 0, 0, 0, 0, 0.13);
      return seat(roller.rotateZ(Math.atan2(y, x)).translate(x, y, 0));
    }),
  };
}
