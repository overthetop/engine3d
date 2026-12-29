import type { WebGLProgramParametersWithUniforms } from 'three';

/**
 * Extends the standard material. One program serves everything: ghosting, highlight, uneven wear, the finish
 * palette of merged meshes (FX_PAL), and contact shading that dims ambient light in gaps and corners.
 */
export function extendShader(s: WebGLProgramParametersWithUniforms): void {
  s.vertexShader = s.vertexShader.replace(
    'void main() {',
    `varying vec2 fxUv;
        #ifdef FX_PAL
          attribute float fxKey; uniform vec4 uPal[FX_PAL]; varying vec4 fxA; varying vec3 fxB;
        #endif
        void main() { fxUv = uv;
        #ifdef FX_PAL
          int fxI = int(fxKey + 0.5) * 2; fxA = uPal[fxI]; fxB = uPal[fxI + 1].xyz;
        #endif
        `,
  );
  s.fragmentShader = s.fragmentShader
    .replace(
      'void main() {',
      `varying vec2 fxUv; uniform sampler2D uWearMap, uAO; uniform vec2 uAOInv; uniform float uAOOn, uWear, uGhost, uGhostA, uHi; uniform vec3 uHiCol;
          #ifdef FX_PAL
            varying vec4 fxA; varying vec3 fxB; uniform sampler2D uBrush;
          #endif
          void main() {`,
    )
    .replace(
      '#include <map_fragment>',
      `#include <map_fragment>
          float fxW = texture2D(uWearMap, fxUv * 0.31).r - 0.5, fxS = texture2D(uWearMap, fxUv * 1.7 + 0.37).r - 0.5;
          float fxWear = uWear;
          #ifdef FX_PAL
            diffuseColor.rgb = fxA.rgb; fxWear = fxB.y;
          #endif
          diffuseColor.rgb *= 1.0 + fxWear * (fxW * 0.15 + fxS * 0.12);`,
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
      `#ifdef FX_PAL
            vec3 fxN = mix(texture2D(normalMap, vNormalMapUv).xyz, texture2D(uBrush, vNormalMapUv).xyz, step(fxB.z, 0.0)) * 2.0 - 1.0; fxN.xy *= abs(fxB.z); normal = normalize(tbn * fxN);
          #else
            #include <normal_fragment_maps>
          #endif`,
    )
    .replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
          #ifdef FX_PAL
            roughnessFactor = fxB.x;
          #endif
          roughnessFactor = clamp(roughnessFactor + fxWear * (fxS * 0.14 - fxW * 0.07), 0.04, 1.0);`,
    )
    .replace(
      '#include <aomap_fragment>',
      `#include <aomap_fragment>
          float fxAO = mix(1.0, texture2D(uAO, gl_FragCoord.xy * uAOInv).r, uAOOn * (1.0 - uGhost));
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
