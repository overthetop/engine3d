import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A piece that turns, and how fast compared with the crankshaft. */
export interface Wheel {
  spin: Group;
  ratio: number;
}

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

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: TsiMoving, spin: Group, ratio: number): Group {
  (moving.wheels ??= []).push({ spin, ratio });
  return spin;
}
