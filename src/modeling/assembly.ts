import { Box3, Group, InstancedMesh, Matrix4, type Mesh, Sphere, Vector3 } from 'three';
import type { EngineDefinition, Pose } from '../engines/types';
import { Part } from './part';

/** Room around instanced pieces for the whole stroke and spread. */
const MOTION_MARGIN = 1.1;
const HULL_DIRECTIONS = 42;
/** Every how many vertices to look at one. */
const HULL_STEP = 7;

/** A built engine: every part in its seat, ready to be posed, exploded and drawn. */
export class Assembly {
  readonly root = new Group();
  readonly parts: readonly Part[];
  readonly pose: Pose;
  /** True once drawn, when everything has reached the graphics card. */
  warm = false;
  private readonly byId: ReadonlyMap<string, Part>;

  constructor(readonly engine: EngineDefinition) {
    const model = engine.createModel();
    this.root.name = engine.id;
    this.parts = engine.catalog.map((definition) => {
      const part = new Part(definition, engine);
      model.build[definition.id](part);
      part.finish();
      this.root.add(part.group);
      return part;
    });
    this.byId = new Map(this.parts.map((part) => [part.id, part]));
    this.pose = model.pose(this.byId);
    this.pose(0, 0);
    this.root.updateMatrixWorld(true);
    for (const part of this.parts) measure(part);
  }

  part(id: string): Part | undefined {
    return this.byId.get(id);
  }

  /** Bounds of the whole engine at an explode amount. */
  bounds(explode: number): Box3 {
    const all = new Box3();
    const offset = new Vector3();
    for (const part of this.parts) {
      const box = part.box.clone().translate(part.offset(explode, offset));
      const spread = Math.abs(part.lateral(explode, 1));
      box.min.x -= spread;
      box.max.x += spread;
      all.union(box);
    }
    return all;
  }
}

function measure(part: Part): void {
  part.box = new Box3().setFromObject(part.group);
  part.hull = hullPoints(part);
  for (const mesh of part.meshes) {
    if (mesh instanceof InstancedMesh) mesh.boundingSphere = boundsOfCopies(mesh, MOTION_MARGIN + part.bankShift);
  }
}

function boundsOfCopies(mesh: InstancedMesh, margin: number): Sphere {
  const all = new Sphere().makeEmpty();
  const copy = new Sphere();
  const matrix = new Matrix4();
  mesh.geometry.computeBoundingSphere();
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    if (mesh.geometry.boundingSphere) all.union(copy.copy(mesh.geometry.boundingSphere).applyMatrix4(matrix));
  }
  all.radius += margin;
  return all;
}

/** Extreme surface points in many directions: a tight, cheap stand-in for framing. */
function hullPoints(part: Part): Vector3[] {
  const extremes = Array.from({ length: HULL_DIRECTIONS }, (_, i) => {
    const y = 1 - (i + 0.5) / (HULL_DIRECTIONS / 2);
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996; // golden angle: evenly spread
    return { x: Math.cos(a) * r, y, z: Math.sin(a) * r, reach: -Infinity, point: new Vector3() };
  });
  const v = new Vector3();
  for (const mesh of part.meshes) {
    const position = mesh.geometry.getAttribute('position');
    for (const matrix of placements(mesh)) {
      for (let j = 0; j < position.count; j += HULL_STEP) {
        v.fromBufferAttribute(position, j).applyMatrix4(matrix);
        for (const extreme of extremes) {
          const reach = v.x * extreme.x + v.y * extreme.y + v.z * extreme.z;
          if (reach <= extreme.reach) continue;
          extreme.reach = reach;
          extreme.point.copy(v);
        }
      }
    }
  }
  return extremes.map(({ point }) => point);
}

/** Where a mesh, or each of its copies, is drawn. */
function placements(mesh: Mesh | InstancedMesh): Matrix4[] {
  if (!(mesh instanceof InstancedMesh)) return [mesh.matrixWorld];
  return Array.from({ length: mesh.count }, (_, i) => {
    const matrix = new Matrix4();
    mesh.getMatrixAt(i, matrix);
    return matrix.premultiply(mesh.matrixWorld);
  });
}
