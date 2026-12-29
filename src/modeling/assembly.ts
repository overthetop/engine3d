import { Box3, Group, InstancedMesh, Matrix4, Sphere, Vector3 } from 'three';
import type { EngineDefinition, Pose } from '../engines/types';
import { Part } from './part';

/** Room around instanced pieces for the whole stroke and spread. */
const MOTION_MARGIN = 1.1;
const HULL_DIRECTIONS = 42;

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
  const matrix = new Matrix4();
  const sphere = new Sphere();
  for (const mesh of part.meshes) {
    if (!(mesh instanceof InstancedMesh)) continue;
    mesh.geometry.computeBoundingSphere();
    const single = mesh.geometry.boundingSphere;
    const all = new Sphere().makeEmpty();
    for (let i = 0; single && i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix);
      all.union(sphere.copy(single).applyMatrix4(matrix));
    }
    all.radius += MOTION_MARGIN + part.bankShift;
    mesh.boundingSphere = all;
  }
}

/** Extreme surface points in many directions: a tight, cheap stand-in for framing. */
function hullPoints(part: Part): Vector3[] {
  const directions = Array.from({ length: HULL_DIRECTIONS }, (_, i) => {
    const y = 1 - (i + 0.5) / (HULL_DIRECTIONS / 2);
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996; // golden angle: evenly spread
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const best = directions.map(() => -Infinity);
  const points = directions.map(() => new Vector3());
  const matrix = new Matrix4();
  const v = new Vector3();
  for (const mesh of part.meshes) {
    const position = mesh.geometry.getAttribute('position');
    const copies = mesh instanceof InstancedMesh ? mesh.count : 1;
    for (let i = 0; i < copies; i++) {
      if (mesh instanceof InstancedMesh) {
        mesh.getMatrixAt(i, matrix);
        matrix.premultiply(mesh.matrixWorld);
      } else matrix.copy(mesh.matrixWorld);
      for (let j = 0; j < position.count; j += 7) {
        v.fromBufferAttribute(position, j).applyMatrix4(matrix);
        for (let n = 0; n < directions.length; n++) {
          const [x, y, z] = directions[n];
          const reach = v.x * x + v.y * y + v.z * z;
          if (reach > best[n]) {
            best[n] = reach;
            points[n].copy(v);
          }
        }
      }
    }
  }
  return points;
}
