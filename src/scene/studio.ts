import {
  BackSide,
  type Box3,
  BufferAttribute,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  ShadowMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Vector2,
  Vector3,
  type WebGLRenderer,
} from 'three';
import { CONFIG } from '../config';
import type { EngineDefinition } from '../engines/types';
import { smooth } from '../math';
import { context2d } from '../modeling/canvas';
import { SHADING_LAYER } from '../modeling/part';

const KEY_LIGHT = new Vector3(5.2, 10.5, 6.6);
const BACKDROP = { width: 512, height: 288 };

/** Everything around the engine: reflections, lights, floor and background. */
export class Studio {
  private readonly key = new DirectionalLight(0xfff6ec, 2.6);
  private readonly floor = new Group();
  private readonly grid = createGrid();
  private readonly backdrops = new Map<string, CanvasTexture>();

  constructor(private readonly scene: Scene) {
    this.addLights();
    this.addFloor();
  }

  /** Reflections. Has to be repeated after the graphics context was lost. */
  buildEnvironment(renderer: WebGLRenderer): void {
    const room = createRoom();
    const generator = new PMREMGenerator(renderer);
    this.scene.environment?.dispose();
    this.scene.environment = generator.fromScene(room, 0.008).texture;
    generator.dispose();
    room.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      object.material.dispose();
    });
  }

  setBackdrop({ id, backdrop }: EngineDefinition): void {
    let texture = this.backdrops.get(id);
    if (!texture) this.backdrops.set(id, (texture = paintBackdrop(backdrop)));
    this.scene.background = texture;
  }

  /** Floor and shadow camera follow the lowest part and the overall size. */
  place(bounds: Box3, explode: number): void {
    const center = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    const { uLift, uFoot, uMid } = this.grid.material.uniforms;
    this.floor.position.y = bounds.min.y - 0.1;
    uLift.value = explode;
    uFoot.value.set(size.x * 0.36, size.z * 0.44);
    uMid.value.set(center.x, center.z);

    const reach = size.length() * 0.5 + 0.2;
    const { camera } = this.key.shadow;
    this.key.target.position.copy(center);
    this.key.position.copy(center).add(KEY_LIGHT);
    camera.left = camera.bottom = -reach;
    camera.right = camera.top = reach;
    camera.near = 1;
    camera.far = 13.5 + reach * 1.6;
    camera.updateProjectionMatrix();
  }

  private addLights(): void {
    const { key } = this;
    const rim = new DirectionalLight(0xffe0c2, 1.7);
    const fill = new DirectionalLight(0xccd9ee, 0.7);
    rim.position.set(-7, 5, -8);
    fill.position.set(-6, 2, 8);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(CONFIG.quality.shadowMap);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.018;
    key.shadow.radius = 3;
    for (const light of [key, rim, fill]) light.layers.enable(SHADING_LAYER);
    this.scene.add(key, key.target, rim, fill);
  }

  private addFloor(): void {
    const shadow = new Mesh(this.grid.geometry, new ShadowMaterial({ opacity: 0.6, depthWrite: false }));
    shadow.receiveShadow = true;
    shadow.position.y = -0.004;
    shadow.renderOrder = -2;
    this.grid.renderOrder = -1;
    this.floor.add(this.grid, shadow);
    this.scene.add(this.floor);
  }
}

interface Softbox {
  size: readonly [number, number];
  at: readonly [number, number, number];
  color: number;
  power: number;
}

/** Lamps of a photo studio. Large ones shape smooth surfaces, narrow ones draw long highlights on metal. */
const SOFTBOXES: readonly Softbox[] = [
  { size: [7, 5], at: [2.5, 9, 3], color: 0xfffaf2, power: 9 },
  { size: [4, 3], at: [-5, 9, -2], color: 0xe8f0ff, power: 6 },
  { size: [2.4, 7], at: [9, 4, 4], color: 0xfff0dc, power: 11 },
  { size: [0.5, 8], at: [7, 3.6, 7.5], color: 0xffffff, power: 12 },
  { size: [1.6, 7], at: [-9, 3.6, 3.5], color: 0xe0eaff, power: 8 },
  { size: [3.4, 1.4], at: [-2, 5.2, 9], color: 0xffffff, power: 7 },
  { size: [10, 1.2], at: [0, 6, -9], color: 0xffe9d2, power: 11 },
  { size: [1, 7], at: [-6, 3, -8], color: 0xffe2c4, power: 10 },
];

