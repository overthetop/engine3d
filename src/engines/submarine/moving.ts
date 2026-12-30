import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';

/** Path of the timing chain. */
export interface Chain {
  links: number;
  length: number;
  /** Position and angle at a distance along the chain. */
  at: (distance: number) => readonly [x: number, y: number, angle: number];
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface SubmarineMoving {
  crank: Group;
  upperCrank: Group;
  /** The two halves of the vertical shaft, joined by springs. */
  shafts: readonly [lower: Group, upper: Group];
  coupling: Group;
  armature: Group;
  rotors: readonly [Group, Group];
  waterPumps: readonly [Group, Group];
  oilPump: Group;
  camshafts: readonly [Group, Group];
  tappets: PartInstances;
  chain: Chain;
  /** Inner and outer links take turns. */
  links: readonly [PartInstances, PartInstances];
  pistons: PartInstances;
  upperPistons: PartInstances;
  rods: PartInstances;
  upperRods: PartInstances;
}
