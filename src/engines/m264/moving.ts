import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Wheel } from '../../motion/wheels';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface M264Moving {
  /** Everything that turns, except for the turbocharger. */
  wheels: Wheel[];
  turbo: Group;
  timing: ChainLinks;
  pump: ChainLinks;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  springs: PartInstances;
  intakeFingers: PartInstances;
  exhaustFingers: PartInstances;
}
