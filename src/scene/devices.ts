/* Finding the sensors, actuators and plugs of the harness in the 3D view. */
import type { Assembly } from '../modeling/assembly';
import { HARNESS, middleOf } from '../modeling/wiring';
import type { Vec3 } from '../types';
import type { Viewer } from './viewer';

/** How far from a device a click still counts, in pixels. */
const REACH = 26;

export interface DeviceSpot {
  middle: Vec3;
  /** Away from the engine. */
  out: Vec3;
  /** Parts in front of it. */
  hiddenBy: readonly string[];
}

/** Where a device sits, or its first copy. */
export function spotOf({ engine: { wiring } }: Assembly, id: string | null): DeviceSpot | null {
  const device = wiring?.devices.find((each) => each.id === id);
  if (!wiring || !device) return null;
  const [spot] = device.spots;
  return { middle: middleOf(spot, wiring.scale), out: spot.out, hiddenBy: device.hiddenBy ?? [] };
}

/** The device at a point of the window, if one is within reach of a finger. */
export function deviceAt(viewer: Pick<Viewer, 'assembly' | 'project'>, x: number, y: number): string | null {
  const { wiring } = viewer.assembly.engine;
  const harness = viewer.assembly.part(HARNESS);
  if (!wiring || !harness) return null;
  const [nearest] = wiring.devices
    .flatMap(({ id, spots }) =>
      spots.map((spot) => {
        const at = viewer.project(harness, middleOf(spot, wiring.scale));
        return { id, distance: Math.hypot(at.x - x, at.y - y) };
      }),
    )
    .toSorted((a, b) => a.distance - b.distance);
  return nearest.distance < REACH ? nearest.id : null;
}
