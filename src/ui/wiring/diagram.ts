import type { Device, Pin } from '../../modeling/wiring';
import { pinsOf } from '../../modeling/wiring';
import { colorsOf } from './device-panel';
import { svg, symbol } from './svg';

/** Distance between two wires. */
const PITCH = 22;
const GAP = 14;
/** Room for the name of the unit. */
const TOP = 62;
const BOX = { width: 184, height: 56 };
const UNIT = 132;
const NARROWEST = 740;

interface Box {
  device: Device;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Line {
  device: Device;
  pin: Pin;
  y: number;
  /** End at the device, then the end at the unit, at the battery line, or at engine metal. */
  from: number;
  to: number;
}

/** Sensors on the left, everything else on the right, and the control unit between them. */
export function layoutDiagram(devices: readonly Device[], available: number) {
  const width = Math.max(NARROWEST, available);
  const pins = pinsOf(devices);
  const middle = width / 2;
  /** The line to the battery plus. */
  const bus = middle + UNIT / 2 + 42;
  const boxes: Box[] = [];
  const lines: Line[] = [];
  let bottom = 0;
  for (const side of [-1, 1]) {
    let y = TOP;
    const x = side < 0 ? 6 : width - BOX.width - 6;
    const from = side < 0 ? x + BOX.width : x;
    for (const device of devices) {
      if (device.kind === 'unit' || (device.kind === 'sensor') !== side < 0) continue;
      const own = pins.get(device.id) ?? [];
      const height = Math.max(BOX.height, own.length * PITCH + 12);
      boxes.push({ device, x, y, width: BOX.width, height });
      const first = y + height / 2 - ((own.length - 1) / 2) * PITCH;
      own.forEach((pin, i) => {
        const [, role] = pin.wire;
        const direct = role === 'E' ? from - side * 24 : bus;
        lines.push({ device, pin, y: first + i * PITCH, from, to: pin.unitPin ? middle + (side * UNIT) / 2 : direct });
      });
      y += height + GAP;
    }
    bottom = Math.max(bottom, y - GAP);
  }
  const unit = devices.find(({ kind }) => kind === 'unit');
  if (unit) {
    // Only its name can be pressed. Its body is drawn, down to the last wire
    boxes.push({ device: unit, x: middle - UNIT / 2, y: TOP - 54, width: UNIT, height: 50 });
  }
  const onBus = lines.filter(({ pin }) => pin.wire[1] === 'B+').map(({ y }) => y);
  const battery = onBus.length ? { x: bus, top: Math.min(...onBus), y: bottom + 30 } : null;
  return { width, bottom, height: battery ? battery.y + 62 : bottom + 14, boxes, lines, battery };
}

/** The wiring diagram. The caller lays the boxes on top, because they hold text and can be pressed. */
export function drawDiagram({
  width,
  height,
  bottom,
  lines,
  battery,
}: ReturnType<typeof layoutDiagram>): SVGSVGElement {
  const body = { x: (width - UNIT) / 2, y: TOP - 54, width: UNIT, height: bottom - TOP + 60, rx: 6 };
  const parts: SVGElement[] = [svg('rect', { ...body, class: 'ink unit' })];
  if (battery) parts.push(svg('g', {}, drawBattery(battery)));
  for (const [plug, side] of [
    ['X1', -1],
    ['X2', 1],
  ] as const) {
    const x = width / 2 + side * (UNIT / 2 - 7);
    parts.push(svg('text', { x, y: TOP + 2, 'text-anchor': side > 0 ? 'end' : 'start', class: 'plug' }, [plug]));
  }
  const screws = lines.find(({ device }) => device.highVoltage);
  if (screws) {
    parts.push(svg('text', { x: screws.to - 7, y: screws.y - 18, 'text-anchor': 'end', class: 'plug' }, ['X3']));
  }
  for (const device of new Set(lines.map((line) => line.device))) {
    const own = lines.filter((line) => line.device === device);
    const group = svg('g', { 'data-device': device.id }, own.flatMap(drawLine));
    if (device.screened) group.append(drawScreen(own));
    if (device.fuse) group.append(...drawFuse(own[0], device.fuse));
    parts.push(group);
  }
  return svg('svg', { width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' }, parts);
}

function drawLine({ pin: { wire, pin, unitPin, gauge }, y, from, to }: Line): SVGElement[] {
  const [code, role] = wire;
  const side = Math.sign(from - to);
  const [main, stripe] = colorsOf(code);
  const thick = Math.min(6, 2.6 + Math.cbrt(gauge));
  const d = `M${from} ${y}H${to}`;
  const text = (x: number, content: string, anchor: string, dy = 4) =>
    svg('text', { x, y: y + dy, 'text-anchor': anchor }, [content]);
  const pieces = [
    svg('path', { d, class: 'edge', 'stroke-width': thick + 1.6 }),
    svg('path', { d, stroke: main, 'stroke-width': thick }),
    ...(stripe ? [svg('path', { d, stroke: stripe, 'stroke-width': thick * 0.45, 'stroke-dasharray': '9 5' })] : []),
    text(from + side * 7, String(pin), side > 0 ? 'start' : 'end'),
  ];
  if (role === 'E') return [...pieces, svg('path', { d: groundAt(to, y, -side), class: 'ink' })];
  pieces.push(text(from - side * 12, `${code} ${gauge}`, side > 0 ? 'end' : 'start', -5));
  if (role === 'B+') pieces.push(svg('circle', { cx: to, cy: y, r: 4.5 }));
  if (unitPin) {
    const number = unitPin.split('.')[1];
    pieces.push(
      text(to - side * 7, side > 0 ? `${role}  ${number}` : `${number}  ${role}`, side > 0 ? 'end' : 'start'),
    );
  }
  return pieces;
}

/** Three bars, each shorter than the one before. */
const groundAt = (x: number, y: number, side: number) =>
  [8, 5, 2].map((half, i) => `M${x + side * i * 4} ${y - half}V${y + half}`).join('');

/** A dashed sleeve around the wires inside a screen. */
function drawScreen(lines: readonly Line[]): SVGElement {
  const [{ from, to, y }] = lines;
  const [a, b] = [from + (to - from) * 0.62, from + (to - from) * 0.9].toSorted((p, q) => p - q);
  const height = (lines.length - 1) * PITCH + 14;
  return svg('rect', { x: a, y: y - 7, width: b - a, height, rx: 7, class: 'ink dashed' });
}

function drawFuse({ from, to, y }: Line, rating: string): SVGElement[] {
  const x = from + (to - from) * 0.72;
  return [
    svg('rect', { x: x - 13, y: y - 5, width: 26, height: 10, rx: 2, class: 'ink paper' }),
    svg('path', { d: `M${x - 13} ${y}H${x + 13}`, class: 'ink' }),
    svg('text', { x, y: y - 9, 'text-anchor': 'middle' }, [rating]),
  ];
}

function drawBattery({ x, top, y }: { x: number; top: number; y: number }): SVGElement[] {
  const [main] = colorsOf('RD');
  const d = `M${x} ${top}V${y}`;
  return [
    svg('path', { d, class: 'edge', 'stroke-width': 7 }),
    svg('path', { d, stroke: main, 'stroke-width': 5 }),
    symbol('battery', 40, [x - 20, y - 2]),
    svg('path', { d: `M${x - 9} ${y + 36}H${x + 9}M${x - 6} ${y + 40}H${x + 6}M${x - 3} ${y + 44}H${x + 3}`, class: 'ink' }), // prettier-ignore
    svg('text', { x: x - 10, y: y - 6, 'text-anchor': 'end' }, ['B+']),
  ];
}
