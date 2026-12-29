import { CanvasTexture, SRGBColorSpace } from 'three';
import { context2d } from './canvas';

export interface LabelOptions {
  color?: string;
  /** Leave out for text without a plate. */
  background?: string;
  metalness?: number;
  roughness?: number;
}

const HEIGHT = 256;
const fontOf = (size: number) => `700 ${size}px "Arial Narrow", Arial, sans-serif`;

/** Draw lines of text to a texture with the proportions of the label. */
export function labelTexture(lines: readonly string[], aspect: number, options: LabelOptions): CanvasTexture {
  const width = HEIGHT * Math.max(1, Math.round(aspect));
  const context = context2d(width, HEIGHT);
  if (options.background) {
    context.fillStyle = options.background;
    context.fillRect(0, 0, width, HEIGHT);
  }
  context.fillStyle = options.color ?? '#dfe5ec';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const size = Math.min((HEIGHT / lines.length) * 0.78, 400);
  context.font = fontOf(size);
  const widest = Math.max(...lines.map((line) => context.measureText(line).width));
  context.font = fontOf(size * Math.min(1, (width * 0.94) / widest));
  lines.forEach((line, i) => context.fillText(line, width / 2, (HEIGHT * (i + 0.53)) / lines.length));
  const texture = new CanvasTexture(context.canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
