/* Round and lofted solids. */
import { type BufferGeometry, CatmullRomCurve3, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import type { Vec2, Vec3 } from '../../types';
import { type Axis, axis as turn, faceOut, geo } from './buffer';

export interface LoftRing {
  y: number;
  w: number;
  d: number;
  /** Corner radius. */
  r: number;
  x?: number;
  z?: number;
}

/** x, z, and the outline's outward direction there. */
type OutlinePoint = readonly [x: number, z: number, nx: number, nz: number];

export interface LoftOptions {
  capTop?: boolean;
  capBottom?: boolean;
  /** Segments per rounded corner. */
  seg?: number;
}

/** Revolve [r, y] points around Y. Profile runs bottom, outward, up, back in. */
export function lathe(pts: readonly Vec2[], seg = 32, axis: Axis = 'y'): BufferGeometry {
  pts = pts.filter(([r, y], i) => !i || r !== pts[i - 1][0] || y !== pts[i - 1][1]); // a chamfer of 0 adds nothing
  const m = pts.length - 1;
  const N: Vec2[] = [];
  for (let i = 0; i < m; i++) {
    const dr = pts[i + 1][0] - pts[i][0];
    const dy = pts[i + 1][1] - pts[i][1];
    const l = Math.hypot(dr, dy) || 1;
    N.push([dy / l, -dr / l]);
  }
  const blend = (a: Vec2, b?: Vec2): Vec2 => {
    if (!b || a[0] * b[0] + a[1] * b[1] < 0.8) return a;
    const x = a[0] + b[0];
    const y = a[1] + b[1];
    const l = Math.hypot(x, y);
    return [x / l, y / l];
  };
  const pos: number[] = [];
  const nrm: number[] = [];
  for (let i = 0; i < m; i++) {
    const [r0, y0] = pts[i];
    const [r1, y1] = pts[i + 1];
    const n0 = blend(N[i], N[i - 1]);
    const n1 = blend(N[i], N[i + 1]);
    for (let s = 0; s < seg; s++) {
      const a = (s / seg) * Math.PI * 2;
      const b = (((s + 1) % seg) / seg) * Math.PI * 2;
      const sa = Math.sin(a);
      const ca = Math.cos(a);
      const sb = Math.sin(b);
      const cb = Math.cos(b);
      const v = (r: number, y: number, S: number, C: number, n: Vec2) => {
        pos.push(r * S, y, r * C);
        nrm.push(n[0] * S, n[1], n[0] * C);
      };
      if (r0 > 1e-6) {
        v(r0, y0, sa, ca, n0);
        v(r0, y0, sb, cb, n0);
        v(r1, y1, sb, cb, n1);
      }
      if (r1 > 1e-6) {
        v(r0, y0, sa, ca, n0);
        v(r1, y1, sb, cb, n1);
        v(r1, y1, sa, ca, n1);
      }
    }
  }
  return turn(geo(pos, nrm), axis);
}

/** Solid cylinder with chamfered rims, centerd on the origin. */
export function cyl(
  r: number,
  h: number,
  axis: Axis = 'y',
  seg = 28,
  c = Math.min(0.014, r * 0.2, h * 0.25),
): BufferGeometry {
  return lathe(
    [
      [0, -h / 2],
      [r - c, -h / 2],
      [r, -h / 2 + c],
      [r, h / 2 - c],
      [r - c, h / 2],
      [0, h / 2],
    ],
    seg,
    axis,
  );
}

export function ring(
  ri: number,
  ro: number,
  h: number,
  axis: Axis = 'y',
  seg = 40,
  c = Math.min(0.01, (ro - ri) * 0.25, h * 0.25),
): BufferGeometry {
  return lathe(
    [
      [ri, -h / 2],
      [ro - c, -h / 2],
      [ro, -h / 2 + c],
      [ro, h / 2 - c],
      [ro - c, h / 2],
      [ri, h / 2],
      [ri, -h / 2],
    ],
    seg,
    axis,
  );
}

export function torus(R: number, r: number, axis: Axis = 'y', seg = 40, rad = 10): BufferGeometry {
  return turn(new TorusGeometry(R, r, rad, seg).toNonIndexed().rotateX(Math.PI / 2), axis);
}

export function tube(pts: readonly Vec3[], r: number, seg = 40, rad = 12, tension = 0.5): BufferGeometry {
  const c = new CatmullRomCurve3(
    pts.map((p) => new Vector3(...p)),
    false,
    'catmullrom',
    tension,
  );
  return new TubeGeometry(c, seg, r, rad, false).toNonIndexed();
}

/** Stack of rounded rectangles {y, w, d, r, x, z}; closed by flat caps. */
export function loft(
  rings: readonly LoftRing[],
  { capTop = true, capBottom = true, seg = 5 }: LoftOptions = {},
): BufferGeometry {
  const perim = ({ w, d, r, x = 0, z = 0 }: LoftRing) => {
    const out: OutlinePoint[] = [];
    const cs = [
      [1, 1, 0],
      [1, -1, 1],
      [-1, -1, 2],
      [-1, 1, 3],
    ];
    for (const [sx, sz, q] of cs)
      for (let i = 0; i <= seg; i++) {
        const a = ((q + i / seg) * Math.PI) / 2;
        const nx = Math.sin(a);
        const nz = Math.cos(a);
        out.push([x + sx * (w / 2 - r) + nx * r, z + sz * (d / 2 - r) + nz * r, nx, nz]);
      }
    return out;
  };
  const R = rings.map(perim);
  const pos: number[] = [];
  const nrm: number[] = [];
  const n = R[0].length;
  const norm = (a: OutlinePoint, b: OutlinePoint, ya: number, yb: number): Vec3 => {
    // perpendicular to both the outline tangent and the wall slope
    const ux = b[0] - a[0];
    const uy = yb - ya;
    const uz = b[1] - a[1];
    const tx = a[3];
    const tz = -a[2];
    const x = -tz * uy;
    const y = tz * ux - tx * uz;
    const z = tx * uy;
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  };
  for (let k = 0; k < rings.length - 1; k++) {
    const ya = rings[k].y;
    const yb = rings[k + 1].y;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = R[k][i];
      const b = R[k][j];
      const c = R[k + 1][j];
      const d = R[k + 1][i];
      const ni = norm(a, d, ya, yb);
      const nj = norm(b, c, ya, yb);
      pos.push(a[0], ya, a[1], b[0], ya, b[1], c[0], yb, c[1], a[0], ya, a[1], c[0], yb, c[1], d[0], yb, d[1]);
      nrm.push(...ni, ...nj, ...nj, ...ni, ...nj, ...ni);
    }
  }
  const cap = (P: readonly OutlinePoint[], y: number, s: number) => {
    for (let i = 1; i < n - 1; i++) {
      const [b, c] = s > 0 ? [P[i], P[i + 1]] : [P[i + 1], P[i]];
      pos.push(P[0][0], y, P[0][1], b[0], y, b[1], c[0], y, c[1]);
      nrm.push(0, s, 0, 0, s, 0, 0, s, 0);
    }
  };
  if (capBottom) cap(R[0], rings[0].y, -1);
  if (capTop) cap(R[R.length - 1], rings[rings.length - 1].y, 1);
  return geo(pos, nrm);
}

