/* The drive from the core to the gearbox: tooth counts, places and mesh. Lengths in millimeters, angles in degrees. */
import type { BufferGeometry } from 'three';
import { RAD } from '../../math';
import * as Kit from '../../modeling/kit';
import type { Vec2, Vec3 } from '../../types';
import { mm } from './shapes';

/** Height of a tooth above and below the pitch circle, per millimeter of module. */
const TOOTH = 1;
/** Where the outline has the middle of a tooth, as a share of the pitch. Kit.gear does the same. */
const TOOTH_MIDDLE = 0.36;

/** Two pairs of bevel gears: core to radial shaft, and radial shaft to gearbox. "r" is the pitch radius. */
export const BEVEL = {
  core: { teeth: 45, r: 66 },
  top: { teeth: 30, r: 44 },
  bottom: { teeth: 20, r: 40 },
  box: { teeth: 30, r: 60 },
} as const;

/** Turns of the radial shaft for one turn of the core. It turns the other way about +Y. */
export const RADIAL_RATIO = -BEVEL.core.teeth / BEVEL.top.teeth;

export interface Wheel {
  teeth: number;
  /** Pitch radius. */
  r: number;
  x: number;
  y: number;
  /** Turns for one turn of the core. */
  ratio: number;
  /** Angle at rest, so that its teeth fit the gaps of its neighbor. */
  phase: number;
}

/** Angle at rest of a gear that meshes with another. "contact" is where each of them touches the other. */
function meshed(
  driver: { teeth: number; phase: number; contact: number },
  driven: { teeth: number; contact: number },
): number {
  const pitch = 360 / driven.teeth;
  const along = ((driver.contact - driver.phase) * driver.teeth) / 360 - TOOTH_MIDDLE;
  return driven.contact - pitch * (TOOTH_MIDDLE + 0.5 - along);
}

export const TOP_PHASE = meshed(
  { teeth: BEVEL.core.teeth, phase: 0, contact: -90 },
  { teeth: BEVEL.top.teeth, contact: 90 },
);
export const BOX_PHASE = meshed(
  { teeth: BEVEL.bottom.teeth, phase: 0, contact: 90 },
  { teeth: BEVEL.box.teeth, contact: 90 },
);

const MODULE = 3;
const TRAIN_R = 900;
const MAIN: Wheel = { teeth: 36, r: 54, x: 0, y: -TRAIN_R, ratio: 1, phase: 0 };

/** Spur gears side by side, each driven by the one before, on an arc that follows the fan case. */
function chain(side: 1 | -1, teeth: readonly number[]): Wheel[] {
  const wheels = [MAIN];
  for (const count of teeth) {
    const last = wheels[wheels.length - 1];
    const r = (MODULE * count) / 2;
    const step = 2 * Math.asin((last.r + r + 0.8) / 2 / TRAIN_R);
    const angle = Math.atan2(last.y, last.x) + side * step;
    const [x, y] = [Math.cos(angle) * TRAIN_R, Math.sin(angle) * TRAIN_R];
    const contact = Math.atan2(y - last.y, x - last.x) / RAD;
    const phase = meshed({ ...last, contact }, { teeth: count, contact: contact + 180 });
    wheels.push({ teeth: count, r, x, y, ratio: (-last.ratio * last.teeth) / count, phase });
  }
  return wheels.slice(1);
}

/** The gear on the main shaft, then three to the +X side and three to the -X side. */
export const TRAIN: readonly Wheel[] = [MAIN, ...chain(1, [42, 36, 42]), ...chain(-1, [42, 36, 42])];

export const spurGear = ({ teeth, r }: Wheel, width: number): BufferGeometry =>
  Kit.gear(mm(r + MODULE * TOOTH), teeth, mm(width), {
    bore: mm(14),
    depth: mm(MODULE * 2.1 * TOOTH),
    bevel: 0,
    holes: 5,
    holeR: mm(r * 0.17),
    holeAt: mm(r * 0.58),
  });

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
