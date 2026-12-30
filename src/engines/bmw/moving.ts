import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A wheel and how fast it turns compared with the crankshaft. */
export interface Wheel {
  spin: Group;
  ratio: number;
}

/** Links of a chain in turn: rollers between inner plates, then pins with outer plates. */
export interface Links {
  inner: PartInstances;
  outer: PartInstances;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface BmwMoving {
  crank: Group;
  flywheel: Group;
  liners: Group;
  cams: Group[];
  timingWheels: Wheel[];
  pumpWheels: Group[];
  accessory: Wheel[];
  timingChain: Links;
  pumpChain: Links;
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'intake' | 'exhaust' | 'spring' | 'finger', PartInstances>;
}
