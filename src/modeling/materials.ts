import { Color, DataTexture, type IUniform, MeshStandardMaterial, type Texture, Vector2, Vector4 } from 'three';
import { type Finish, FINISH_IDS, type FinishDefinition, FINISHES } from './finishes';
import { extendShader } from './material-shader';
import { heightTexture, noise, normalTexture } from './noise';

/** Driven per part, so that ghosting and highlight need no recompile. */
export interface PartUniforms {
  uGhost: IUniform<number>;
  uGhostA: IUniform<number>;
  uHi: IUniform<number>;
  uHiCol: IUniform<Color>;
}

/** Used by every material on the page. */
export interface SharedUniforms {
  uPal: IUniform<Vector4[]>;
  uBrush: IUniform<Texture>;
  uWearMap: IUniform<Texture>;
  uAO: IUniform<Texture>;
  /** Repeats of the grain: large engines have finer grain for their size. */
  uGrain: IUniform<number>;
  uAOInv: IUniform<Vector2>;
  uAOOn: IUniform<number>;
}

interface Shared {
  cast: Texture;
  brushed: Texture;
  uniforms: SharedUniforms;
}

const NORMAL_STRENGTH = 0.3;
let shared: Shared | undefined;

/** Built on first use, once for all engines. */
function resources(): Shared {
  return (shared ??= createShared());
}

function createShared(): Shared {
  const cast = normalTexture(
    256,
    noise(256, [
      [40, 40, 0.5],
      [80, 80, 1],
      [128, 128, 0.8],
    ]),
    0.8,
  );
  const brushed = normalTexture(
    256,
    noise(
      256,
      [
        [3, 64, 0.4],
        [4, 128, 1],
        [2, 256, 0.8],
      ],
      91,
    ),
    0.6,
  );
  const wear = heightTexture(
    256,
    noise(
      256,
      [
        [4, 4, 1],
        [9, 9, 0.8],
        [23, 23, 0.5],
        [70, 70, 0.35],
      ],
      31,
    ),
  );
  const white = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;
  return {
    cast,
    brushed,
    uniforms: {
      uPal: { value: FINISH_IDS.flatMap((id) => paletteEntry(FINISHES[id])) },
      uBrush: { value: brushed },
      uWearMap: { value: wear },
      uAO: { value: white },
      uGrain: { value: 1 },
      uAOInv: { value: new Vector2(1, 1) },
      uAOOn: { value: 0 },
    },
  };
}

/** The three vectors of a finish, as the shader expects them. */
function paletteEntry(finish: FinishDefinition): [Vector4, Vector4, Vector4] {
  const { r, g, b } = new Color(finish.color);
  return [new Vector4(r, g, b, finish.metalness), ...surface(finish)];
}

function surface({ color, roughness, wear = 0, edges = 0, grain, brush = 0, patina }: FinishDefinition) {
  const { r, g, b } = new Color(patina?.color ?? color);
  const normal = (grain ?? -brush) * NORMAL_STRENGTH;
  return [new Vector4(roughness, wear, normal, edges), new Vector4(r, g, b, patina?.amount ?? 0)] as const;
}

export const sharedUniforms = (): SharedUniforms => resources().uniforms;

/** Material of a single finish. */
export function finishMaterial(finish: Finish, part: PartUniforms): MeshStandardMaterial {
  const definition: FinishDefinition = FINISHES[finish];
  const { color, metalness, roughness, emissive = 0, emissiveIntensity = 1 } = definition;
  const [fxB, fxC] = surface(definition);
  const material = new MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity });
  if (definition.grain ?? definition.brush) material.normalMap = resources().cast;
  return extend(material, { ...part, fxB: { value: fxB }, fxC: { value: fxC } });
}

/** Material for merged geometry, where each vertex carries the number of its finish. */
export function mixedMaterial(part: PartUniforms): MeshStandardMaterial {
  const material = new MeshStandardMaterial();
  // Three.js reads this, but its types leave it out
  Object.assign(material, { defines: { STANDARD: '', FX_PAL: FINISH_IDS.length * 3 } });
  material.normalMap = resources().cast;
  return extend(material, { ...part });
}

function extend(material: MeshStandardMaterial, own: Record<string, IUniform>): MeshStandardMaterial {
  const { uniforms } = resources();
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, own);
    extendShader(shader);
  };
  material.customProgramCacheKey = () => 'engine-fx';
  return material;
}
