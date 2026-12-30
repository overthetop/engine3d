/*
 * Working on raw geometry: merging, moving, smoothing and texture coordinates.
 * Every helper in this folder returns non-indexed geometry with position and normal, so any of them can be merged.
 */
import { BufferAttribute, BufferGeometry, Euler, Matrix4, type TypedArray } from 'three';

export type Axis = 'x' | 'y' | 'z';

/** Geometry from positions and normals. It keeps a Float32Array instead of copying it, so hand over one nobody else changes. */
export function geo(pos: ArrayLike<number>, nrm: ArrayLike<number>): BufferGeometry {
  const attribute = (values: ArrayLike<number>) =>
    new BufferAttribute(values instanceof Float32Array ? values : new Float32Array(values), 3);
  return new BufferGeometry().setAttribute('position', attribute(pos)).setAttribute('normal', attribute(nrm));
}

/** Arguments of at(): a move, and three rotations that come before it. */
export type Place = readonly [x?: number, y?: number, z?: number, rx?: number, ry?: number, rz?: number];

export function at(g: BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): BufferGeometry {
  const p = g.attributes.position.array;
  if (rx || ry || rz) {
    const { elements } = new Matrix4().makeRotationFromEuler(new Euler(rx, ry, rz));
    rotate(p, elements);
    rotate(g.attributes.normal.array, elements);
  }
  if (x || y || z) {
    for (let i = 0; i < p.length; i += 3) {
      p[i] += x;
      p[i + 1] += y;
      p[i + 2] += z;
    }
  }
  g.boundingBox = g.boundingSphere = null;
  return g;
}

/** Works on the numbers themselves, since every piece of an engine comes through here. applyMatrix4() is far slower. */
function rotate(p: TypedArray, m: readonly number[]): void {
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i];
    const y = p[i + 1];
    const z = p[i + 2];
    p[i] = m[0] * x + m[4] * y + m[8] * z;
    p[i + 1] = m[1] * x + m[5] * y + m[9] * z;
    p[i + 2] = m[2] * x + m[6] * y + m[10] * z;
  }
}

export function axis(g: BufferGeometry, a: Axis): BufferGeometry {
  return a === 'x' ? at(g, 0, 0, 0, 0, 0, -Math.PI / 2) : a === 'z' ? at(g, 0, 0, 0, Math.PI / 2) : g;
}

/**
 * Number the distinct points of a geometry: corners in the same place get the same number.
 * The key is exact: 17 bits per axis fit a double without collisions.
 */
export function weld(p: ArrayLike<number>): { ids: Int32Array; count: number } {
  const n = p.length / 3;
  const mask = 2 ** Math.ceil(Math.log2(n * 2 + 1)) - 1;
  const keys = new Float64Array(mask + 1).fill(-1);
  const slots = new Int32Array(mask + 1);
  const ids = new Int32Array(n);
  let count = 0;
  for (let i = 0; i < n; i++) {
    const x = Math.round((p[i * 3] + 8) * 8191.9);
    const y = Math.round((p[i * 3 + 1] + 8) * 8191.9);
    const z = Math.round((p[i * 3 + 2] + 8) * 8191.9);
    const key = (x * 131072 + y) * 131072 + z;
    // A plain hash table: a Map takes three times as long
    let slot = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & mask;
    while (keys[slot] !== key && keys[slot] !== -1) slot = (slot + 1) & mask;
    if (keys[slot] === -1) {
      keys[slot] = key;
      slots[slot] = count++;
    }
    ids[i] = slots[slot];
  }
  return { ids, count };
}

/** Cross product of two edges of the triangle that starts at p[o]: its direction, as long as twice its area. */
function faceNormal(p: ArrayLike<number>, o: number, out: Float64Array): void {
  const ax = p[o + 3] - p[o];
  const ay = p[o + 4] - p[o + 1];
  const az = p[o + 5] - p[o + 2];
  const bx = p[o + 6] - p[o];
  const by = p[o + 7] - p[o + 1];
  const bz = p[o + 8] - p[o + 2];
  out[0] = ay * bz - az * by;
  out[1] = az * bx - ax * bz;
  out[2] = ax * by - ay * bx;
}

/** Math.hypot is exact for huge and tiny numbers, which there are none of here, and many times slower. */
const length = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z);

/** Smooth normals across shallow angles, keep hard edges crisp. */
export function crease(g: BufferGeometry, angle = 0.6): BufferGeometry {
  if (g.index) g = g.toNonIndexed();
  const p = g.attributes.position.array;
  const n = p.length / 3;
  const cos = Math.cos(angle);
  const faces = new Float32Array(n); // one unit normal per triangle
  const f = new Float64Array(3);
  for (let i = 0; i < n; i += 3) {
    faceNormal(p, i * 3, f);
    const l = length(f[0], f[1], f[2]) || 1;
    for (let k = 0; k < 3; k++) faces[i + k] = f[k] / l;
  }
  // The triangles around each point, one point after the other
  const { ids, count } = weld(p);
  const ends = new Int32Array(count + 1);
  for (const id of ids) ends[id + 1]++;
  for (let id = 0; id < count; id++) ends[id + 1] += ends[id];
  const around = new Int32Array(n);
  const next = ends.slice();
  for (let i = 0; i < n; i++) around[next[ids[i]]++] = i - (i % 3);

  const out = new Float32Array(p.length);
  for (let i = 0; i < n; i++) {
    const own = i - (i % 3);
    let x = 0;
    let y = 0;
    let z = 0;
    for (let k = ends[ids[i]]; k < ends[ids[i] + 1]; k++) {
      const q = around[k];
      if (faces[own] * faces[q] + faces[own + 1] * faces[q + 1] + faces[own + 2] * faces[q + 2] > cos) {
        x += faces[q];
        y += faces[q + 1];
        z += faces[q + 2];
      }
    }
    const l = length(x, y, z) || 1;
    out[i * 3] = x / l;
    out[i * 3 + 1] = y / l;
    out[i * 3 + 2] = z / l;
  }
  return geo(p, out);
}

/** Flip triangle winding where it disagrees with the supplied normals. */
export function faceOut(g: BufferGeometry): BufferGeometry {
  const p = g.attributes.position.array;
  const n = g.attributes.normal.array;
  const f = new Float64Array(3);
  for (let o = 0; o < p.length; o += 9) {
    faceNormal(p, o, f);
    if (f[0] * n[o] + f[1] * n[o + 1] + f[2] * n[o + 2] < 0)
      for (const arr of [p, n])
        for (let k = 0; k < 3; k++) {
          const t = arr[o + 3 + k];
          arr[o + 3 + k] = arr[o + 6 + k];
          arr[o + 6 + k] = t;
        }
  }
  return g;
}

export function merge(list: readonly BufferGeometry[]): BufferGeometry {
  let len = 0;
  for (const g of list) len += g.attributes.position.array.length;
  const pos = new Float32Array(len);
  const nrm = new Float32Array(len);
  let o = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, o);
    nrm.set(g.attributes.normal.array, o);
    o += g.attributes.position.array.length;
    g.dispose();
  }
  return geo(pos, nrm);
}

/** World-scale box projection, so cast grain has the same size everywhere. */
export function boxUV(g: BufferGeometry, scale = 2.1): BufferGeometry {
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
      uv[u++] = p[o + k + i] * scale;
      uv[u++] = p[o + k + j] * scale;
    }
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}
