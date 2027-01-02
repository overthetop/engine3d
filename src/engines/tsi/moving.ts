import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Wheel } from '../../motion/wheels';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface TsiMoving {
  /** Everything that turns, except for the turbocharger. */
  wheels: Wheel[];
  rotor: Group;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  valves: Record<'intake' | 'exhaust', PartInstances>;
  springs: PartInstances;
  fingers: PartInstances;
  timingTeeth: PartInstances;
  pumpTeeth: PartInstances;
  chain: ChainLinks;
}
