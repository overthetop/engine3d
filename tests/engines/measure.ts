/* Measuring built geometry, so that the mechanics tests do not trust the formulas that made it. */
import { InstancedMesh, Matrix4, Mesh, type Object3D, Vector3 } from 'three';
import type { EngineDefinition } from '../../src/engines/types';
import { Assembly } from '../../src/modeling/assembly';
import type { Vec2 } from '../../src/types';

export const build = (engine: EngineDefinition): Assembly => new Assembly(engine);

const meshesOf = (assembly: Assembly, part: string) => assembly.part(part)?.meshes ?? [];

/** The repeated pieces of a part, in the order they were built. */
export function copies(assembly: Assembly, part: string): InstancedMesh[] {
  return meshesOf(assembly, part).filter((mesh) => mesh instanceof InstancedMesh);
}

/** The meshes of a part that are made of one finish. */
export function madeOf(assembly: Assembly, part: string, finish: string): Mesh[] {
  return meshesOf(assembly, part).filter((mesh) => mesh.name === finish);
}

export function matrixAt(mesh: InstancedMesh, i: number): Matrix4 {
  const matrix = new Matrix4();
  mesh.getMatrixAt(i, matrix);
  return matrix;
}

/** Every corner of a part's plain meshes in engine coordinates, as it is posed now. "group" picks one moving group. */
export function cornersOf(assembly: Assembly, part: string, group?: number): Vector3[] {
  const own = group === undefined ? undefined : movingGroups(assembly, part)[group];
  return meshesOf(assembly, part).flatMap((mesh) => {
    if (own && mesh.parent !== own) return [];
    mesh.updateWorldMatrix(true, false);
    const position = mesh.geometry.getAttribute('position');
    return Array.from({ length: position.count }, (_, i) =>
      new Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld),
    );
  });
}

/** Distance of a point from an axis along Z. */
export const fromAxis = ({ x, y }: Vector3, [cx, cy]: Vec2 = [0, 0]): number => Math.hypot(x - cx, y - cy);

/** Groups that turn or travel on their own, in the order they were built. */
export function movingGroups(assembly: Assembly, part: string): Object3D[] {
  return assembly.part(part)?.content.children.filter((child) => !(child instanceof Mesh)) ?? [];
}

/** Radius of a cam's surface in one direction at height z, between the two nearest vertices. */
export function radiusAt(cam: Mesh, angle: number, z: number, tolerance: number): number {
  const position = cam.geometry.getAttribute('position');
  let below = { t: -Infinity, r: 0 };
  let above = { t: Infinity, r: 0 };
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(position.getZ(i) - z) > tolerance) continue;
    const [x, y] = [position.getX(i), position.getY(i)];
    const turned = Math.atan2(y, x) - angle;
    const t = Math.atan2(Math.sin(turned), Math.cos(turned));
    const r = Math.hypot(x, y);
    if (t <= 0 && t > below.t - 1e-5) below = { t, r };
    if (t >= 0 && t < above.t + 1e-5) above = { t, r };
  }
  if (above.t - below.t < 1e-6) return below.r;
  return below.r + ((above.r - below.r) * -below.t) / (above.t - below.t);
}

/** Phases at which a height, sampled every degree, is at its top. */
export function peaks(heights: readonly number[]): number[] {
  const at = (i: number) => heights[(i + heights.length) % heights.length];
  const highest = Math.max(...heights);
  return heights.flatMap((height, i) =>
    height >= at(i - 1) && height > at(i + 1) && height > highest - 0.01 ? [i] : [],
  );
}
