import type { Group, Texture } from 'three';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A wheel and how fast it turns compared with the phase. */
export interface Wheel {
  spin: Group;
  ratio: number;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface DieselMoving {
  crank: Group;
  flywheel: Group;
  starter: Group;
  liners: Group;
  cams: Wheel[];
  timing: Wheel[];
  accessory: Wheel[];
  turbo: Group[];
  belt: { texture: Texture; scale: number };
  piston: PartInstances;
  rods: PartInstances;
  rings: PistonRings;
  valves: Record<'intake' | 'exhaust' | 'spring' | 'arm' | 'roller' | 'lash', PartInstances>;
}
