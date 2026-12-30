import type { Group } from 'three';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface JetMoving {
  spinner: Group;
  fan: Group;
  booster: Group;
  shaft: Group;
  hpc: Group;
  hpt: Group;
  lpt: Group;
  /** Shaft from the core down to the gearbox. */
  radial: Group;
  /** Wheels of the gearbox, in the order of TRAIN. */
  gears: readonly Group[];
  /** Upper and lower half of the compressor case. */
  cases: readonly [Group, Group];
}
