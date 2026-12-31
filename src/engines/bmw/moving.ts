import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A wheel and how fast it turns compared with the crankshaft. */
export interface Wheel {
  spin: Group;
  ratio: number;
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
  timingChain: ChainLinks;
  pumpChain: ChainLinks;
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'intake' | 'exhaust' | 'spring' | 'finger', PartInstances>;
}
