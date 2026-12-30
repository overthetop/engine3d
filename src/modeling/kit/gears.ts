/* Spur gears, and how to turn them so that their teeth mesh. */
import type { BufferGeometry } from 'three';
import type { Vec2 } from '../../types';
import { ext, hole, poly } from './extrude';

/** Where the flat top of a tooth starts and ends, as shares of the pitch. */
const CREST = [0.22, 0.5] as const;
const TOOTH_MIDDLE = (CREST[0] + CREST[1]) / 2;

export interface GearOptions {
  bore?: number;
  /** Lightening holes: how many, their radius, and their distance from the center. */
  holes?: number;
  holeR?: number;
  holeAt?: number;
  /** Tooth depth. */
  depth?: number;
  bevel?: number;
}

/** Gear with straight-sided teeth, lying in the XY plane. */
export function gear(
  r: number,
  teeth: number,
  th: number,
  { bore = 0, holes = 0, holeR = 0, holeAt = 0, depth = 0.04, bevel = 0.006 }: GearOptions = {},
): BufferGeometry {
  const p: Vec2[] = [];
  for (let i = 0; i < teeth; i++)
    for (const [f, rr] of [
      [0, r - depth],
      [CREST[0], r],
      [CREST[1], r],
      [0.72, r - depth],
    ] as const) {
      const a = ((i + f) / teeth) * Math.PI * 2;
      p.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
  const s = poly(p);
  if (bore) hole(s, 0, 0, bore);
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * Math.PI * 2;
    hole(s, Math.cos(a) * holeAt, Math.sin(a) * holeAt, holeR);
  }
  return ext(s, th, { bevel, curve: 8, crease: 0.35 });
}

/**
 * Angle by which to turn a gear so that its teeth fall into the gaps of the one that drives it.
 * "contact" is the direction in which the driver touches it, and "from" the same place seen from the driven gear.
 * Both gears have the tooth form of gear(). All angles in radians.
 */
export function meshed(
  driver: { teeth: number; turn?: number },
  teeth: number,
  contact: number,
  from = contact + Math.PI,
): number {
  // Where the point of contact lies between two teeth of the driver, in pitches from the middle of a tooth
  const passed = ((contact - (driver.turn ?? 0)) * driver.teeth) / (Math.PI * 2) - TOOTH_MIDDLE;
  // The driven gear turns the other way, and has a gap where the driver has a tooth
  return from - ((TOOTH_MIDDLE + 0.5 - passed) * Math.PI * 2) / teeth;
}
