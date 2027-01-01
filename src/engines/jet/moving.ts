import type { Group } from 'three';

/** Pieces the pose moves. The builders add their own. */
export interface JetMoving {
  /** Everything that turns with the fan. */
  slow: Group[];
  /** Everything that turns with the core. */
  fast: Group[];
  /** Shaft from the core out to the transfer gearbox. Its group turns around its own y. */
  radial: Group;
  /** Shaft from the transfer gearbox to the accessory gearbox. */
  horizontal: Group;
  /** Wheels of the accessory gearbox, in the order of TRAIN. */
  gears: readonly Group[];
  /** Upper and lower half of the compressor case, and of everything that sits in it. */
  cases: Record<string, readonly [Group, Group]>;
}

/** A new group that turns with the fan or the core. */
export function turning(moving: JetMoving, speed: 'slow' | 'fast', group: Group): Group {
  (moving[speed] ??= []).push(group);
  return group;
}
