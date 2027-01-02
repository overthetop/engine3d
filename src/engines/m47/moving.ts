import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Wheel } from '../../motion/wheels';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface M47Moving {
  /** Everything that turns, except for the turbocharger. */
  wheels: Wheel[];
  turbo: Group;
  lower: ChainLinks;
  upper: ChainLinks;
  oil: ChainLinks;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  valves: PartInstances;
  springs: PartInstances;
  fingers: PartInstances;
}
