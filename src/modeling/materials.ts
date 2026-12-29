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
    128,
    noise(128, [
      [16, 16, 0.5],
      [32, 32, 0.8],
      [64, 64, 1],
    ]),
    0.55,
  );
  const brushed = normalTexture(
    128,
    noise(
      128,
      [
        [2, 64, 0.7],
        [5, 128, 1],
      ],
      91,
    ),
    0.5,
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
      uAOInv: { value: new Vector2(1, 1) },
      uAOOn: { value: 0 },
    },
  };
}

/** Color and metalness, then roughness, wear and signed normal strength (+ cast, - brushed). */
function paletteEntry(finish: FinishDefinition): [Vector4, Vector4] {
  const { r, g, b } = new Color(finish.color);
  const normal = (finish.grain ?? -(finish.brush ?? 0)) * NORMAL_STRENGTH;
  return [new Vector4(r, g, b, finish.metalness), new Vector4(finish.roughness, finish.wear ?? 0, normal, 0)];
}

export const sharedUniforms = (): SharedUniforms => resources().uniforms;

/** Material of a single finish. */
export function finishMaterial(finish: Finish, part: PartUniforms): MeshStandardMaterial {
  const { grain, brush, wear = 0, ...look }: FinishDefinition = FINISHES[finish];
  const material = create(look, wear, part);
  const strength = grain ?? brush;
  if (strength) {
    material.normalMap = grain ? resources().cast : resources().brushed;
    material.normalScale.setScalar(strength * NORMAL_STRENGTH);
  }
  return material;
}

/** Material for merged geometry, where each vertex carries the number of its finish. */
export function mixedMaterial(part: PartUniforms): MeshStandardMaterial {
  const material = create({}, 0, part);
  // Three.js reads this, but its types leave it out
  Object.assign(material, { defines: { STANDARD: '', FX_PAL: FINISH_IDS.length * 2 } });
  material.normalMap = resources().cast;
  return material;
}

function create(look: Partial<FinishDefinition>, wear: number, part: PartUniforms): MeshStandardMaterial {
  const material = new MeshStandardMaterial(look);
  const { uniforms } = resources();
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, part, uniforms, { uWear: { value: wear } });
    extendShader(shader);
  };
  material.customProgramCacheKey = () => 'engine-fx';
  return material;
}