/**
 * Brightness of the room by height, from -1 to 1: a floor lit in the middle, a dark horizon and a lighter wall above
 * it. Chrome shows these bands along every pipe.
 */
function wallShade(height: number): number {
  if (height < 0) return 0.012 + 0.6 * smooth(0.04, 0.62, -height);
  return 0.012 + 0.4 * smooth(0.06, 0.12, height) * (1 - 0.7 * smooth(0.15, 0.7, height));
}

/** A dim room around the lamps. The contrast between the two is what makes metal look like metal. */
function createRoom(): Scene {
  const room = new Scene();
  const walls = new SphereGeometry(16, 24, 96);
  const { position } = walls.attributes;
  const shades = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) {
    const height = position.getY(i) / 16;
    const shade = wallShade(height);
    shades.set([shade * 0.97, shade, shade * 1.05], i * 3);
  }
  walls.setAttribute('color', new BufferAttribute(shades, 3));
  room.add(new Mesh(walls, new MeshBasicMaterial({ vertexColors: true, side: BackSide })));
  for (const { size, at, color, power } of SOFTBOXES) {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide });
    const lamp = new Mesh(new PlaneGeometry(...size), material);
    lamp.position.set(...at);
    lamp.lookAt(0, 0, 0);
    room.add(lamp);
  }
  return room;
}

/** Grid lines that fade out, with a soft dark spot under the engine. */
function createGrid() {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uLift: { value: 0 }, uFoot: { value: new Vector2(1.5, 3.1) }, uMid: { value: new Vector2() } },
    vertexShader: `
      varying vec2 p;
      void main() {
        p = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec2 p;
      uniform float uLift;
      uniform vec2 uFoot, uMid;
      float grid(float s, float w) {
        vec2 q = p / s, d = fwidth(q);
        vec2 a = abs(fract(q - 0.5) - 0.5) / d;
        float l = 1.0 - min(min(a.x, a.y) / w, 1.0);
        return l * clamp(1.4 - max(d.x, d.y) * 3.0, 0.0, 1.0);
      }
      void main() {
        float r = length(p), fade = exp(-r * r / 95.0);
        float lines = grid(0.5, 1.0) * 0.12 + grid(2.5, 1.2) * 0.27;
        float blob = exp(-dot((p - uMid) / uFoot, (p - uMid) / uFoot)) * mix(0.72, 0.4, uLift);
        vec3 c = vec3(0.46, 0.60, 0.78);
        // The lamps light the floor around the engine, so that its shadow shows
        float pool = 0.17 * exp(-dot(p - uMid, p - uMid) / 38.0), a = lines * fade;
        float light = a + pool * (1.0 - a);
        float o = blob + light * (1.0 - blob);
        gl_FragColor = vec4(c * light * (1.0 - blob) / max(o, 1e-4), o);
      }`,
  });
  return new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), material);
}

function paintBackdrop({ inner, mid, outer }: EngineDefinition['backdrop']): CanvasTexture {
  const { width, height } = BACKDROP;
  const context = context2d(width, height);
  const gradient = context.createRadialGradient(256, 122, 0, 256, 140, 330);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.45, mid);
  gradient.addColorStop(1, outer);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  // Dither hides banding
  const image = context.getImageData(0, 0, width, height);
  for (let i = 0; i < image.data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 2.4;
    for (const channel of [0, 1, 2]) image.data[i + channel] += noise;
  }
  context.putImageData(image, 0, 0);
  const texture = new CanvasTexture(context.canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
