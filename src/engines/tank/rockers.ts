/* How a rocker arm follows its cam and pushes its valve, in the frame of a cylinder. */
import { RAD } from '../../math';
import { valveLift } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';
import { dims } from './dims';
import { bankOf, SIDES, sideOf, valveAxis } from './shapes';

export type Kind = keyof typeof SIDES;
export const KINDS = ['intake', 'exhaust'] as const;

/** Height of the rocker shafts, and their distance from the camshaft. */
export const PIVOT = { x: 0.32, y: 3.2 };
/** Where the lobes sit along the camshaft, on either side of the nozzle. */
export const LOBE_Z = { intake: 0.15, exhaust: -0.15 } as const;
/** Direction from the camshaft to the roller, from the bore's axis. */
const ROLLER_DEG = 30;

/** Pivot, roller and valve end of a rocker arm while the valve is closed. */
export function rocker(kind: Kind) {
  const side = SIDES[kind];
  const reach = dims.camBase + dims.rollerR;
  const pivot: Vec2 = [side * PIVOT.x, PIVOT.y];
  const roller: Vec2 = [side * reach * Math.sin(ROLLER_DEG * RAD), dims.camY + reach * Math.cos(ROLLER_DEG * RAD)];
  const { along, way } = valveAxis(side);
  const tip = along(dims[kind].length);
  /** Lever between the pivot and the valve's axis. */
  const lever = Math.abs((tip[0] - pivot[0]) * way[1] - (tip[1] - pivot[1]) * way[0]);
  return { pivot, roller, tip, lever };
}

const LEVERS = { intake: rocker('intake').lever, exhaust: rocker('exhaust').lever };

/** Way of a valve off its seat, and the turn of its rocker arm about z. */
export function valveAt(phase: number, cylinder: number, kind: Kind) {
  const drop = valveLift(dims, phase, cylinder, kind === 'intake') * dims.valveLift;
  return { drop, turn: -SIDES[kind] * Math.asin(drop / LEVERS[kind]) };
}

/**
 * Outline of a cam lobe, as it stands at phase 0. Its roller's way, seen from the turning camshaft, is moved inward by the
 * radius of the roller.
 */
export function lobeOutline(cylinder: number, kind: Kind, steps: number): Vec2[] {
  const { pivot, roller } = rocker(kind);
  const arm: Vec2 = [roller[0] - pivot[0], roller[1] - pivot[1]];
  const mirror = sideOf(bankOf(cylinder));
  const center = (phase: number): Vec2 => {
    const { turn } = valveAt(phase, cylinder, kind);
    const x = mirror * (pivot[0] + arm[0] * Math.cos(turn) - arm[1] * Math.sin(turn));
    const y = pivot[1] + arm[0] * Math.sin(turn) + arm[1] * Math.cos(turn) - dims.camY;
    const back = (-phase / 2) * RAD;
    return [x * Math.cos(back) - y * Math.sin(back), x * Math.sin(back) + y * Math.cos(back)];
  };
  return Array.from({ length: steps }, (_, i): Vec2 => {
    const phase = (-i / steps) * 720; // counterclockwise round the lobe
    const [[ax, ay], [x, y], [bx, by]] = [center(phase + 0.5), center(phase), center(phase - 0.5)];
    const length = Math.hypot(bx - ax, by - ay);
    return [x - ((by - ay) / length) * dims.rollerR, y + ((bx - ax) / length) * dims.rollerR];
  });
}
