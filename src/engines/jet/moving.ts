import { Group, type Object3D } from 'three';
import type { Part } from '../../modeling/part';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface JetMoving {
  spinner: Group;
  fan: Group;
  booster: Group;
  shaft: Group;
  hpc: Group;
  hpt: Group;
  lpt: Group;
  /** Shaft from the core down to the gearbox. */
  radial: Group;
  /** Wheels of the gearbox, in the order of TRAIN. */
  gears: readonly Group[];
  /** Upper and lower half of the compressor case. */
  cases: readonly [Group, Group];
}

/** A group for pieces of a part that move together. */
export function movingGroup(p: Part): Group {
  const group = new Group();
  p.content.add(group);
  return group;
}

/** A group inside a part or one of its moving groups, for pieces that nobody can see while the engine is closed. */
export function hiddenGroup(p: Part, parent: Object3D = p.content): Group {
  const group = new Group();
  parent.add(group);
  p.hidden.push(group);
  return group;
}
