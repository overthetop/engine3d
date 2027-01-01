import type { BufferGeometry, Group } from 'three';
import type { Finish } from '../../modeling/finishes';
import type { Part, PartInstances } from '../../modeling/part';
import type { PistonRings } from '../../motion/piston';
import type { Kind } from './rockers';
import { CYLINDERS } from './shapes';

/** A piece that turns, and how fast compared with the crankshaft. Negative if it turns the other way. */
interface Wheel {
  spin: Group;
  ratio: number;
  axis: 'x' | 'y' | 'z';
}

/** The same piece on all cylinders, which only moves when the engine is exploded. */
interface Seated {
  id: string;
  mesh: PartInstances;
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface TankMoving {
  wheels: Wheel[];
  seated: Seated[];
  piston: PartInstances;
  pins: PartInstances;
  rods: PartInstances;
  rodBearings: PartInstances;
  /** Two compression rings and the oil ring, and the top ring apart from them. */
  rings: PistonRings;
  topRing: PartInstances;
  intakeValves: PartInstances;
  exhaustValves: PartInstances;
  /** Intake and exhaust of each cylinder in turn. */
  springs: PartInstances;
  retainers: PartInstances;
  /** Not the same, because the exhaust valves are longer. */
  rockers: Record<Kind, PartInstances>;
}

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: TankMoving, spin: Group, ratio: number, axis: Wheel['axis'] = 'z'): Group {
  (moving.wheels ??= []).push({ spin, ratio, axis });
  return spin;
}

/** Build a piece once in the frame of a cylinder, and seat it on all twelve. */
export function seat(p: Part, moving: TankMoving, geometry: Partial<Record<Finish, BufferGeometry[]>>): void {
  (moving.seated ??= []).push({ id: p.id, mesh: p.instanced(geometry, CYLINDERS.length) });
}
