import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Wheel } from '../../motion/wheels';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface DieselMoving {
  /** Everything that turns, except for the turbocharger. */
  wheels: Wheel[];
  turbo: Group;
  timingTeeth: PartInstances;
  oilTeeth: PartInstances;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  springs: PartInstances;
  fingers: PartInstances;
}
