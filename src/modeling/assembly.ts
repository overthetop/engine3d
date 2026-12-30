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

/** Unit vectors spread evenly in all directions. */
const DIRECTIONS = Array.from({ length: HULL_DIRECTIONS }, (_, i) => {
  const y = 1 - (i + 0.5) / (HULL_DIRECTIONS / 2);
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996; // golden angle
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}).flat();

/** Extreme surface points in many directions: a tight, cheap stand-in for framing. */
function hullPoints(part: Part): Vector3[] {
  const points = Array.from({ length: HULL_DIRECTIONS }, () => new Vector3());
  const reaches = new Float64Array(HULL_DIRECTIONS).fill(-Infinity);
  for (const mesh of part.meshes) {
    const p = mesh.geometry.getAttribute('position').array;
    for (const { elements: m } of placements(mesh)) {
      for (let j = 0; j < p.length; j += HULL_STEP * 3) {
        const x = m[0] * p[j] + m[4] * p[j + 1] + m[8] * p[j + 2] + m[12];
        const y = m[1] * p[j] + m[5] * p[j + 1] + m[9] * p[j + 2] + m[13];
        const z = m[2] * p[j] + m[6] * p[j + 1] + m[10] * p[j + 2] + m[14];
        for (let i = 0; i < HULL_DIRECTIONS; i++) {
          const reach = x * DIRECTIONS[i * 3] + y * DIRECTIONS[i * 3 + 1] + z * DIRECTIONS[i * 3 + 2];
          if (reach <= reaches[i]) continue;
          reaches[i] = reach;
          points[i].set(x, y, z);
        }
      }
    }
  }
  return points;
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
