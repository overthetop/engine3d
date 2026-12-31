import type { WebGLProgramParametersWithUniforms } from 'three';

/** Added to the finish number of corners on faces that a lathe has cut, where the marks are circles. */
export const TURNED = 128;

/**
 * Extends the standard material. One program serves everything: ghosting, highlight, the finish palette of merged
 * meshes (FX_PAL), contact shading, and how a surface was made and used: grain or tool marks, stretched reflections
 * on brushed metal, patina, bare edges and dirt in corners.
 *
 * A finish is three vectors. fxA: color, metalness. fxB: roughness, wear, normal strength (+ cast, - brushed), edges.
 * fxC: color and amount of the patina.
 */
export function extendShader(s: WebGLProgramParametersWithUniforms): void {
  s.vertexShader = s.vertexShader.replace(
    'void main() {',
    `varying vec2 fxUv;
        #ifdef FX_PAL
          attribute float fxKey; uniform vec4 uPal[FX_PAL]; varying vec4 fxA, fxB, fxC; varying float fxTurned;
        #endif
        void main() { fxUv = uv;
        #ifdef FX_PAL
          fxTurned = step(${TURNED - 0.5}, fxKey);
          int fxI = int(fxKey - fxTurned * ${TURNED}.0 + 0.5) * 3; fxA = uPal[fxI]; fxB = uPal[fxI + 1]; fxC = uPal[fxI + 2];
        #endif
        `,
  );
  s.fragmentShader = s.fragmentShader
    .replace(
      'void main() {',
      `varying vec2 fxUv; uniform sampler2D uWearMap, uAO, uBrush; uniform vec2 uAOInv; uniform float uAOOn, uGrain, uGhost, uGhostA, uHi; uniform vec3 uHiCol;
          #ifdef FX_PAL
            varying vec4 fxA, fxB, fxC; varying float fxTurned;
          #else
            uniform vec4 fxB, fxC; const float fxTurned = 0.0;
          #endif
          ${STRETCHED}
          void main() {`,
    )
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
          float fxW = texture2D(uWearMap, fxUv * 0.31).r - 0.5, fxS = texture2D(uWearMap, fxUv * 1.7 + 0.37).r - 0.5;
          vec2 fxNear = mix(vec2(1.0, 0.0), texture2D(uAO, gl_FragCoord.xy * uAOInv).rg, uAOOn * (1.0 - uGhost));
          float fxAO = fxNear.r, fxEdge = fxB.w * smoothstep(0.2, 0.75, fxNear.g + fxS * 0.35);
          float fxMetal = metalness;
          #ifdef FX_PAL
            diffuseColor.rgb = fxA.rgb; fxMetal = fxA.a;
          #endif
          // Rust has ragged patches, and the colors of hot steel flow into each other
          float fxFlow = texture2D(uWearMap, fxUv * 0.13, 3.0).r - 0.5;
          float fxPatina = fxC.a * mix(smoothstep(-0.2, 0.3, fxW + fxS * 0.6), smoothstep(-0.25, 0.25, fxFlow), step(0.9, fxMetal));
          diffuseColor.rgb = mix(diffuseColor.rgb, fxC.rgb, fxPatina);
          diffuseColor.rgb *= 1.0 + fxB.y * (fxW * 0.15 + fxS * 0.12);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + 0.03, fxEdge);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.030, 0.025, 0.020), min(fxB.y, 1.0) * 0.55 * (1.0 - fxAO));`,
    )
    .replace(
      '#include <metalnessmap_fragment>',
      `#include <metalnessmap_fragment>
          #ifdef FX_PAL
            metalnessFactor = fxA.a;
          #endif`,
    )
    .replace(
      '#include <normal_fragment_maps>',
      `vec3 fxLay = vec3(0.0);
          #ifdef USE_NORMALMAP_TANGENTSPACE
            float fxBrushed = step(fxB.z, -0.001);
            vec2 fxP = fxUv * uGrain, fxOut = normalize(fxP + 1e-5);
            // Marks of a lathe are the same lines as those of a brush, laid out by the distance from the axis
            vec2 fxLines = mix(fxP, vec2(dot(fxP, vec2(0.13, 0.11)), length(fxP)), fxTurned);
            vec3 fxN = mix(texture2D(normalMap, fxP).xyz, texture2D(uBrush, fxLines).xyz, fxBrushed) * 2.0 - 1.0;
            fxN.xy *= abs(fxB.z);
            fxN.xy = mix(fxN.xy, fxOut * fxN.y, fxTurned * fxBrushed);
            vec2 fxAlong = mix(vec2(1.0, 0.0), vec2(-fxOut.y, fxOut.x), fxTurned);
            fxLay = normalize(tbn[0] * fxAlong.x + tbn[1] * fxAlong.y) * fxBrushed;
            normal = normalize(tbn * fxN);
          #endif`,
    )
    .replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
          #ifdef FX_PAL
            roughnessFactor = fxB.x;
          #endif
          roughnessFactor = clamp((roughnessFactor + fxB.y * (fxS * 0.14 - fxW * 0.07) + fxPatina * 0.08) * (1.0 - 0.3 * fxEdge) + 0.25 * min(fxB.y, 1.0) * (1.0 - fxAO), 0.04, 1.0);`,
    )
    .replace(
      '#include <lights_fragment_maps>',
      `#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
            iblIrradiance += getIBLIrradiance(geometryNormal);
            radiance += fxStretched(geometryViewDir, geometryNormal, material.roughness, fxLay);
          #endif`,
    )
    .replace(
      '#include <aomap_fragment>',
      `#include <aomap_fragment>
          reflectedLight.indirectDiffuse *= fxAO; reflectedLight.indirectSpecular *= mix(1.0, fxAO, 0.85); reflectedLight.directDiffuse *= mix(1.0, fxAO, 0.45); reflectedLight.directSpecular *= mix(1.0, fxAO, 0.45);`,
    )
    .replace(
      '#include <opaque_fragment>',
      `#include <opaque_fragment>
          float fxRim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
          float fxFres = fxRim * fxRim;
          vec3 fxGlass = gl_FragColor.rgb * 0.45 + vec3(0.30, 0.42, 0.56) * (0.05 + 0.55 * fxFres);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fxGlass, uGhost);
          gl_FragColor.rgb += uHiCol * uHi * (0.025 + 0.5 * fxFres);
          gl_FragColor.a = mix(1.0, uGhostA * (0.13 + 0.87 * fxFres), uGhost);`,
    );
}

/** Fine parallel lines spread a reflection across them, which gives turned faces their fans of light. */
const STRETCHED = `
          #ifdef USE_ENVMAP
            vec3 fxStretched(vec3 view, vec3 n, float rough, vec3 lay) {
              if (uGhost > 0.5 || dot(lay, lay) < 0.5) return getIBLRadiance(view, n, rough);
              vec3 over = normalize(cross(n, lay)) * (0.1 + rough * 0.42);
              return 0.4 * getIBLRadiance(view, n, rough)
                + 0.3 * (getIBLRadiance(view, normalize(n + over), rough) + getIBLRadiance(view, normalize(n - over), rough));
            }
          #endif`;
