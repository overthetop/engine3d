/* Texture coordinates, so that surface detail has the same size on every piece. */
import { BufferAttribute, type BufferGeometry } from 'three';
import { faceNormal } from './buffer';

/** Repeats of the surface textures per unit of length. */
const TILES = 2.1;

/** World-scale box projection, so cast grain has the same size everywhere. */
export function boxUV(g: BufferGeometry): BufferGeometry {
  const p = g.attributes.position.array;
  const uv = new Float32Array((p.length / 3) * 2);
  const f = new Float64Array(3);
  for (let o = 0, u = 0; o < p.length; o += 9) {
    faceNormal(p, o, f);
    const x = Math.abs(f[0]);
    const y = Math.abs(f[1]);
    const z = Math.abs(f[2]);
    const [i, j] = x >= y && x >= z ? [2, 1] : y >= z ? [0, 2] : [0, 1];
    for (let k = 0; k < 9; k += 3) {
      uv[u++] = p[o + k + i] * TILES;
      uv[u++] = p[o + k + j] * TILES;
    }
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}

/** What a lathe has turned: the axis it spun around (0 to 2), and the middle of the piece. */
export interface Turned {
  axis: number;
  center: readonly [number, number, number];
}

/** Recognizes a round piece whose axis runs along X, Y or Z. */
export function turnedAround(g: BufferGeometry): Turned | null {
  const p = g.attributes.position.array;
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < p.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const value = p[i + k];
      if (value < low[k]) low[k] = value;
      if (value > high[k]) high[k] = value;
    }
  }
  const half = [0, 1, 2].map((k) => (high[k] - low[k]) / 2);
  const center = [0, 1, 2].map((k) => (high[k] + low[k]) / 2) as [number, number, number];
  for (const axis of [2, 1, 0]) {
    const [i, j] = across(axis);
    const radius = Math.max(half[i], half[j]);
    if (Math.abs(half[i] - half[j]) > radius * 0.02) continue;
    if (reach(p, center, i, j) <= radius * 1.02) return { axis, center };
  }
  return null;
}

/**
 * Coordinates for the marks of a lathe, for the corners from start to end of a merged geometry. Returns the
 * corners on faces across the axis: their coordinates count from the axis, and the shader draws circles there.
 */
export function turnedUV(g: BufferGeometry, { axis, center }: Turned, start: number, end: number): number[] {
  const p = g.attributes.position.array;
  const uv = g.attributes.uv.array;
  const f = new Float64Array(3);
  const faces: number[] = [];
  const [i, j] = across(axis);
  for (let corner = start; corner < end; corner += 3) {
    faceNormal(p, corner * 3, f);
    const isFace = Math.abs(f[axis]) > Math.max(Math.abs(f[i]), Math.abs(f[j]));
    // On the outside the marks run around the piece: along the first coordinate
    const along = Math.abs(f[i]) > Math.abs(f[j]) ? j : i;
    for (let c = corner; c < corner + 3; c++) {
      uv[c * 2] = (isFace ? p[c * 3 + i] - center[i] : p[c * 3 + along]) * TILES;
      uv[c * 2 + 1] = (isFace ? p[c * 3 + j] - center[j] : p[c * 3 + axis]) * TILES;
      if (isFace) faces.push(c);
    }
  }
  return faces;
}

const across = (axis: number): readonly [number, number] => (axis === 0 ? [2, 1] : axis === 1 ? [0, 2] : [0, 1]);

/** The largest distance from the axis. */
function reach(p: ArrayLike<number>, center: Turned['center'], i: number, j: number): number {
  let most = 0;
  for (let o = 0; o < p.length; o += 3) {
    const a = p[o + i] - center[i];
    const b = p[o + j] - center[j];
    most = Math.max(most, a * a + b * b);
  }
  return Math.sqrt(most);
}
