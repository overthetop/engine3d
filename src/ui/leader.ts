import type { Inset } from '../scene/camera-rig';

interface Point {
  x: number;
  y: number;
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** The line from the selected part to its name. */
export class Leader {
  private readonly root = document.querySelector<SVGSVGElement>('#leader');
  private readonly line = this.root?.querySelector('polyline');
  private readonly dot = this.root?.querySelector('circle');
  private readonly text = this.root?.querySelector('text');
  private name = '';
  private nameWidth = 0;

  hide(): void {
    this.root?.classList.remove('on');
  }

  show(name: string, point: Point, inset: Inset): void {
    this.root?.classList.add('on');
    if (this.name !== name && this.text) {
      this.name = name;
      this.text.textContent = name;
      this.nameWidth = this.text.getComputedTextLength();
    }
    const { elbow, tail, label, anchor } = placeLeader(point, inset, this.nameWidth, innerWidth, innerHeight);
    this.line?.setAttribute('points', `${point.x},${point.y} ${elbow.x},${elbow.y} ${tail},${elbow.y}`);
    set(this.dot, { cx: point.x, cy: point.y });
    set(this.text, { x: label.x, y: label.y, 'text-anchor': anchor });
  }
}

/** Points away from the middle of the free area, and keeps the name on the screen. */
export function placeLeader(point: Point, inset: Inset, nameWidth: number, width: number, height: number) {
  const { left, right, top, bottom } = inset;
  const free = width - right;
  const side = point.x < left + (free - left) / 2 ? -1 : 1;
  const elbow = {
    x: clamp(point.x + side * 62, left + 24, free - 24),
    y: Math.min(height - bottom - 20, Math.max(Math.max(top, 80) + 14, point.y - 74)),
  };
  const tail = elbow.x + side * 4;
  const beside = { x: elbow.x + side * 8, y: elbow.y + 4 };
  const above = elbow.y - 9;
  if (side > 0) {
    if (elbow.x + nameWidth > free - 16) return { elbow, tail, label: { x: free - 16, y: above }, anchor: 'end' };
    return { elbow, tail, label: beside, anchor: 'start' };
  }
  if (elbow.x - nameWidth < left + 12) return { elbow, tail, label: { x: left + 12, y: above }, anchor: 'start' };
  return { elbow, tail, label: beside, anchor: 'end' };
}

function set(element: Element | null | undefined, attributes: Record<string, string | number>): void {
  for (const [name, value] of Object.entries(attributes)) element?.setAttribute(name, String(value));
}
