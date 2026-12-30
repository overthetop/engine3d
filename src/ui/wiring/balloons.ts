import type { Device } from '../../modeling/wiring';
import { svg } from './svg';

interface Point {
  x: number;
  y: number;
}

export interface Balloon {
  device: Device;
  number: number;
  /** Which column it stands in: -1 is the left one. */
  side: -1 | 1;
  y: number;
  /** Where the device and its copies are. */
  spots: readonly Point[];
}

/** Room between two balloons, for a finger. */
export const ROW = 46;

const average = (values: readonly number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

/** Numbers in two columns beside the drawing, as near to their devices as the others allow. */
export function placeBalloons(
  devices: readonly Device[],
  place: (at: Device['spots'][number]) => Point,
  height: number,
): Balloon[] {
  const all = devices.map((device, i) => ({ device, number: i + 1, spots: device.spots.map(place) }));
  const across = all.toSorted((a, b) => average(a.spots.map(({ x }) => x)) - average(b.spots.map(({ x }) => x)));
  const half = Math.ceil(across.length / 2);
  return ([-1, 1] as const).flatMap((side) => {
    const column = (side < 0 ? across.slice(0, half) : across.slice(half))
      .map((each) => ({ ...each, side, y: average(each.spots.map(({ y }) => y)) }))
      .toSorted((a, b) => a.y - b.y);
    // Push down the ones that are too close, then push all back up into the sheet
    let free = ROW / 2;
    for (const balloon of column) free = (balloon.y = Math.max(balloon.y, free)) + ROW;
    let limit = height - ROW / 2;
    for (const balloon of column.toReversed()) limit = (balloon.y = Math.min(balloon.y, limit)) - ROW;
    return column;
  });
}

/** Lines from the columns to the devices. */
export function drawPointers(
  balloons: readonly Balloon[],
  [left, right]: readonly [number, number],
  size: { width: number; height: number },
): SVGSVGElement {
  const groups = balloons.map(({ device, side, y, spots }) => {
    const x = side < 0 ? left : right;
    const d = spots.map((spot) => `M${x} ${y}L${spot.x} ${spot.y}`).join('');
    const dots = spots.map((spot) => svg('circle', { cx: spot.x, cy: spot.y, r: 4 }));
    return svg('g', { 'data-device': device.id }, [svg('path', { d, class: 'halo' }), svg('path', { d }), ...dots]);
  });
  return svg('svg', { ...size, 'aria-hidden': 'true' }, groups);
}
