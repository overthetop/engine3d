/* The drive from the core to the gearbox: tooth counts, places and mesh. Lengths in millimeters, angles in degrees. */
import type { BufferGeometry } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2, Vec3 } from '../../types';
import { mm } from './shapes';

/** Height of a tooth above and below the pitch circle, per millimeter of module. */
const TOOTH = 1;

/** Two pairs of bevel gears: core to radial shaft, and radial shaft to horizontal shaft. "r" is the pitch radius. */
export const BEVEL = {
  core: { teeth: 45, r: 66 },
  top: { teeth: 30, r: 44 },
  bottom: { teeth: 20, r: 30 },
  box: { teeth: 40, r: 60 },
} as const;

/** Turns of the radial shaft for one turn of the core, seen along it from outside. */
export const RADIAL_RATIO = -BEVEL.core.teeth / BEVEL.top.teeth;
/** Turns of the horizontal shaft for one turn of the core. */
const HORIZONTAL_RATIO = (-RADIAL_RATIO * BEVEL.bottom.teeth) / BEVEL.box.teeth;

export interface Wheel {
  teeth: number;
  /** Pitch radius. */
  r: number;
  x: number;
  y: number;
  /** Direction from the engine axis, in degrees from +X. */
  angle: number;
  /** Turns for one turn of the core. */
  ratio: number;
  /** Angle at rest, so that its teeth fit the gaps of its neighbor. */
  phase: number;
}

/** Turn at rest of the gear at the inner end of the radial shaft, in radians. Both shafts lie on the +X side. */
export const TOP_TURN = Kit.meshed(BEVEL.core, BEVEL.top.teeth, 0, Math.PI / 2);
/** Turn at rest of the gear on the horizontal shaft. */
export const BOX_TURN = Kit.meshed(BEVEL.bottom, BEVEL.box.teeth, Math.PI / 2, 0);

const MODULE = 2;
/** Radius of the arc on which the gears of the accessory gearbox sit. */
export const TRAIN_R = 930;
const MAIN: Wheel = { teeth: 31, r: 31, x: TRAIN_R, y: 0, angle: 0, ratio: HORIZONTAL_RATIO, phase: 0 };

/** Spur gears side by side, each driven by the one before, on an arc that follows the fan case. */
function chain(side: 1 | -1, teeth: readonly number[]): Wheel[] {
  const wheels = [MAIN];
  for (const count of teeth) {
    const last = wheels[wheels.length - 1];
    const r = (MODULE * count) / 2;
    const step = 2 * Math.asin((last.r + r + 0.5) / 2 / TRAIN_R);
    const angle = last.angle * RAD + side * step;
    const [x, y] = [Math.cos(angle) * TRAIN_R, Math.sin(angle) * TRAIN_R];
    const contact = Math.atan2(y - last.y, x - last.x);
    const phase = Kit.meshed({ teeth: last.teeth, turn: last.phase * RAD }, count, contact) / RAD;
    wheels.push({ teeth: count, r, x, y, angle: angle / RAD, ratio: (-last.ratio * last.teeth) / count, phase });
  }
  return wheels.slice(1);
}

const [STARTER, HYDRAULIC, ALTERNATOR, GENERATOR] = chain(1, [73, 91, 30, 41]);
const [LUBE, FUEL] = chain(-1, [45, 53]);
/**
 * Wheels of the accessory gearbox. The generator turns at 0.57 and the hydraulic pump at 0.26 of the core speed, as
 * in the type certificate (0.565 and 0.256). The gearshafts with 73 and 41 teeth are named in FAA AD 2015-18-04.
 */
export const WHEEL = {
  main: MAIN,
  starter: STARTER,
  hydraulic: HYDRAULIC,
  alternator: ALTERNATOR,
  generator: GENERATOR,
  lube: LUBE,
  fuel: FUEL,
} as const;
export const TRAIN: readonly Wheel[] = Object.values(WHEEL);

export const spurGear = ({ teeth, r }: Wheel, width: number): BufferGeometry =>
  Kit.gear(mm(r + MODULE * TOOTH), teeth, mm(width), { bore: mm(13), depth: mm(MODULE * 2.1 * TOOTH), bevel: 0 });

/** Bevel gear with its large end on z = 0, narrowing toward the crossing of the two axes on +z. */
export function bevelGear(
  { teeth, r }: { teeth: number; r: number },
  other: { r: number },
  bore: number,
): BufferGeometry {
  const module = (2 * r) / teeth;
  const slope = Math.hypot(r, other.r);
  const outline = Array.from({ length: teeth }, (_, i) =>
    (
      [
        [0, -1.1],
        [0.22, 1],
        [0.5, 1],
        [0.72, -1.1],
      ] as const
    ).map(([along, height]): Vec2 => {
      const a = ((i + along) / teeth) * Math.PI * 2;
      const reach = r + (height * module * TOOTH * other.r) / slope;
      return [Math.cos(a) * reach, Math.sin(a) * reach];
    }),
  ).flat();
  const NARROW = 0.78;
  const at = ([x, y]: Vec2, scale: number): Vec3 => [mm(x * scale), mm(y * scale), mm(other.r * (1 - scale))];
  const pos: number[] = [];
  outline.forEach((from, i) => {
    const to = outline[(i + 1) % outline.length];
    const inner = (p: Vec2): Vec2 => [(p[0] / Math.hypot(...p)) * bore, (p[1] / Math.hypot(...p)) * bore];
    const [a, b, c, d] = [at(from, 1), at(to, 1), at(to, NARROW), at(from, NARROW)];
    const [e, f] = [inner(from), inner(to)].map(([x, y]): Vec3 => [mm(x), mm(y), 0]);
    const [g, h] = [inner(from), inner(to)].map(([x, y]): Vec3 => [mm(x), mm(y), mm(other.r * (1 - NARROW))]);
    pos.push(...a, ...b, ...c, ...a, ...c, ...d); // teeth
    pos.push(...f, ...b, ...a, ...f, ...a, ...e); // large end
    pos.push(...g, ...d, ...c, ...g, ...c, ...h); // small end
  });
  return Kit.crease(Kit.geo(pos, pos), 0.35);
}
