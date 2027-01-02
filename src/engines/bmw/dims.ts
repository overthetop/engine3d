import type { FourStrokeDims } from '../../motion/four-stroke';
import type { Vec2 } from '../../types';

/** One row of valves: middle of a valve's head from the bore's axis, and its radius. */
interface ValveRow {
  x: number;
  z: number;
  r: number;
}

/**
 * The numbers everything else follows. Bore 87 mm, stroke 91 mm, cylinders 91 mm apart, rods 139 mm long,
 * firing order 1-5-3-6-2-4. Cylinder 1 is at the front (+Z), the intake on +X and the exhaust on -X.
 */
export const dims = {
  bores: [2.275, 1.365, 0.455, -0.455, -1.365, -2.275],
  mains: [2.73, 1.82, 0.91, 0, -0.91, -1.82, -2.73],
  crankR: 0.455,
  rodL: 1.39,
  boreR: 0.435,
  pinToCrown: 0.285,
  /** Joint of block and gasket. */
  deckY: 2.135,
  headY: 2.15,
  tdcOffset: [0, 480, 240, 600, 120, 360],
  /** Lean of the valves from the bore. The roof of the chamber has the same slope. */
  tiltDeg: 18,
  intake: { x: 0.18, z: 0.182, r: 0.175 } satisfies ValveRow,
  exhaust: { x: 0.2, z: 0.165, r: 0.1525 } satisfies ValveRow,
  valveLift: 0.12,
  /** Both camshafts hold their valves open for 260° of the crankshaft. VANOS shifts them; here both stand at 110°. */
  evoDeg: 120,
  evcDeg: 380,
  ivoDeg: 340,
  ivcDeg: 600,
} satisfies FourStrokeDims & Record<string, unknown>;

/**
 * A finger between cam and valve, in the frame of the valve: u points outward from the bore's axis, and v runs up
 * the stem from the head. The finger turns on its shaft at "pivot". "roller" and "tip" count from there: the
 * middle of the curved pad that the cam slides on instead of a roller, and of the round end that presses on the shim.
 */
const pivot: Vec2 = [-0.34, 1.07];
const pad: Vec2 = [0.225, -0.11];
export const FINGER = {
  pivot,
  roller: pad,
  rollerR: 0.18,
  tip: 0.34,
  tipR: 0.05,
  shim: 0.02,
} as const;

const camBase = 0.14;
export const CAM = {
  base: camBase,
  /** Middle of the camshaft in the frame of the valve, straight above the pad. */
  center: [pivot[0] + pad[0], pivot[1] + pad[1] + FINGER.rollerR + camBase] as Vec2,
};
