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
export interface BmwMoving {
  wheels: Wheel[];
  liners: Group;
  timingChain: ChainLinks;
  pumpChain: ChainLinks;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  rods: PartInstances;
  rodShells: PartInstances;
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  springs: PartInstances;
  fingers: PartInstances;
  shims: PartInstances;
}

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: BmwMoving, spin: Group, ratio: number): Group {
  (moving.wheels ??= []).push({ spin, ratio });
  return spin;
}
