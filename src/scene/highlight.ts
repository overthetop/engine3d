import { CONFIG } from '../config';
import { damp } from '../math';
import type { Part } from '../modeling/part';

const STRENGTH = { selected: 0.5, hovered: 0.38 };

/** Let the selected part and the one under the pointer glow. Returns true while that changes. */
export function updateHighlights(
  parts: readonly Part[],
  { selected, hovered }: { selected: Part | null; hovered: Part | null },
  dt: number,
): boolean {
  let changed = false;
  for (const part of parts) {
    const goal = part === selected ? STRENGTH.selected : part === hovered ? STRENGTH.hovered : 0;
    if (part.highlight === goal) continue;
    part.setHighlight(damp(part.highlight, goal, CONFIG.damping.highlight, dt, 3e-3));
    changed = true;
  }
  return changed;
}
