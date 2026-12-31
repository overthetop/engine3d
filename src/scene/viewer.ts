import {
  ACESFilmicToneMapping,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CONFIG } from '../config';
import type { Assembly } from '../modeling/assembly';
import { sharedUniforms } from '../modeling/materials';
import { type Part, partOf } from '../modeling/part';
import { HARNESS } from '../modeling/wiring';
import type { MotionEffect, MotionState } from '../motion/types';
import type { Vec3 } from '../types';
import { CameraRig, type Inset } from './camera-rig';
import { ContactShading } from './contact-shading';
import { Cutaway } from './cutaway';
import { Explosion } from './explosion';
import type { Quality } from './governor';
import { drawHarness, type DrawingSize, type HarnessDrawing } from './harness-drawing';
import { Outline } from './outline';
import { Studio } from './studio';

/** Grain is no finer than this, or it would vanish from very large engines. */
const MAX_GRAIN = 4;

/** Owns the renderer and everything in the 3D scene. Knows nothing about the interface around it. */
export class Viewer {
  readonly renderer = createRenderer();
  readonly canvas = this.renderer.domElement;
  readonly scene = new Scene();
  readonly camera = createCamera();
  readonly controls = createControls(this.camera, this.canvas);
  readonly contact = new ContactShading(this.renderer);
  readonly studio = new Studio(this.scene);
  readonly outline = new Outline();
  readonly explosion: Explosion;
  readonly cutaway: Cutaway;
  readonly rig: CameraRig;
  width = 0;
  height = 0;
  /** Set when something that casts a shadow has moved. */
  shadowsDue = true;
  private effect: MotionEffect | undefined;
  private readonly ray = new Raycaster();
  private readonly pointer = new Vector2();
  private readonly point = new Vector3();
  private readonly offset = new Vector3();

  constructor(
    public assembly: Assembly,
    public pixelRatio: number,
  ) {
    this.renderer.setPixelRatio(pixelRatio);
    this.studio.buildEnvironment(this.renderer);
    this.explosion = new Explosion(assembly);
    this.cutaway = new Cutaway(assembly);
    this.rig = new CameraRig(this.camera, this.controls, assembly);
    this.scene.add(this.explosion.guides.lines);
    this.mount(assembly);
  }

  /** Put another engine on show, assembled. */
  show(assembly: Assembly): void {
    this.scene.remove(this.assembly.root);
    this.assembly = assembly;
    assembly.pose(0, 0);
    for (const part of assembly.parts) part.setHighlight(0);
    this.explosion.use(assembly);
    this.cutaway.use(assembly);
    this.rig.use(assembly);
    this.mount(assembly);
  }

  resize(width: number, height: number, inset: Inset): void {
    if (this.width !== width || this.height !== height) {
      this.width = width;
      this.height = height;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.applySize();
    }
    this.rig.layout(width, height, inset);
  }

  get quality(): Quality {
    return { pixelRatio: this.pixelRatio, contactShading: this.contact.on };
  }

  setQuality({ pixelRatio, contactShading }: Partial<Quality>): void {
    if (contactShading !== undefined) this.contact.on = contactShading;
    if (pixelRatio !== undefined) {
      this.pixelRatio = pixelRatio;
      this.renderer.setPixelRatio(pixelRatio);
      this.applySize();
    }
  }

  /** Move the floor and the shadows along with the exploded parts. */
  placeStudio(): void {
    const { value } = this.explosion;
    this.studio.place(this.assembly.bounds(value), value);
  }

  restore(): void {
    this.studio.buildEnvironment(this.renderer);
    this.shadowsDue = true;
  }

  /** The part at a point of the window. Sees through glass first. */
  pick(x: number, y: number): Part | null {
    const parts = this.assembly.parts.filter((part) => part.group.visible && this.cutaway.matches(part));
    this.scene.updateMatrixWorld();
    this.pointer.set((x / this.width) * 2 - 1, 1 - (y / this.height) * 2);
    this.ray.setFromCamera(this.pointer, this.camera);
    const hits = this.ray.intersectObjects(
      parts.flatMap((part) => part.meshes),
      false,
    );
    const found = hits.map((hit) => partOf(hit.object)).filter((part) => part !== undefined);
    return found.find((part) => part.ghost < 0.5) ?? found[0] ?? null;
  }

  /** Where a part's label should point to on the screen, or null if it is outside the free area. */
  labelPoint(part: Part, minX: number, anchor: Vec3 = part.anchors[0]): { x: number; y: number } | null {
    const { width, height, point } = this;
    const { right, top, bottom } = this.rig.inset;
    const { x, y } = this.project(part, anchor);
    const free = x > minX && x < width - right && y > top && y < height - bottom;
    return point.z < 1 && free ? { x, y } : null;
  }

  /** Where a point of a part is in the window, wherever the part has gone. Leaves the depth in this.point. */
  project(part: Part, [x, y, z]: Vec3): { x: number; y: number } {
    const offset = part.offset(this.explosion.value, this.offset, part.side(x));
    const point = this.point.set(x, y, z).add(offset).project(this.camera);
    return { x: ((point.x + 1) / 2) * this.width, y: ((1 - point.y) / 2) * this.height };
  }

  /** The harness on a line drawing of the engine. Call draw() next, because this uses the canvas for it. */
  drawHarness(size: DrawingSize): HarnessDrawing | null {
    const harness = this.assembly.part(HARNESS);
    if (!harness) return null;
    this.explosion.apply(0);
    const drawing = drawHarness(this, this.assembly, harness, size);
    this.explosion.apply();
    this.renderer.setPixelRatio(this.pixelRatio);
    this.applySize();
    return drawing;
  }

  draw(state: MotionState): void {
    this.effect?.update(state);
    this.outline.update();
    if (this.shadowsDue) this.renderer.shadowMap.needsUpdate = true;
    this.shadowsDue = false;
    this.renderer.info.reset(); // by hand, so that the counters include every pass
    this.contact.render(this.scene, this.camera);
    this.renderer.render(this.scene, this.camera);
    this.assembly.warm = true;
  }

  private mount(assembly: Assembly): void {
    if (this.effect) this.scene.remove(this.effect.object);
    this.effect?.dispose();
    this.effect = assembly.engine.motion.createEffect?.(assembly);
    if (this.effect) this.scene.add(this.effect.object);
    this.scene.add(assembly.root);
    this.studio.setBackdrop(assembly.engine);
    sharedUniforms().uGrain.value = Math.min(MAX_GRAIN, (assembly.engine.mmPerUnit ?? 100) / 100);
    this.placeStudio();
    this.shadowsDue = true;
  }

  private applySize(): void {
    this.renderer.setSize(this.width, this.height, false);
    this.contact.resize(this.width, this.height, this.pixelRatio);
    this.outline.resize(this.width, this.height);
  }
}

function createRenderer(): WebGLRenderer {
  const renderer = new WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;
  return renderer;
}

function createCamera(): PerspectiveCamera {
  const { fov, near, far } = CONFIG.camera;
  return new PerspectiveCamera(fov, 1, near, far);
}

function createControls(camera: PerspectiveCamera, canvas: HTMLCanvasElement): OrbitControls {
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.minDistance = CONFIG.camera.minDist;
  controls.maxDistance = CONFIG.camera.maxDist;
  controls.maxPolarAngle = Math.PI * 0.66;
  controls.rotateSpeed = 0.75;
  return controls;
}
