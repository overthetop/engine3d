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
export interface AudiMoving {
  crank: Group;
  flywheel: Group;
  cams: Group[];
  balancers: Wheel[];
  timingWheels: Wheel[];
  coolantPump: Wheel[];
  oilPump: Wheel;
  accessory: Wheel[];
  turbo: Group;
  chains: Record<'timing' | 'balance' | 'pump', ChainLinks>;
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'intake' | 'exhaust' | 'spring' | 'finger', PartInstances>;
}
