import type { Group } from 'three';

/** Pieces the pose turns. Each is set by the builder of its part. */
export interface RearDriveMoving {
  rotor: Group;
  magnets: Group;
  shaft: Group;
  races: Group;
  /** The balls and their cages run at a bit less than half the speed of the shaft. */
  cages: Group;
  sensor: Group;
  idler: Group;
  differential: Group;
  outputs: Group;
}
