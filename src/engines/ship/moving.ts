import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface ShipMoving {
  crank: Group;
  wheel: Group;
  camshaft: Group;
  chainWheels: Group[];
  rotor: Group;
  /** Every second link is an outer one. */
  chain: { inner: PartInstances; outer: PartInstances };
  rods: PartInstances;
  crossheads: PartInstances;
  pistons: PartInstances;
  valves: PartInstances;
  rollers: { exhaustCam: PartInstances; fuelCam: PartInstances };
}