/** Turbo scroll in the YZ plane around an X shaft, ending in a +Z outlet. */
export function volute(r0: number, tMin: number, tMax: number, out: number, seg = 56, rad = 14): BufferGeometry {
  const F = [];
  for (let i = 0; i <= seg; i++) {
    const f = i / seg;
    const a = (0.06 + 0.94 * f) * Math.PI * 2;
    const t = tMin + (tMax - tMin) * f;
    const R = r0 + t * 0.85;
    F.push([0, Math.cos(a) * R, Math.sin(a) * R, Math.cos(a), Math.sin(a), t]);
  }
  const e = F[seg];
  F.push([0, e[1], e[2] + out, 1, 0, tMax]);
  const pos: number[] = [];
  const nrm: number[] = [];
  const pt = (f: readonly number[], k: number) => {
    const b = ((k % rad) / rad) * Math.PI * 2;
    const c = Math.cos(b);
    const s = Math.sin(b);
    return [
      [s * f[5], f[1] + c * f[3] * f[5], f[2] + c * f[4] * f[5]],
      [s, c * f[3], c * f[4]],
    ];
  };
  for (let i = 0; i < F.length - 1; i++)
    for (let k = 0; k < rad; k++) {
      const a = pt(F[i], k);
      const b = pt(F[i], k + 1);
      const c = pt(F[i + 1], k + 1);
      const d = pt(F[i + 1], k);
      for (const v of [a, b, c, a, c, d]) {
        pos.push(...v[0]);
        nrm.push(...v[1]);
      }
    }
  return faceOut(geo(pos, nrm));
}
