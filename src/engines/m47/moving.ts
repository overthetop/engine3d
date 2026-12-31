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

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: M47Moving, spin: Group, ratio: number): Group {
  (moving.wheels ??= []).push({ spin, ratio });
  return spin;
}
