import type { Group } from 'three';
import type { BufferGeometry } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { Finish } from '../../modeling/finishes';
import type { Part, PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';

/** A piece that turns, and how fast compared with the crankshaft. Negative if it turns the other way. */
interface Wheel {
  spin: Group;
  ratio: number;
  axis: 'x' | 'z';
}

/** The same piece for both cylinders, which only moves when the engine is exploded. */
interface Seated {
  id: string;
  mesh: PartInstances;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface VTwinMoving {
  wheels: Wheel[];
  seated: Seated[];
  /** Turns with the crankshaft's pin, but keeps upright. */
  rodBearing: Group;
  rods: readonly Group[];
  links: ChainLinks;
  piston: PartInstances;
  pins: PartInstances;
  rings: PistonRings;
  /** One for each cylinder. */
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  /** Front intake, front exhaust, rear intake, rear exhaust. */
  springs: PartInstances;
  retainers: PartInstances;
  rockers: PartInstances;
  tappets: PartInstances;
  pushrods: PartInstances;
  pushrodEnds: PartInstances;
}

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: VTwinMoving, spin: Group, ratio: number, axis: Wheel['axis'] = 'z'): Group {
  (moving.wheels ??= []).push({ spin, ratio, axis });
  return spin;
}

/** Build a piece once in the frame of a cylinder, and seat it on both. It must be the same on either side of the bore. */
export function seat(p: Part, moving: VTwinMoving, geometry: Partial<Record<Finish, BufferGeometry[]>>): void {
  (moving.seated ??= []).push({ id: p.id, mesh: p.instanced(geometry, 2) });
}
