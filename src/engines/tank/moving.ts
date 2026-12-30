import type { Group } from 'three';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** Something that turns about its z axis, and how fast compared with the crankshaft. */
export interface Wheel {
  spin: Group;
  ratio: number;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface TankMoving {
  /** Everything fixed to the crankshaft: shaft, damper, flywheel and its gear. */
  crank: Group;
  damper: Group;
  flywheel: Group;
  gears: Wheel[];
  cams: Wheel[];
  pumps: Wheel[];
  injection: Wheel;
  turbos: Group[];
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'intake' | 'exhaust' | 'spring' | 'bucket', PartInstances>;
}
