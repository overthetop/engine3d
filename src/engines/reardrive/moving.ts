import type { Group } from 'three';

/** Pieces the pose turns, sorted by the shaft they turn with. Each builder adds its own. */
export interface RearDriveMoving {
  rotor: Group[];
  /** The balls and their cages run at a bit less than half the speed of the shaft. */
  cages: Group[];
  idler: Group[];
  /** Final gear, differential and both half shafts. */
  axle: Group[];
}

/** Notes that a group turns with a shaft. The first one starts the list. */
export function turnWith(moving: Partial<RearDriveMoving>, shaft: keyof RearDriveMoving, group: Group): Group {
  (moving[shaft] ??= []).push(group);
  return group;
}
