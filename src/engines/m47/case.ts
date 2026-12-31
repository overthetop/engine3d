/* The outline around the chains. The timing case, the front of the head and the cover each close a part of it. */
import * as Kit from '../../modeling/kit';
import type { Vec2 } from '../../types';
import { HALF, SKIRT_Y } from './shapes';

/** Front face of the case. */
export const CASE_Z = 2.48;
/** Where the case starts, on the front of the block. */
const FROM = HALF + 0.005;
/** From the bottom right, around the high-pressure pump and over the camshafts, to the bottom left. */
const EDGE: Vec2[] = [[0.98, SKIRT_Y], [0.98, 0.1], [1.08, 0.62], [1.36, 0.98], [1.5, 1.38], [1.38, 1.8], [1.12, 2.3], [0.93, 2.9], [0.85, 3.3], [0.84, 3.72], [0.68, 3.99], [0.4, 4.08], [-0.4, 4.0], [-0.7, 3.9], [-0.83, 3.62], [-0.83, 2.7], [-0.8, 1.7], [-0.9, 1.0], [-0.98, 0.55], [-0.98, 0.1], [-0.98, SKIRT_Y]]; // prettier-ignore

const outer = Kit.curveThrough(EDGE.map(([x, y]) => [x, y, 0])).getSpacedPoints(72).map(({ x, y }): Vec2 => [x, Math.max(y, SKIRT_Y)]); // prettier-ignore
const level = (path: readonly Vec2[]) => path.map(([x, y]): Vec2 => [x, y < SKIRT_Y + 0.05 ? SKIRT_Y : y]);
const inner = level(Kit.inset(outer, 0.045));
const rim = level(Kit.inset(outer, -0.05));

/** The runs of a path between two heights, with new points where it crosses them. */
function between(path: readonly Vec2[], from: number, to: number): Vec2[][] {
  const runs: Vec2[][] = [];
  let run: Vec2[] | undefined;
  const crossing = ([ax, ay]: Vec2, [bx, by]: Vec2): Vec2 => {
    const y = Math.min(ay, by) < from ? from : to;
    return [ax + ((bx - ax) * (y - ay)) / (by - ay), y];
  };
  path.forEach((point, i) => {
    const inside = point[1] >= from && point[1] <= to;
    if (inside && !run) runs.push((run = i ? [crossing(path[i - 1], point)] : []));
    if (inside) run?.push(point);
    else if (run) {
      run.push(crossing(path[i - 1], point));
      run = undefined;
    }
  });
  return runs;
}

/** Walls, front and bolts of the housing around the chains, between two heights. */
export function caseBetween(from: number, to: number) {
  const [out, inside, edge] = [outer, inner, rim].map((path) => between(path, from, to));
  const strips = (a: Vec2[][], b: Vec2[][]) => a.map((run, i) => Kit.poly([...run, ...b[i].toReversed()]));
  const bolts = Kit.along(outer.slice(0, -1), 0.47).filter(([, y]) => y > from + 0.1 && y < to - 0.06);
  return {
    front: out.flat(),
    walls: [
      ...strips(out, inside).map((s) => Kit.at(Kit.ext(s, CASE_Z - FROM - 0.02, { bevel: 0 }), 0, 0, (FROM + CASE_Z - 0.02) / 2)), // prettier-ignore
      ...strips(edge, out).map((s) => Kit.at(Kit.ext(s, 0.05, { bevel: 0.006 }), 0, 0, FROM + 0.03)),
      ...bolts.map(([x, y]) => Kit.at(Kit.cyl(0.058, CASE_Z - FROM - 0.01, 'z', 10, 0), x, y, (CASE_Z + FROM) / 2)),
    ],
    bolts: Kit.boltsOn(bolts, CASE_Z - 0.006, 1, 0.03),
  };
}

/** Level joint across the housing, between two heights, with the opening for the chain. */
export function caseJoint(y0: number, y1: number, finish = { bevel: 0.006 }) {
  const [left, right] = [-0.84, 1.16];
  const [w, d] = [right - left, CASE_Z - FROM];
  const [x, z] = [(left + right) / 2, (CASE_Z + FROM) / 2];
  const plate = Kit.rect(w, d, 0.05, x, -z);
  plate.holes.push(Kit.rectPath(w - 0.16, d - 0.13, 0.06, x, -z));
  return Kit.plan(plate, y0, y1, finish);
}
