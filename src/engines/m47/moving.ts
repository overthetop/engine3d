import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A piece that turns, and how fast compared with the crankshaft. Negative if it turns the other way. */
export interface Wheel {
  spin: Group;
  ratio: number;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface M47Moving {
  crank: Group;
  flywheel: Group;
  cams: Wheel[];
  balancers: Wheel[];
  timingWheels: Wheel[];
  hpump: Wheel;
  vacuumPump: Wheel;
  accessory: Wheel[];
  turbo: Group;
  chains: Record<'lower' | 'upper' | 'oil', ChainLinks>;
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'valve' | 'spring' | 'finger', PartInstances>;
}
