const CLICK = { distance: 6, ms: 600 };

export interface PointerHandlers {
  /** The mouse is over this point of the window. */
  over: (x: number, y: number) => void;
  /** The mouse left, or a drag began. */
  leave: () => void;
  click: (x: number, y: number) => void;
}

/** Tells clicks and hovering on the canvas from dragging and pinching. */
export function bindPointer(canvas: HTMLElement, { over, leave, click }: PointerHandlers): void {
  let down: PointerEvent | null = null;
  canvas.addEventListener('pointerdown', (event) => {
    down = event.isPrimary && event.button === 0 ? event : null;
    leave();
  });
  canvas.addEventListener('pointermove', ({ buttons, pointerType, clientX, clientY }) => {
    if (!buttons && pointerType !== 'touch') over(clientX, clientY);
  });
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('pointerup', (event) => {
    if (event.pointerId === down?.pointerId && isClick(down, event)) click(event.clientX, event.clientY);
    down = null;
  });
}

const isClick = (from: PointerEvent, to: PointerEvent) =>
  Math.hypot(to.clientX - from.clientX, to.clientY - from.clientY) <= CLICK.distance &&
  to.timeStamp - from.timeStamp <= CLICK.ms;
