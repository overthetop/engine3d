/* What the camshaft does. */
import { RAD, wrap } from '../../math';
import { dwell, sinceFired, TURN_DEG } from '../../motion/two-stroke';
import type { Vec2 } from '../../types';
import { dims } from './dims';

/** 0 to 1 opening of an exhaust valve, by degrees since its cylinder fired. */
const exhaustOpening = (local: number): number => dwell(local, dims.exhaustOpens, dims.closed, dims.valveRamp);

/** 0 to 1 stroke of a fuel pump: it delivers around top dead center and refills slowly. */
function fuelStroke(local: number): number {
  const t = wrap(local + 35, TURN_DEG);
  return dwell(t, 0, 250, t < 125 ? 60 : 120);
}

export type Cam = 'exhaustCam' | 'fuelCam';
export const camStroke = (cam: Cam, local: number): number =>
  cam === 'exhaustCam' ? exhaustOpening(local) : fuelStroke(local);

export const valveOpening = (phase: number, cylinder: number): number =>
  exhaustOpening(sinceFired(dims, phase, cylinder));

/** Height of a roller's center above the camshaft. */
export const rollerHeight = (cam: Cam, phase: number, cylinder: number): number =>
  dims.camBase + dims.rollerR + dims[cam].lift * camStroke(cam, sinceFired(dims, phase, cylinder));

/** Outline of a cam at phase 0: the curve that the roller touches while its center follows rollerHeight. */
export function camOutline(cam: Cam, cylinder: number, steps = 96): Vec2[] {
  const center = (i: number): Vec2 => {
    const phase = (i / steps) * TURN_DEG;
    const a = (90 + phase) * RAD; // the cam turns clockwise under the roller, which stands on top
    const r = rollerHeight(cam, phase, cylinder);
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  return Array.from({ length: steps }, (_, i) => {
    const [x, y] = center(i);
    const [ax, ay] = center(i - 0.05);
    const [bx, by] = center(i + 0.05);
    const length = Math.hypot(bx - ax, by - ay);
    // The normal of the center's path points outward to the right of its direction
    return [x - (dims.rollerR * (by - ay)) / length, y + (dims.rollerR * (bx - ax)) / length];
  });
}
