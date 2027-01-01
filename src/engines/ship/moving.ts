import type { Group } from 'three';
import type { ChainLinks } from '../../modeling/chain';
import type { PartInstances } from '../../modeling/part';
import type { Cam } from './timing';

/** Pieces the pose moves. Each is set by the builder of its part. */
export interface ShipMoving {
  /** Everything that turns with the crankshaft: shaft, camshaft, chain wheels, turning wheel. */
  turning: Group[];
  tightener: Group;
  rotor: Group;
  chain: ChainLinks;
  /** One copy for every cylinder, fixed to the connecting rod, the crosshead pin or the exhaust valve. */
  onRod: PartInstances[];
  onPin: PartInstances[];
  onValve: PartInstances[];
  /** Pieces that follow a cam, with their origin at the center of its roller. */
  followers: { cam: Cam; mesh: PartInstances }[];
}

/** Add to one of the lists, which starts with the first piece. */
export function collect<K extends 'turning' | 'onRod' | 'onPin' | 'onValve' | 'followers'>(
  moving: ShipMoving,
  list: K,
  item: ShipMoving[K][number],
): void {
  const items: ShipMoving[K][number][] = (moving[list] ??= [] as unknown as ShipMoving[K]);
  items.push(item);
}
