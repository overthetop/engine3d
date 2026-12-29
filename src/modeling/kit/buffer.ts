/*
 * Working on raw geometry: merging, moving, smoothing and texture coordinates.
 * Every helper in this folder returns non-indexed geometry with position and normal, so any of them can be merged.
 */
import { BufferAttribute, BufferGeometry, Euler, Float32BufferAttribute, Matrix4 } from 'three';

export type Axis = 'x' | 'y' | 'z';

export function geo(pos: ArrayLike<number>, nrm: ArrayLike<number>): BufferGeometry {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nrm, 3));
  return g;
}

export function at(g: BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): BufferGeometry {
  if (rx || ry || rz) g.applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler(rx, ry, rz)));
  if (x || y || z) g.translate(x, y, z);
  return g;
}

export function axis(g: BufferGeometry, a: Axis): BufferGeometry {
  return a === 'x' ? g.rotateZ(-Math.PI / 2) : a === 'z' ? g.rotateX(Math.PI / 2) : g;
}

/** Exact spatial key: 17 bits per axis fits a double without collisions. */
export function pointKey(p: ArrayLike<number>, i: number): number {
  const q = (v: number) => Math.round((v + 8) * 8191.9);
  return (q(p[i]) * 131072 + q(p[i + 1])) * 131072 + q(p[i + 2]);
}

/** Smooth normals across shallow angles, keep hard edges crisp. */
export function crease(g: BufferGeometry, angle = 0.6): BufferGeometry {
  if (g.index) g = g.toNonIndexed();
  const p = g.attributes.position.array;
  const n = p.length / 3;
  const cos = Math.cos(angle);
  const fn = new Float32Array(p.length);
  const map = new Map<number, number[]>();
  for (let i = 0; i < n; i += 3) {
    const o = i * 3;
    const ax = p[o + 3] - p[o];
    const ay = p[o + 4] - p[o + 1];
    const az = p[o + 5] - p[o + 2];
    const bx = p[o + 6] - p[o];
    const by = p[o + 7] - p[o + 1];
    const bz = p[o + 8] - p[o + 2];
    const x = ay * bz - az * by;
    const y = az * bx - ax * bz;
    const z = ax * by - ay * bx;
    const l = Math.hypot(x, y, z) || 1;
    for (let k = 0; k < 3; k++) {
      fn[o + k * 3] = x / l;
      fn[o + k * 3 + 1] = y / l;
      fn[o + k * 3 + 2] = z / l;
    }
  }
  for (let i = 0; i < n; i++) {
    const k = pointKey(p, i * 3);
    const a = map.get(k);
    if (a) a.push(i);
    else map.set(k, [i]);
  }
  const out = new Float32Array(p.length);
  for (const list of map.values())
    for (const i of list) {
      let x = 0;
      let y = 0;
      let z = 0;
      const o = i * 3;
      for (const j of list) {
        const q = j * 3;
        if (fn[o] * fn[q] + fn[o + 1] * fn[q + 1] + fn[o + 2] * fn[q + 2] > cos) {
          x += fn[q];
          y += fn[q + 1];
          z += fn[q + 2];
        }
      }
      const l = Math.hypot(x, y, z) || 1;
      out[o] = x / l;
      out[o + 1] = y / l;
      out[o + 2] = z / l;
    }
  return geo(p, out);
}

/** Flip triangle winding where it disagrees with the supplied normals. */
export function faceOut(g: BufferGeometry): BufferGeometry {
  const p = g.attributes.position.array;
  const n = g.attributes.normal.array;
  for (let o = 0; o < p.length; o += 9) {
    const ax = p[o + 3] - p[o];
    const ay = p[o + 4] - p[o + 1];
    const az = p[o + 5] - p[o + 2];
    const bx = p[o + 6] - p[o];
    const by = p[o + 7] - p[o + 1];
    const bz = p[o + 8] - p[o + 2];
    if ((ay * bz - az * by) * n[o] + (az * bx - ax * bz) * n[o + 1] + (ax * by - ay * bx) * n[o + 2] < 0)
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
  for (let o = 0, u = 0; o < p.length; o += 9) {
    const ax = p[o + 3] - p[o];
    const ay = p[o + 4] - p[o + 1];
    const az = p[o + 5] - p[o + 2];
    const bx = p[o + 6] - p[o];
    const by = p[o + 7] - p[o + 1];
    const bz = p[o + 8] - p[o + 2];
    const x = Math.abs(ay * bz - az * by);
    const y = Math.abs(az * bx - ax * bz);
    const z = Math.abs(ax * by - ay * bx);
    const [i, j] = x >= y && x >= z ? [2, 1] : y >= z ? [0, 2] : [0, 1];
    for (let k = 0; k < 9; k += 3) {
      uv[u++] = p[o + k + i] * scale;
      uv[u++] = p[o + k + j] * scale;
    }
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}
