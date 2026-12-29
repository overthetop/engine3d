/** Settings shared by the camera, the animations and the renderer. */
export const CONFIG = {
  camera: { fov: 30, near: 0.2, far: 110, minDist: 2.2, maxDist: 64 },
  damping: { explode: 5, camera: 4.2, ghost: 9, highlight: 14 },
  quality: {
    maxDpr: 2,
    minDpr: 0.75,
    slowFrameMs: 22,
    shadowMap: 2048,
    aoRadius: 0.42,
    aoStrength: 1.25,
  },
  autoExplode: { seconds: 7, dwell: 1.1 },
} as const;
