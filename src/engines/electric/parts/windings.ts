import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { LEAD_Z, LEADS } from '../layout';
import { bar } from '../shapes';

const { slots, stackZ } = dims;
const SLOT_ANGLE = (Math.PI * 2) / slots;
/** Radii of the four layers of copper in a slot. */
const LAYERS = [0.803, 0.855, 0.907, 0.959];
const WIDE = 0.042;
const THICK = 0.045;
/** Slots spanned by one hairpin: one pole of the rotor. */
const SPAN = slots / 8;
const OUT = stackZ + 0.05;
const RISE = 0.24;

const polar = (r: number, a: number, z: number): Vec3 => [Math.cos(a) * r, Math.sin(a) * r, z];
const slotAt = (slot: number) => (slot + 0.5) * SLOT_ANGLE;

/** Flat copper bar along points given as radius, angle and height. Its thickness points away from the axis. */
const flat = (points: readonly Vec3[], width = WIDE, thick = THICK): BufferGeometry =>
  bar(points.map(([r, a, z]) => polar(r, a, z)), width, thick, (i) => polar(1, points[i][1], 0)); // prettier-ignore

/** Hairpin windings: stiff flat copper bars, pushed in from one end, then bent and welded at the other. */
export function windings(p: Part): void {
  const copper: BufferGeometry[] = [];
  for (let slot = 0; slot < slots; slot++) {
    const a = slotAt(slot);
    for (const r of LAYERS) copper.push(flat([[r, a, -OUT], [r, a, OUT]])); // prettier-ignore
    for (const inner of [0, 2]) {
      copper.push(hairpinBend(a, LAYERS[inner], LAYERS[inner + 1]));
      const ends = [-1, 1].map((turn) => weldedEnd(a, LAYERS[inner + (turn + 1) / 2], turn));
      copper.push(...ends);
      // Bare ends of two bars, joined by a drop of molten copper
      const joint = a + (SPAN / 2) * SLOT_ANGLE;
      const middle = (LAYERS[inner] + LAYERS[inner + 1]) / 2;
      p.add('copper', flat([[middle, joint, -OUT - RISE - 0.03], [middle, joint, -OUT - RISE - 0.09]], WIDE - 0.004, 0.092)); // prettier-ignore
    }
    p.add('porcelain', liner(a, 1), liner(a, -1));
  }
  p.add('copperwire', ...copper);
  connections(p);
  p.anchors.push([0.62, 0.62, 0.98], [0.62, 0.62, -0.95]);
}

/** The closed end of a hairpin: up, over by one pole, and down into the next layer. */
function hairpinBend(a: number, r0: number, r1: number): BufferGeometry {
  const over = SPAN * SLOT_ANGLE;
  const steps = [[0, 0], [0.03, 0.12], [0.2, 0.42], [0.42, 0.84], [0.5, 0.94], [0.58, 0.84], [0.8, 0.42], [0.97, 0.12], [1, 0]]; // prettier-ignore
  return flat(steps.map(([t, h]): Vec3 => [r0 + (r1 - r0) * Math.min(1, Math.max(0, (t - 0.4) * 5)), a + over * t, OUT + h * RISE])); // prettier-ignore
}

/** An open end, twisted by half a pole to meet the end of another hairpin. */
function weldedEnd(a: number, r: number, turn: number): BufferGeometry {
  const over = (turn * SPAN * SLOT_ANGLE) / 2;
  const steps = [[0, 0], [0.06, 0.12], [0.9, 0.9], [1, 1.02], [1, 1.16]]; // prettier-ignore
  return flat(steps.map(([t, h]): Vec3 => [r, a + over * t, -OUT - h * RISE]));
}

/** Insulating paper that shows a little at each end of a slot. */
function liner(a: number, side: number): BufferGeometry {
  const shape = Kit.rect(0.22, 0.056, 0.004, 0.882, 0);
  shape.holes.push(Kit.rectPath(0.212, 0.048, 0.003, 0.882, 0));
  return Kit.at(Kit.ext(shape, 0.03, { bevel: 0, curve: 1 }), 0, 0, side * (stackZ + 0.015)).rotateZ(a);
}

/** The three ends that leave for the inverter, the ring that joins the other three, and a temperature sensor. */
function connections(p: Part): void {
  const arc = (r: number, from: number, to: number, z: number) =>
    flat(
      Array.from({ length: 13 }, (_, i): Vec3 => [r, from + ((to - from) * i) / 12, z]),
      0.04,
      0.05,
    );
  LEADS.forEach((x, i) => {
    const a = Math.atan2(1, x);
    const foot = Math.PI / 2 - (i - 1) * 6 * SLOT_ANGLE * 1.2;
    p.add(
      'copperwire',
      arc(1.03, foot, a, 0.78 + i * 0.055),
      flat([[0.96, foot, 0.73], [0.99, foot, 0.76], [1.03, foot, 0.78 + i * 0.055]]), // prettier-ignore
      flat([[1.02, a, 0.78 + i * 0.055], [1.04, a, 0.86], [1.04, a, LEAD_Z - 0.03]], 0.07, 0.04), // prettier-ignore
    );
    p.add('copper', Kit.at(Kit.box(0.2, 0.2, 0.035, 0.006), x, 1.1, LEAD_Z - 0.03));
    p.add(
      'zinc',
      Kit.bolt(0.034, 0.045).map((g) => Kit.at(g, x, 1.1, LEAD_Z + 0.035, Math.PI / 2)),
    );
  });
  p.add('copperwire', arc(1.03, Math.PI * 1.15, Math.PI * 1.85, 0.82));
  for (const t of [1.15, 1.5, 1.85])
    p.add('copperwire', flat([[0.96, Math.PI * t, 0.73], [1.03, Math.PI * t, 0.8], [1.03, Math.PI * t, 0.83]])); // prettier-ignore
  const wire = Array.from({ length: 9 }, (_, i) => polar(1.03, -0.5 + i * 0.16, 0.86 + 0.02 * Math.sin(i)));
  p.add('black', Kit.tube(wire, 0.012, 30, 6), Kit.at(Kit.box(0.1, 0.05, 0.06, 0.01), ...wire[0]));
}
