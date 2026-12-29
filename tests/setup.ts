/* What jsdom lacks. Drawing on a canvas is replaced by a stand-in, because these tests look at geometry, not pixels. */
import { afterEach } from 'vitest';

const context = (canvas: HTMLCanvasElement) => ({
  canvas,
  fillRect: () => {},
  fillText: () => {},
  putImageData: () => {},
  measureText: (text: string) => ({ width: text.length * 30 }),
  createRadialGradient: () => ({ addColorStop: () => {} }),
  getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }),
});

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  configurable: true,
  writable: true,
  value(this: HTMLCanvasElement, type: string) {
    return type === '2d' ? context(this) : null;
  },
});

afterEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
});
