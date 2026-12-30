import type { Inset } from '../scene/camera-rig';

/** What decides how much room the panels take. */
export interface Panels {
  bar: HTMLElement;
  index: HTMLElement;
  indexExpanded: boolean;
  dock: HTMLElement;
  inspector: HTMLElement;
  inspectorOpen: boolean;
  running: boolean;
  rtl: boolean;
}

const READOUT_HEIGHT = 52;

/** Whether the engine's name takes room above the engine. A phone on its side has it beside the engine. */
const nameAbove = (index: HTMLElement, isColumn: boolean) => !isColumn && innerHeight > 500 && index.offsetHeight > 0;

/** Measure the area left free by the panels, and tell the style sheet where its middle is. */
export function measureInset(panels: Panels): Inset {
  const { bar, index, dock, inspector, inspectorOpen: open, rtl } = panels;
  const width = innerWidth;
  const small = width <= 760;
  const gap = small ? 12 : 20;
  const isSheet = small && innerHeight > 500 && open; // the inspector covers the lower half
  // The parts list stands beside the engine only on wide screens. Else its name is above the engine
  const isColumn = width >= (open ? 1440 : 1100) && panels.indexExpanded;
  const column = isColumn ? index.offsetWidth + gap * 2 : 0;
  const drawer = open && !isSheet ? inspector.offsetWidth : 0;
  const [left, right] = rtl ? [drawer, column] : [column, drawer];
  const readout = panels.running && !(small && open) ? READOUT_HEIGHT : 0;
  const sheet = isSheet ? inspector.offsetHeight + gap : 0;
  const top = nameAbove(index, isColumn) ? index.offsetTop + index.offsetHeight : bar.offsetHeight;

  const { style } = document.documentElement;
  style.setProperty('--free', `${width - left - right}px`);
  style.setProperty('--mid', `${left + (width - left - right) / 2}px`);
  return { left, right, top: top + 6, bottom: dock.offsetHeight + gap * 2 + readout + sheet };
}
