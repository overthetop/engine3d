import type { Run } from '../../modeling/wiring';

/** The thick arms of the harness. The cables of the devices in wiring.ts end on them. */
export const runs: readonly Run[] = [
  // From the cabinet around the front corner, and along the bedplate to the turning wheel
  {
    r: 0.034,
    path: [
      [-0.5, 1.19, 2.3],
      [-0.42, 1.08, 2.3],
      [0.1, 1.06, 2.28],
      [0.85, 1.05, 2.28],
      [1.15, 0.96, 2.28],
      [1.33, 0.7, 2.32],
      [1.42, 0.35, 2.34],
      [1.42, 0.12, 2.26],
      [1.39, 0.08, 2.0],
      [1.39, 0.08, -2.3],
      [1.38, 0.05, -2.72],
    ],
  },
  // Up beside the cabinet, across the front, and along the covers between the exhaust valves and the receiver
  {
    r: 0.034,
    path: [
      [-0.58, 1.19, 2.3],
      [-0.74, 1.12, 2.31],
      [-0.94, 1.26, 2.32],
      [-0.92, 1.9, 2.32],
      [-0.86, 2.55, 2.28],
      [-0.72, 2.9, 2.2],
      [-0.4, 3.08, 2.17],
      [0, 3.14, 2.26],
      [0.24, 3.4, 2.24],
      [0.26, 3.9, 2.2],
      [0.18, 4.3, 2.28],
      [0.16, 4.75, 2.22],
      [0.2, 5.1, 2.16],
      [0.32, 5.42, 2.1],
      [0.42, 5.57, 2.0],
      [0.44, 5.585, 1.85],
      [0.44, 5.585, -1.72],
    ],
  },
  // Below the camshaft's box
  {
    r: 0.026,
    path: [
      [-0.72, 2.9, 2.2],
      [-0.72, 2.96, 2.05],
      [-0.7, 2.97, 1.9],
      [-0.7, 2.97, -1.56],
    ],
  },
  // Up to the governor
  {
    r: 0.026,
    path: [
      [-0.86, 2.55, 2.28],
      [-0.96, 2.9, 2.26],
      [-0.99, 3.3, 2.27],
      [-0.99, 3.98, 2.27],
    ],
  },
  // Below the exhaust receiver, beside the pipe of the starting air
  {
    r: 0.026,
    path: [
      [0.32, 5.42, 2.1],
      [0.5, 5.2, 2.13],
      [0.61, 4.98, 2.1],
      [0.63, 4.8, 1.96],
      [0.62, 4.76, 1.8],
      [0.62, 4.76, -0.95],
    ],
  },
  // Riser to the rear blower
  {
    r: 0.026,
    path: [
      [1.39, 0.08, -1.25],
      [1.47, 0.2, -1.33],
      [1.46, 0.5, -1.36],
      [1.28, 0.85, -1.36],
      [1.12, 1.5, -1.36],
      [1.0, 2.0, -1.34],
    ],
  },
];
