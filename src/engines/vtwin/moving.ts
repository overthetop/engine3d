import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';

/** Path of the primary chain. */
export interface Chain {
  links: number;
  length: number;
  /** Position and angle at a distance along the chain. */
  at: (distance: number) => readonly [x: number, y: number, angle: number];
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface VTwinMoving {
  crank: Group;
  cam: Group;
  sprocket: Group;
  clutch: Group;
  main: Group;
  counter: Group;
  pulley: Group;
  pinion: Group;
  rods: readonly Group[];
  chain: Chain;
  /** Inner and outer links take turns. */
  links: readonly [PartInstances, PartInstances];
  piston: PartInstances;
  rings: { compression: PartInstances; oil: PartInstances };
  valves: Record<'intake' | 'exhaust' | 'spring' | 'inner' | 'arm' | 'guide' | 'shaft', PartInstances>;
  push: Record<'lifter' | 'roller' | 'rod' | 'ends', PartInstances>;
}
