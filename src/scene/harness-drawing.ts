import {
  Color,
  HalfFloatType,
  LinearSRGBColorSpace,
  Matrix4,
  NearestFilter,
  NoBlending,
  type Object3D,
  OrthographicCamera,
  type Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  type WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import type { Assembly } from '../modeling/assembly';
import type { Part } from '../modeling/part';
import type { Vec3 } from '../types';
import { toward } from './camera-rig';

export interface DrawingSize {
  /** In pixels of the page. */
  width: number;
  height: number;
  /** Pixels of the picture for each of them. */
  scale: number;
}

/** The harness in color over a line drawing of the engine. */
export interface HarnessDrawing {
  canvas: HTMLCanvasElement;
  /** Where a point of the assembled engine is in the drawing. */
  place: (point: Vec3) => { x: number; y: number };
}

const PAPER = '#f4f1e8';
const INK = '#3a4657';
const MARGIN = 1.06;

/** Direction and depth of every surface, from which the lines are found. */
const surfaces = new ShaderMaterial({
  blending: NoBlending,
  vertexShader: `
    varying vec3 vNormal;
    varying float vDepth;
    void main() {
      vec4 p = vec4(position, 1.0);
      vec3 n = normal;
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
        n = mat3(instanceMatrix) * n;
      #endif
      p = modelViewMatrix * p;
      vNormal = normalMatrix * n;
      vDepth = -p.z;
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `
    varying vec3 vNormal;
    varying float vDepth;
    void main() { gl_FragColor = vec4(normalize(vNormal), vDepth); }`,
});

const lines = new ShaderMaterial({
  depthTest: false,
  depthWrite: false,
  uniforms: {
    uSurfaces: { value: null },
    uStep: { value: new Vector2() },
    uPaper: { value: new Color().setStyle(PAPER, LinearSRGBColorSpace) },
    uInk: { value: new Color().setStyle(INK, LinearSRGBColorSpace) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D uSurfaces;
    uniform vec2 uStep;
    uniform vec3 uPaper, uInk;
    void main() {
      vec4 here = texture2D(uSurfaces, vUv);
      float bend = 0.0, jump = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 way = i < 2 ? vec2(float(i * 2 - 1), 0.0) : vec2(0.0, float(i * 2 - 5));
        vec4 next = texture2D(uSurfaces, vUv + way * uStep);
        bend = max(bend, 1.0 - dot(here.xyz, next.xyz));
        jump = max(jump, abs(here.a - next.a));
      }
      float solid = step(0.5, dot(here.xyz, here.xyz));
      float line = max(solid * smoothstep(0.12, 0.7, bend) * 0.5, smoothstep(0.06, 0.25, jump) * 0.85);
      float light = dot(here.xyz, normalize(vec3(-0.4, 0.75, 0.6))) * 0.5 + 0.5;
      float shade = solid * (0.04 + 0.2 * (1.0 - light));
      gl_FragColor = vec4(mix(uPaper, uInk, max(line, shade)), 1.0);
    }`,
});

/**
 * Draws the assembled engine on the renderer's own canvas and copies the picture.
 * Afterwards the renderer has another size, so the caller must set it up and draw again.
 */
export function drawHarness(
  { renderer, scene }: { renderer: WebGLRenderer; scene: Scene },
  assembly: Assembly,
  harness: Part,
  size: DrawingSize,
): HarnessDrawing {
  const [width, height] = [size.width, size.height].map((length) => Math.round(length * size.scale));
  const camera = frame(assembly, size.width / size.height);
  const target = new WebGLRenderTarget(width, height, {
    type: HalfFloatType,
    minFilter: NearestFilter,
    magFilter: NearestFilter,
  });
  const quad = new FullScreenQuad(lines);
  const { background } = scene;
  const shown = new Map<Object3D, boolean>();
  const show = (object: Object3D, visible: boolean) => {
    if (!shown.has(object)) shown.set(object, object.visible);
    object.visible = visible;
  };
  for (const object of scene.children) if (object !== assembly.root && !('isLight' in object)) show(object, false);
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);

  // The engine, as directions and depths, then as lines on paper
  scene.background = null;
  scene.overrideMaterial = surfaces;
  show(harness.group, false);
  renderer.setClearColor(0, 0);
  renderer.setRenderTarget(target);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  scene.overrideMaterial = null;
  lines.uniforms.uSurfaces.value = target.texture;
  lines.uniforms.uStep.value.set(0.5 * size.scale / width, 0.5 * size.scale / height); // prettier-ignore
  quad.render(renderer);

  // The harness in its own colors on top
  for (const part of assembly.parts) show(part.group, part === harness);
  const { ghost, highlight } = harness;
  harness.setGhost(0);
  harness.setHighlight(0);
  renderer.autoClear = false;
  renderer.clearDepth();
  renderer.render(scene, camera);
  renderer.autoClear = true;
  harness.setGhost(ghost);
  harness.setHighlight(highlight);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')?.drawImage(renderer.domElement, 0, 0);

  scene.background = background;
  for (const [object, visible] of shown) object.visible = visible;
  target.dispose();
  quad.dispose();
  const view = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const spot = new Vector3();
  return {
    canvas,
    place: (point) => {
      spot.set(...point).applyMatrix4(view);
      return { x: ((spot.x + 1) / 2) * size.width, y: ((1 - spot.y) / 2) * size.height };
    },
  };
}

/** A camera without perspective that just fits the assembled engine. */
function frame(assembly: Assembly, aspect: number): OrthographicCamera {
  const camera = new OrthographicCamera();
  camera.position.copy(toward(assembly.engine.wiring?.view ?? assembly.engine.view)).multiplyScalar(40);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const low = new Vector2(Infinity, Infinity);
  const high = new Vector2(-Infinity, -Infinity);
  const seen = new Vector3();
  for (const part of assembly.parts) {
    for (const point of part.hull) {
      seen.copy(point).applyMatrix4(camera.matrixWorldInverse);
      low.min(new Vector2(seen.x, seen.y));
      high.max(new Vector2(seen.x, seen.y));
    }
  }
  const middle = low.clone().add(high).divideScalar(2);
  const half = high.sub(low).multiplyScalar(MARGIN / 2);
  const reach = Math.max(half.y, half.x / aspect);
  camera.left = middle.x - reach * aspect;
  camera.right = middle.x + reach * aspect;
  camera.top = middle.y + reach;
  camera.bottom = middle.y - reach;
  camera.near = 1;
  camera.far = 80;
  camera.updateProjectionMatrix();
  return camera;
}
