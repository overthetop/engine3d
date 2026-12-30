/* Distance of points from the surface of an engine, to see whether cables stay clear of it and sensors touch it. */
import { InstancedMesh, Matrix4, Triangle, Vector3 } from 'three';
import type { Assembly } from '../../src/modeling/assembly';
import { leadOf } from '../../src/modeling/harness/build';
import * as Kit from '../../src/modeling/kit';
import { HARNESS, type WiringDefinition } from '../../src/modeling/wiring';
import type { Vec3 } from '../../src/types';

const CELL = 0.15;
const key = (x: number, y: number, z: number) => (x + 512) * 1048576 + (y + 512) * 1024 + z + 512;
const cellOf = (value: number) => Math.floor(value / CELL);

/** The triangles of every part but the harness, sorted into boxes of space. */
export class Surface {
  private readonly corners: number[] = [];
  private readonly parts: string[] = [];
  private readonly cells = new Map<number, number[]>();

  constructor(assembly: Assembly) {
    assembly.root.updateMatrixWorld(true);
    const matrix = new Matrix4();
    for (const part of assembly.parts) {
      if (part.id === HARNESS) continue;
      for (const mesh of part.meshes) {
        const copies = mesh instanceof InstancedMesh ? mesh.count : 1;
        for (let i = 0; i < copies; i++) {
          if (mesh instanceof InstancedMesh) mesh.getMatrixAt(i, matrix);
          else matrix.identity();
          this.add(mesh.geometry.getAttribute('position').array, matrix.premultiply(mesh.matrixWorld), part.id);
        }
      }
    }
  }

  /** The nearest surface within one cell, or nothing. */
  nearest(point: Vector3): { distance: number; part: string } | null {
    let best: { distance: number; part: string } | null = null;
    const [a, b, c, closest] = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
    const triangle = new Triangle(a, b, c);
    const seen = new Set<number>();
    const [x, y, z] = [cellOf(point.x), cellOf(point.y), cellOf(point.z)];
    for (let i = 0; i < 27; i++) {
      const cell = this.cells.get(key(x + (i % 3) - 1, y + (Math.floor(i / 3) % 3) - 1, z + Math.floor(i / 9) - 1));
      for (const at of cell ?? []) {
        if (seen.has(at)) continue;
        seen.add(at);
        a.fromArray(this.corners, at * 9);
        b.fromArray(this.corners, at * 9 + 3);
        c.fromArray(this.corners, at * 9 + 6);
        const distance = triangle.closestPointToPoint(point, closest).distanceTo(point);
        if (distance < (best?.distance ?? CELL)) best = { distance, part: this.parts[at] };
      }
    }
    return best;
  }

  private add(positions: ArrayLike<number>, matrix: Matrix4, part: string): void {
    const corner = new Vector3();
    for (let i = 0; i < positions.length; i += 9) {
      const at = this.parts.length;
      const low = [Infinity, Infinity, Infinity];
      const high = [-Infinity, -Infinity, -Infinity];
      for (let k = 0; k < 3; k++) {
        corner.set(positions[i + k * 3], positions[i + k * 3 + 1], positions[i + k * 3 + 2]).applyMatrix4(matrix);
        corner.toArray().forEach((value, axis) => {
          this.corners.push(value);
          low[axis] = Math.min(low[axis], cellOf(value));
          high[axis] = Math.max(high[axis], cellOf(value));
        });
      }
      this.parts.push(part);
      for (let x = low[0]; x <= high[0]; x++)
        for (let y = low[1]; y <= high[1]; y++)
          for (let z = low[2]; z <= high[2]; z++) {
            const cell = this.cells.get(key(x, y, z));
            if (cell) cell.push(at);
            else this.cells.set(key(x, y, z), [at]);
          }
    }
  }
}

const words = (point: Vector3) => point.toArray().map((value) => value.toFixed(2)).join(', '); // prettier-ignore

/** Where cables pass through the engine, sensors float, or a cable does not reach the loom. */
export function harnessFaults(surface: Surface, { scale, runs, devices }: WiringDefinition): string[] {
  const faults: string[] = [];
  const follow = (name: string, path: readonly Vec3[], r: number, skip: number) => {
    const curve = Kit.curveThrough(path);
    const steps = Math.ceil(curve.getLength() / 0.03);
    for (const [i, point] of curve.getSpacedPoints(steps).entries()) {
      if (i * 0.03 < skip) continue;
      const near = surface.nearest(point);
      if (near && near.distance < r * 0.7) {
        faults.push(`${name} touches ${near.part} at ${words(point)} (${near.distance.toFixed(3)})`);
      }
    }
  };
  runs.forEach(({ path, r }, i) => follow(`run ${i}`, path, r, 0));
  const loom = runs.map(({ path }) => Kit.curveThrough(path).getSpacedPoints(200));
  for (const device of devices) {
    device.spots.forEach((spot, i) => {
      const name = `${device.id} ${i}`;
      const foot = surface.nearest(new Vector3(...spot.at));
      if (!foot || foot.distance > 0.06 * Math.max(scale, 0.5)) {
        faults.push(`${name} floats ${foot?.distance.toFixed(3) ?? 'freely'}`);
      }
      const lead = leadOf(device, spot, scale);
      if (!lead.length) return;
      follow(name, lead, 0.03 * scale, 0.1 * scale);
      const end = new Vector3(...lead[lead.length - 1]);
      const gap = Math.min(...loom.flat().map((point) => point.distanceTo(end)));
      if (gap > 0.08 * Math.max(scale, 0.5)) faults.push(`${name} ends ${gap.toFixed(2)} from the loom`);
    });
  }
  return faults;
}
