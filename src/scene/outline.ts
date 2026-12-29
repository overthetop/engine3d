import {
  BackSide,
  BufferAttribute,
  type BufferGeometry,
  Color,
  InstancedMesh,
  Mesh,
  type Object3D,
  ShaderMaterial,
  Vector2,
} from 'three';
import { pointKey } from '../modeling/kit/buffer';
import type { Part } from '../modeling/part';

const WHITE = new Color(0xffffff);

/** Outline around one part: its own geometry drawn once more, inside out and a little larger. */
export class Outline {
  private readonly shells = new Map<Part, readonly Object3D[]>();
  private readonly material = new ShaderMaterial({
    side: BackSide,
    uniforms: { uRes: { value: new Vector2() }, uPx: { value: 2.2 }, uCol: { value: new Color() } },
    vertexShader: `
      attribute vec3 aSmooth;
      uniform vec2 uRes;
      uniform float uPx;
      void main() {
        mat4 m = modelViewMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec4 c = projectionMatrix * m * vec4(position, 1.0);
        vec2 d = (projectionMatrix * vec4(mat3(m) * aSmooth, 0.0)).xy;
        float l = length(d);
        if (l > 1e-5) c.xy += d / l * uPx * 2.0 / uRes * c.w;
        gl_Position = c;
      }`,
    fragmentShader: 'uniform vec3 uCol; void main() { gl_FragColor = vec4(uCol, 1.0); }',
  });
  private part: Part | null = null;

  resize(width: number, height: number): void {
    this.material.uniforms.uRes.value.set(width, height);
  }

  show(part: Part | null, accent: number): void {
    this.setVisible(false);
    this.part = part;
    this.material.uniforms.uCol.value.set(accent).lerp(WHITE, 0.15);
    if (part && !this.shells.has(part))
      this.shells.set(
        part,
        part.meshes.map((mesh) => this.createShell(mesh)),
      );
  }

  /** Glass parts have no outline. Call before drawing. */
  update(): void {
    this.setVisible(this.part !== null && this.part.ghost < 0.3);
  }

  private setVisible(visible: boolean): void {
    for (const shell of (this.part && this.shells.get(this.part)) ?? []) shell.visible = visible;
  }

  private createShell(source: Mesh | InstancedMesh): Object3D {
    const { geometry } = source;
    if (!geometry.hasAttribute('aSmooth')) addSmoothNormals(geometry);
    let shell: Mesh;
    if (source instanceof InstancedMesh) {
      const copies = new InstancedMesh(geometry, this.material, 0);
      copies.instanceMatrix = source.instanceMatrix; // shared, so that the outline moves along
      copies.count = source.count;
      copies.boundingSphere = source.boundingSphere;
      shell = copies;
    } else shell = new Mesh(geometry, this.material);
    source.add(shell);
    return shell;
  }
}

/** One normal per position, so that the outline has no gaps at sharp edges. */
function addSmoothNormals(geometry: BufferGeometry): void {
  const position = geometry.getAttribute('position').array;
  const normal = geometry.getAttribute('normal').array;
  const smooth = new Float32Array(position.length);
  const sums = new Map<number, [number, number, number]>();
  const sumAt = Array.from({ length: position.length / 3 }, (_, i) => {
    const key = pointKey(position, i * 3);
    let sum = sums.get(key);
    if (!sum) sums.set(key, (sum = [0, 0, 0]));
    for (const axis of [0, 1, 2]) sum[axis] += normal[i * 3 + axis];
    return sum;
  });
  sumAt.forEach((sum, i) => smooth.set(sum, i * 3));
  geometry.setAttribute('aSmooth', new BufferAttribute(smooth, 3));
}
