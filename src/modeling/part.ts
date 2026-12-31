import {
  type Box3,
  BufferAttribute,
  type BufferGeometry,
  Color,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Mesh,
  type MeshStandardMaterial,
  type Object3D,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from 'three';
import { RAD } from '../math';
import type { Vec3 } from '../types';
import type { PartDefinition, Subsystem } from './definition';
import { type Finish, FINISH_IDS, isBrushed, NO_SHADOW, OWN_MESH } from './finishes';
import * as Kit from './kit';
import { type LabelOptions, labelTexture } from './label';
import { TURNED } from './material-shader';
import { finishMaterial, mixedMaterial, type PartUniforms } from './materials';

/** Camera layer of everything that takes part in contact shading. */
export const SHADING_LAYER = 1;

type Geometries = Partial<Record<Finish, BufferGeometry[]>>;
type PartMesh = Mesh<BufferGeometry, MeshStandardMaterial>;
export type PartInstances = InstancedMesh<BufferGeometry, MeshStandardMaterial>;

interface MeshInfo {
  part: Part;
  casts: boolean;
}
const meshInfo = new WeakMap<Object3D, MeshInfo>();

/** The part a mesh belongs to. */
export const partOf = (object: Object3D): Part | undefined => meshInfo.get(object)?.part;

export interface PartOptions {
  accent: number;
  /** See EngineDefinition.bankDeg. */
  bankDeg?: number;
}

/**
 * One part of an engine: its geometry, its materials, and where it goes when exploded.
 * Geometry is written in engine coordinates; the part takes care of the pivot.
 */
export class Part {
  readonly id: string;
  readonly subsystem: Subsystem;
  readonly group = new Group();
  /** Holds the geometry and cancels the pivot, so that builders can use engine coordinates. */
  readonly content = new Group();
  /** One group per cylinder bank, tilted with it, or one per side. The first is on the +X side. */
  readonly banks: readonly Group[];
  /** Points that name labels and guide lines attach to. Every part needs at least one. */
  readonly anchors: Vec3[] = [];
  readonly meshes: (PartMesh | PartInstances)[] = [];
  /** Pieces deep inside a visible part. Like internal parts, they are not drawn while the engine is closed. */
  readonly hidden: Object3D[] = [];
  readonly materials: MeshStandardMaterial[] = [];
  readonly uniforms: PartUniforms;

  readonly assembledPos: Vector3;
  readonly assembledQuat = new Quaternion();
  readonly explodeVector: Vector3;
  readonly explodeDistance: number;
  /** True if the halves on +X and -X travel apart. */
  readonly splits: boolean;
  /** Sideways travel of each bank or side. */
  readonly bankShift: number;

  /** Extent and surface points, assembled. Set by the assembly. */
  box!: Box3;
  hull: readonly Vector3[] = [];
  /** 0 is solid, 1 is glass. */
  ghost = 0;
  /** Strength of the highlight. */
  highlight = 0;

  private readonly byFinish = new Map<Finish, MeshStandardMaterial>();
  private mixed: MeshStandardMaterial | undefined;
  private statics: Geometries = {};
  private bankStatics: [Geometries, Geometries] = [{}, {}];
  private readonly queue = new Map<Object3D, { casting: Geometries; plain: Geometries }>();

  constructor(
    readonly definition: PartDefinition,
    { accent, bankDeg }: PartOptions,
  ) {
    const { direction, distance } = definition.explode;
    const { sides = false, bank = false } = definition;
    const tilt = sides ? Math.PI / 2 : bank && bankDeg ? bankDeg * RAD : 0;
    this.id = definition.id;
    this.subsystem = definition.subsystem;
    this.uniforms = {
      uGhost: { value: 0 },
      uGhostA: { value: 1 },
      uHi: { value: 0 },
      uHiCol: { value: new Color(accent) },
    };
    this.bankShift = distance * Math.sin(tilt);
    this.explodeDistance = sides ? 0 : distance * Math.cos(tilt);
    this.splits = sides || bank;
    this.explodeVector = new Vector3(...direction).normalize();
    this.assembledPos = new Vector3(...definition.pivot);
    this.group.name = definition.id;
    this.group.position.copy(this.assembledPos);
    this.content.position.copy(this.assembledPos).negate();
    this.group.add(this.content);
    const lean = sides ? 0 : bankDeg;
    this.banks = lean === undefined ? [] : [-1, 1].map((turn) => this.createBank(turn * lean * RAD));
  }

  /** Static geometry. Use this by default: all finishes of a part merge into at most two meshes. */
  add(finish: Finish, ...geometry: (BufferGeometry | BufferGeometry[])[]): void {
    (this.statics[finish] ??= []).push(...geometry.flat());
  }

  /** Static geometry that travels with one cylinder bank, or with one side. */
  addBank(bank: number, finish: Finish, ...geometry: (BufferGeometry | BufferGeometry[])[]): void {
    (this.bankStatics[bank][finish] ??= []).push(...geometry.flat());
  }

  /** Geometry inside a group that moves on its own. Also merged. */
  mesh(finish: Finish, geometry: readonly BufferGeometry[], parent: Object3D = this.content): void {
    if (OWN_MESH.has(finish)) {
      const mesh = new Mesh(texturedMerge(geometry), this.material(finish));
      mesh.name = finish;
      this.register(mesh, parent, !NO_SHADOW.has(finish));
      return;
    }
    let queued = this.queue.get(parent);
    if (!queued) this.queue.set(parent, (queued = { casting: {}, plain: {} }));
    const bin = NO_SHADOW.has(finish) && !this.definition.compact ? queued.plain : queued.casting;
    (bin[finish] ??= []).push(...geometry);
  }

  /** A group at a place, for pieces that turn or shift together. Hand it to mesh() as the parent. */
  addGroup(x = 0, y = 0, z = 0, parent: Object3D = this.content): Group {
    const group = new Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  }

  /** A group for pieces that nobody can see while the engine is closed. */
  addHidden(parent?: Object3D): Group {
    const group = this.addGroup(0, 0, 0, parent);
    this.hidden.push(group);
    return group;
  }

  /** Repeated pieces that move, such as pistons, valves and springs. */
  instanced(finish: Finish, geometry: readonly BufferGeometry[], count: number): PartInstances;
  instanced(finishes: Geometries, count: number): PartInstances;
  instanced(finishes: Finish | Geometries, second: readonly BufferGeometry[] | number, count = 0): PartInstances {
    const mesh =
      typeof finishes === 'string'
        ? new InstancedMesh(texturedMerge(second as readonly BufferGeometry[]), this.material(finishes), count)
        : new InstancedMesh(mixedGeometry(finishes), this.mixedMaterial(), second as number);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.register(mesh, this.content, typeof finishes !== 'string' || !NO_SHADOW.has(finishes));
    return mesh;
  }

  /** Printed or cast marking: text on a small plane. place is x, y, z and three rotations. */
  label(lines: string | readonly string[], w: number, h: number, place: readonly number[], options: LabelOptions = {}) {
    const material = this.ownMaterial('black');
    material.color.set(0xffffff);
    material.map = labelTexture(typeof lines === 'string' ? [lines] : lines, w / h, options);
    material.metalness = options.metalness ?? 0.7;
    material.roughness = options.roughness ?? 0.35;
    material.normalMap = material.roughnessMap = null;
    if (!options.background) material.alphaTest = 0.45;
    material.polygonOffset = true;
    material.polygonOffsetFactor = material.polygonOffsetUnits = -2;
    const [x, y, z, rx, ry, rz] = place;
    this.register(new Mesh(Kit.at(new PlaneGeometry(w, h), x, y, z, rx, ry, rz), material), this.content, false);
  }

  /** A material that no other mesh shares, to be customized by the caller. */
  ownMaterial(finish: Finish): MeshStandardMaterial {
    const material = finishMaterial(finish, this.uniforms);
    this.materials.push(material);
    return material;
  }

  register(mesh: PartMesh | PartInstances, parent: Object3D = this.content, wanted = true): void {
    const casts = wanted && !this.definition.shadowless;
    mesh.receiveShadow = true;
    mesh.castShadow = casts;
    if (casts) mesh.layers.enable(SHADING_LAYER);
    meshInfo.set(mesh, { part: this, casts });
    this.meshes.push(mesh);
    parent.add(mesh);
  }

  /** Merge everything queued by the builder into as few meshes as possible. */
  finish(): void {
    this.queueAll(this.statics, this.content);
    this.bankStatics.forEach((bins, i) => this.queueAll(bins, this.banks[i]));
    for (const [parent, { casting, plain }] of this.queue) {
      for (const bins of [casting, plain]) {
        if (Object.keys(bins).length === 0) continue;
        this.register(new Mesh(mixedGeometry(bins), this.mixedMaterial()), parent, bins === casting);
      }
    }
    this.queue.clear();
    this.statics = {};
    this.bankStatics = [{}, {}];
  }

  /** 0 to 1 along this part's own travel, for the engine's explode amount. */
  travel(explode: number): number {
    const { stage } = this.definition.explode;
    return Math.max(0, (explode - stage) / (1 - stage));
  }

  /** Sideways part of the travel for a cylinder bank or a side: side is +1, -1 or 0. */
  lateral(explode: number, side: number): number {
    return this.bankShift * this.travel(explode) * side;
  }

  /** Offset from the assembled seat. Always computed from the explode amount, so nothing can drift. */
  offset(explode: number, out: Vector3, side = 0): Vector3 {
    out.copy(this.explodeVector).multiplyScalar(this.explodeDistance * this.travel(explode));
    out.x += this.lateral(explode, side);
    return out;
  }

  /** Which bank or side a point belongs to, for parts that split. */
  side(x: number): number {
    return this.splits ? Math.sign(x) : 0;
  }

  /** Glass parts blend with what is behind them, and stop casting shadows. */
  setGhost(ghost: number): void {
    this.ghost = this.uniforms.uGhost.value = ghost;
    for (const material of this.materials) {
      material.transparent = ghost > 0;
      material.depthWrite = ghost < 0.5;
    }
    for (const mesh of this.meshes) {
      const casts = meshInfo.get(mesh)?.casts === true;
      mesh.castShadow = casts && ghost < 0.5;
      if (casts && ghost < 0.02) mesh.layers.enable(SHADING_LAYER);
      else mesh.layers.disable(SHADING_LAYER);
    }
  }

  setHighlight(strength: number): void {
    this.highlight = this.uniforms.uHi.value = strength;
  }

  private createBank(tilt: number): Group {
    const bank = this.addGroup();
    bank.rotation.z = tilt;
    return bank;
  }

  private queueAll(bins: Geometries, parent: Object3D): void {
    for (const [finish, geometry] of Object.entries(bins)) this.mesh(finish as Finish, geometry, parent);
  }

  private material(finish: Finish): MeshStandardMaterial {
    let material = this.byFinish.get(finish);
    if (!material) this.byFinish.set(finish, (material = this.ownMaterial(finish)));
    return material;
  }

  private mixedMaterial(): MeshStandardMaterial {
    if (!this.mixed) this.materials.push((this.mixed = mixedMaterial(this.uniforms)));
    return this.mixed;
  }
}

const texturedMerge = (geometry: readonly BufferGeometry[]) => Kit.boxUV(Kit.merge(geometry));

/** Merge several finishes into one geometry; each vertex keeps the number of its finish. */
function mixedGeometry(bins: Geometries): BufferGeometry {
  const runs = Object.entries(bins).flatMap(([finish, list]) =>
    list.map((geometry) => ({ geometry, index: FINISH_IDS.indexOf(finish as Finish), count: vertexCount(geometry) })),
  );
  const keys = new Uint8Array(runs.reduce((sum, { count }) => sum + count, 0));
  let offset = 0;
  for (const { index, count } of runs) keys.fill(index, offset, (offset += count));
  const turned = runs.map(({ geometry, index }) => (isBrushed(FINISH_IDS[index]) ? Kit.turnedAround(geometry) : null));
  const merged = texturedMerge(runs.map(({ geometry }) => geometry));
  offset = 0;
  for (const [i, { count }] of runs.entries()) {
    const spin = turned[i];
    if (spin) for (const corner of Kit.turnedUV(merged, spin, offset, offset + count)) keys[corner] += TURNED;
    offset += count;
  }
  merged.setAttribute('fxKey', new BufferAttribute(keys, 1));
  return merged;
}

const vertexCount = (geometry: BufferGeometry) => geometry.getAttribute('position').count;
