import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Wheel } from '../../motion/wheels';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface BmwMoving {
  wheels: Wheel[];
  liners: Group;
  timingChain: ChainLinks;
  pumpChain: ChainLinks;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  springs: PartInstances;
  fingers: PartInstances;
  shims: PartInstances;
}
