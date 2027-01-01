import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';

/** Which of the two crankshafts a piece follows. */
export type Row = 'lower' | 'upper';

/** A piece that turns around its own axis, "rate" radians for one of the crankshaft it follows. */
export interface Wheel {
  group: Group;
  axis: 'y' | 'z';
  of: Row;
  rate: number;
}

/** One copy of a piece for every cylinder, fixed to the connecting rod or to the piston of a row. */
export interface Follower {
  mesh: PartInstances;
  of: Row;
  on: 'rod' | 'piston';
}

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface SubmarineMoving {
  wheels: Wheel[];
  followers: Follower[];
  links: ChainLinks;
  tappets: PartInstances;
}

/** Let a group turn with a crankshaft. Returns the group. */
export function turning(moving: SubmarineMoving, group: Group, of: Row, rate: number, axis: 'y' | 'z' = 'z'): Group {
  (moving.wheels ??= []).push({ group, axis, of, rate });
  return group;
}

/** Let the copies of a piece follow their rods or pistons. */
export function following(moving: SubmarineMoving, mesh: PartInstances, of: Row, on: Follower['on']): void {
  (moving.followers ??= []).push({ mesh, of, on });
}
