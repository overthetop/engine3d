import type { Vec3 } from '../types';

export const SUBSYSTEMS = ['rotating', 'topend', 'fuel', 'block'] as const;
export type Subsystem = (typeof SUBSYSTEMS)[number];

/** Filters in the order of keys 1 to 5. */
export const FILTERS = ['all', ...SUBSYSTEMS] as const;
export type Filter = (typeof FILTERS)[number];

/** Everything about a part except its text and its geometry. */
export interface PartDefinition {
  id: string;
  subsystem: Subsystem;
  /** Travel when exploded. "stage" (0 to 1) delays the start, so outer layers clear first. */
  explode: { direction: Vec3; distance: number; stage: number };
  /** The point the part is placed by, in engine coordinates. */
  pivot: Vec3;
  /** Azimuth and elevation of the camera, in degrees, when the part is selected. */
  view: readonly [azimuth: number, elevation: number];
  /** Parts turned to glass while this one is selected and the engine is assembled. */
  hiddenBy: readonly string[];
  /** The same, while the engine is exploded. */
  clear?: readonly string[];
  /** A housing: glass in X-ray. */
  shell?: boolean;
  /** The housing around the working space, where a motion may show what happens inside. */
  boreShell?: boolean;
  /** Fades to this much glass as the engine explodes, to show what sits inside. */
  reveal?: number;
  /** Cannot be seen while the engine is closed, so it is not drawn then. */
  internal?: boolean;
  /** Travel follows each cylinder bank's own axis. */
  bank?: boolean;
  /** Two halves that leave to either side, +X and -X. Their pieces go in with addBank(0 or 1). */
  sides?: boolean;
}
