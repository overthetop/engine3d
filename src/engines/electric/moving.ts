import type { Group } from 'three';

/** Pieces the pose turns, by the shaft they belong to. The builders add their own. */
export interface ElectricMoving {
  rotor: Group[];
  /** Balls of the rotor bearings. They run at a bit less than half the speed of the shaft. */
  balls: Group[];
  counter: Group[];
  axle: Group[];
}

/** A new group that turns with one of the shafts. */
export function turning(moving: ElectricMoving, shaft: keyof ElectricMoving, group: Group): Group {
  (moving[shaft] ??= []).push(group);
  return group;
}
