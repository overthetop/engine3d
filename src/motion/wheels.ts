import type { Group } from 'three';

/** A piece that turns, and how fast compared with the crankshaft. Negative if it turns the other way. */
export interface Wheel {
  spin: Group;
  ratio: number;
  axis: 'x' | 'y' | 'z';
}

/** Remember a piece that turns with a fixed ratio. */
export function turning(moving: { wheels: Wheel[] }, spin: Group, ratio: number, axis: Wheel['axis'] = 'z'): Group {
  (moving.wheels ??= []).push({ spin, ratio, axis }); // the first one to turn starts the list
  return spin;
}

/** Turn all pieces to an angle of the crankshaft, in radians. */
export function turnWheels(wheels: readonly Wheel[], turn: number): void {
  for (const { spin, ratio, axis } of wheels) spin.rotation[axis] = turn * ratio;
}
