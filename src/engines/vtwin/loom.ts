/* The ways of the cables, which are the thick arms of the loom. */
import type { Run } from '../../modeling/wiring';

/** From the plugs of the computer on the gearbox: over the starter into the V, up to the throttle, to the front of the engine, and down behind the gearbox. */
// prettier-ignore
export const runs: Run[] = [
  { r: 0.045, path: [[-3.74, 0.72, -0.26], [-3.8, 1, -0.3], [-3.5, 1.3, -0.42], [-2.9, 1.42, -0.68], [-2.2, 1.34, -1], [-1.3, 1.24, -1.12], [-0.8, 1.4, -1.12], [-0.42, 1.66, -1.1]] },
  { r: 0.038, path: [[-0.42, 1.66, -1.1], [-0.36, 2, -1.1], [-0.38, 2.5, -1.06], [-0.24, 2.9, -0.9], [-0.14, 3.3, -0.7], [-0.06, 3.48, -0.45], [-0.05, 3.5, 0], [-0.05, 3.62, 0.6]] },
  { r: 0.034, path: [[-0.42, 1.66, -1.1], [0, 1.72, -1.12], [0.4, 1.64, -1.1], [0.9, 1.3, -1.02], [1.18, 0.95, -0.92], [1.32, 0.72, -0.74]] },
  { r: 0.034, path: [[-3.74, 0.72, 0.26], [-3.86, 0.5, 0.2], [-3.92, 0.2, 0.14], [-3.92, -0.2, 0.14]] },
];
