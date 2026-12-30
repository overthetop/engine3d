/* Cables and the conduit around them. */
import { type BufferGeometry, CatmullRomCurve3, Vector3 } from 'three';
import type { Vec3 } from '../../types';
import { geo } from './buffer';

export const curveThrough = (points: readonly Vec3[]): CatmullRomCurve3 =>
  new CatmullRomCurve3(
    points.map((point) => new Vector3(...point)),
    false,
    'catmullrom',
    0.5,
  );

/** Ribbed conduit along a path. Each rib is a ridge with two slopes, shaded flat so that it shows. */
export function conduit(points: readonly Vec3[], r: number, pitch: number, sides = 8): BufferGeometry {
  const curve = curveThrough(points);
  const rings = Math.max(2, Math.round(curve.getLength() / pitch) * 2);
  const { normals, binormals, tangents } = curve.computeFrenetFrames(rings, false);
  const centers = curve.getSpacedPoints(rings);
  const pos: number[] = [];
  const nrm: number[] = [];
  /** One corner of a ring. "lean" tilts its normal along the conduit. */
  const corner = (ring: number, side: number, lean: number) => {
    const a = ((side % sides) / sides) * Math.PI * 2;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const radius = ring % 2 ? r * 0.8 : r;
    const [n, b, t, center] = [normals[ring], binormals[ring], tangents[ring], centers[ring]];
    const [x, y, z] = [n.x * c + b.x * s, n.y * c + b.y * s, n.z * c + b.z * s];
    pos.push(center.x + x * radius, center.y + y * radius, center.z + z * radius);
    nrm.push(x * 0.8 + t.x * lean, y * 0.8 + t.y * lean, z * 0.8 + t.z * lean);
  };
  for (let i = 0; i < rings; i++) {
    const lean = i % 2 ? -0.6 : 0.6;
    for (let k = 0; k < sides; k++) {
      corner(i, k, lean);
      corner(i, k + 1, lean);
      corner(i + 1, k + 1, lean);
      corner(i, k, lean);
      corner(i + 1, k + 1, lean);
      corner(i + 1, k, lean);
    }
  }
  return geo(pos, nrm);
}
