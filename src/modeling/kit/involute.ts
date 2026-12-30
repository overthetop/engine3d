/* Gears with true involute flanks: slanted teeth, and bevel gears. */
import type { BufferGeometry } from 'three';
import { RAD } from '../../math';
import type { Vec2, Vec3 } from '../../types';
import { crease, geo } from './buffer';

/** Pressure angle of the gear teeth: how steeply they push on each other. */
const PRESSURE = 20 * RAD;
const BACKLASH = 0.0012;

interface GearSpec {
  teeth: number;
  /** Pitch radius. */
  r: number;
}

/** Radius and angle of the points along one tooth, from gap to gap, with true involute flanks. */
function toothProfile({ teeth, r }: GearSpec, addendum: number): Vec2[] {
  const module = (2 * r) / teeth;
  const base = r * Math.cos(PRESSURE);
  const involute = (radius: number) => {
    const a = Math.acos(Math.min(1, base / radius));
    return Math.tan(a) - a;
  };
  const half = (radius: number) => {
    const at = Math.max(radius, base);
    const fillet = radius < base ? 0.12 * module : 0;
    return Math.PI / (2 * teeth) + (fillet - BACKLASH) / r + involute(r) - involute(at);
  };
  const root = r - 1.25 * module;
  const tip = r + addendum * module;
  const flank = [root, Math.max(base, root + 0.1 * module), r, tip];
  return [
    ...flank.map((radius): Vec2 => [radius, -half(radius)]),
    ...flank.toReversed().map((radius): Vec2 => [radius, half(radius)]),
  ];
}

/** Rows of points joined to a skin. Every row closes on itself. */
function skin(rows: readonly (readonly Vec3[])[]): BufferGeometry {
  const pos: number[] = [];
  for (let j = 0; j < rows.length - 1; j++) {
    const [low, high] = [rows[j], rows[j + 1]];
    for (let i = 0; i < low.length; i++) {
      const k = (i + 1) % low.length;
      for (const point of [low[i], low[k], high[k], low[i], high[k], high[i]]) pos.push(...point);
    }
  }
  return crease(geo(pos, new Float32Array(pos.length)), 0.5);
}

/** Toothed ring in the XY plane with slanted teeth. "inner" is the radius up to which its faces are closed. */
export function helicalGear(gear: GearSpec, width: number, helixDeg: number, inner: number): BufferGeometry {
  const profile = toothProfile(gear, 1);
  const chamfer = 0.012;
  const tip = Math.max(...profile.map(([r]) => r));
  const heights = [-width / 2, chamfer - width / 2, -width / 6, width / 6, width / 2 - chamfer, width / 2];
  const twist = Math.tan(helixDeg * RAD) / gear.r;
  const row = (z: number, limit: number, flat?: number) =>
    Array.from({ length: gear.teeth }, (_, tooth) =>
      profile.map(([r, angle]): Vec3 => {
        const a = (tooth / gear.teeth) * Math.PI * 2 + angle + z * twist;
        const radius = flat ?? Math.min(r, limit);
        return [Math.cos(a) * radius, Math.sin(a) * radius, z];
      }),
    ).flat();
  const rows = heights.map((z, i) => row(z, i === 0 || i === heights.length - 1 ? tip - chamfer : tip));
  return skin([row(-width / 2, tip, inner), ...rows, row(width / 2, tip, inner)]);
}

/** Bevel gear around +Z whose teeth all point at the origin. "z" is where its wide end sits. */
export function bevelGear(gear: GearSpec, z: number, bore: number, turn = 0): BufferGeometry {
  const profile = toothProfile(gear, 0.7);
  const row = (scale: number, flat?: number) =>
    Array.from({ length: gear.teeth }, (_, tooth) =>
      profile.map(([r, angle]): Vec3 => {
        const a = (tooth / gear.teeth) * Math.PI * 2 + angle + turn;
        const radius = flat ?? r * scale;
        return [Math.cos(a) * radius, Math.sin(a) * radius, z * scale];
      }),
    ).flat();
  return skin([row(0.58, bore), row(0.58), row(1), row(1, bore)]);
}
