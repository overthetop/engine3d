import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { TERMINAL_Z, TERMINALS } from '../layout';

const { slots, stackZ } = dims;
const SLOT_ANGLE = (Math.PI * 2) / slots;
/** Radii of the four layers of copper in a slot. */
const LAYERS = [0.803, 0.855, 0.907, 0.959];
const WIDE = 0.042;
const THICK = 0.045;
/** Slots spanned by one hairpin: one pole of the rotor. */
const SPAN = slots / 8;
const OUT = stackZ + 0.05;
/** Height of the closed bends, and of the welded ends, which stand 49 mm above the core. */
const RISE = 0.24;
const WELDED_RISE = 0.3;

const polar = (r: number, a: number, z: number): Vec3 => [Math.cos(a) * r, Math.sin(a) * r, z];
const slotAt = (slot: number) => (slot + 0.5) * SLOT_ANGLE;

/** Flat copper bar along points given as radius, angle and height. Its thickness points away from the axis. */
const flat = (points: readonly Vec3[], width = WIDE, thick = THICK): BufferGeometry =>
  Kit.bar(points.map(([r, a, z]) => polar(r, a, z)), width, thick, (i) => polar(1, points[i][1], 0)); // prettier-ignore

/** Hairpin windings: stiff flat copper bars, pushed in from the gear end, then bent and welded at the free end. */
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
      p.add('copper', flat([[middle, joint, WELDED - 0.05], [middle, joint, WELDED]], WIDE - 0.004, 0.092)); // prettier-ignore
    }
  }
  p.add('copperwire', ...copper);
  p.anchors.push([0.62, 0.62, 1.1], [0.62, 0.62, -0.95]);
}

/** Top of the welded ends. */
const WELDED = stackZ + 0.49;

/** The closed end of a hairpin: up, over by one pole, and down into the next layer. */
function hairpinBend(a: number, r0: number, r1: number): BufferGeometry {
  const over = SPAN * SLOT_ANGLE;
  const steps = [[0, 0], [0.03, 0.12], [0.2, 0.42], [0.42, 0.84], [0.5, 0.94], [0.58, 0.84], [0.8, 0.42], [0.97, 0.12], [1, 0]]; // prettier-ignore
  return flat(steps.map(([t, h]): Vec3 => [r0 + (r1 - r0) * Math.min(1, Math.max(0, (t - 0.4) * 5)), a + over * t, -OUT - h * RISE])); // prettier-ignore
}

/** An open end, twisted by half a pole to meet the end of another hairpin. */
function weldedEnd(a: number, r: number, turn: number): BufferGeometry {
  const over = (turn * SPAN * SLOT_ANGLE) / 2;
  const steps = [[0, 0], [0.06, 0.12], [0.9, 0.9], [1, 1.02], [1, 1.3]]; // prettier-ignore
  return flat(steps.map(([t, h]): Vec3 => [r, a + over * t, OUT + h * WELDED_RISE]));
}

/** Insulating paper in every slot. It shows a little at both ends. */
export function liners(p: Part): void {
  for (let slot = 0; slot < slots; slot++) {
    const shape = Kit.rect(0.22, 0.0488, 0.004, 0.882, 0);
    shape.holes.push(Kit.rectPath(0.214, 0.0444, 0.003, 0.882, 0));
    const paper = Kit.ext(shape, stackZ * 2 + 0.06, { bevel: 0, curve: 1 });
    p.add('porcelain', paper.rotateZ(slotAt(slot)));
  }
  p.anchors.push([0.62, 0.62, 0.72], [0, 0.88, -0.72]);
}

/** Bars that lead the three phases to their terminals, and the ring that joins the other ends. */
export function leads(p: Part): void {
  const arc = (r: number, from: number, to: number, z: number) =>
    flat(Array.from({ length: 13 }, (_, i): Vec3 => [r, from + ((to - from) * i) / 12, z]), 0.04, 0.05); // prettier-ignore
  TERMINALS.forEach(([x, y], i) => {
    const a = Math.atan2(y, x);
    const foot = a - (i + 1) * 4 * SLOT_ANGLE;
    const z = 0.82 + i * 0.06;
    p.add('copperwire', arc(1.06, foot, a, z), flat([[0.99, foot, 0.77], [1.03, foot, 0.79], [1.06, foot, z]])); // prettier-ignore
    // Coated where it passes the wall of the bearing shield, then folded inward to the screw
    const out: Vec3[] = [[1.06, a, z], [1.06, a, TERMINAL_Z - 0.04], [1.03, a, TERMINAL_Z], [Math.hypot(x, y), a, TERMINAL_Z]]; // prettier-ignore
    p.add('orange', Kit.bar(out.map(([r, angle, h]) => polar(r, angle, h)), 0.15, 0.035, (k) => (k < 2 ? polar(1, a, 0) : [0, 0, 1]))); // prettier-ignore
    p.add('copper', Kit.at(Kit.ring(0.03, 0.078, 0.037, 'z', 24, 0.004), x, y, TERMINAL_Z));
  });
  p.add('copperwire', arc(1.06, Math.PI * 1.15, Math.PI * 1.85, 0.86));
  for (const t of [1.15, 1.5, 1.85])
    p.add('copperwire', flat([[0.99, Math.PI * t, 0.77], [1.06, Math.PI * t, 0.82], [1.06, Math.PI * t, 0.87]])); // prettier-ignore
  p.anchors.push([...TERMINALS[1], TERMINAL_Z], [0, -1.06, 0.86]);
}
