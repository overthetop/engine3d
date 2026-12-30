/* What the camshaft does, and where the chain runs. */
import { RAD, wrap } from '../../math';
import { dwell, sinceFired, TURN_DEG } from '../../motion/two-stroke';
import type { Vec2 } from '../../types';
import { chainDims, dims } from './dims';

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

const STRAND_DIRECTION = Math.atan2(dims.camY, dims.camX);

/** A joint of the chain, counted in links from where it leaves the crankshaft wheel. Runs clockwise, like the wheels. */
export function chainJoint(link: number, out: { x: number; y: number }): void {
  const { teeth, strand, links, r, pitch } = chainDims;
  const half = teeth / 2;
  let k = wrap(link, links);
  const up = k < strand + half;
  if (!up) k -= strand + half;
  // The first half goes up the left side and over the camshaft wheel; the second is the same, turned around
  const direction = STRAND_DIRECTION + (up ? 0 : Math.PI);
  const [ox, oy] = up ? [0, 0] : [dims.camX, dims.camY];
  const along = Math.min(k, strand) * pitch;
  const a = direction + Math.PI / 2 - Math.max(0, k - strand) * ((Math.PI * 2) / teeth);
  out.x = ox + Math.cos(direction) * along + Math.cos(a) * r;
  out.y = oy + Math.sin(direction) * along + Math.sin(a) * r;
}
