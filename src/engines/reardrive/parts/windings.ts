import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { LEADS, TUNNEL } from '../layout';

const { slots, stackZ, motorZ } = dims;
const SLOT_ANGLE = (Math.PI * 2) / slots;
/** Slots from one side of a coil to the other: a little less than one pole of the rotor. */
const SPAN = 8;
/** Where the coils leave the core, and the height of their ends above it. */
const OUT = stackZ + 0.02;
const RISE = 0.34;
/** Radii of the two coil sides that share a slot. */
const OUTER = 0.89;
const INNER = 0.81;
/** Wires drawn for one coil. Real coils have many more, and thinner ones. */
const STRANDS: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.024, 0.004],
  [0.012, 0.022],
  [-0.012, 0.021],
  [-0.024, -0.003],
];

const polar = (r: number, a: number, z: number): Vec3 => [Math.cos(a) * r, Math.sin(a) * r, z];
/** The same scatter every time, from -1 to 1. */
const scatter = (n: number) => ((Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1) - 0.5) * 2;

/** Windings of round enameled wire, pressed into shape and tied with cord. */
export function windings(p: Part): void {
  for (let slot = 0; slot < slots; slot++) {
    const a = (slot + 0.5) * SLOT_ANGLE;
    for (const side of [-1, 1]) p.add('copperwire', ...coilEnd(slot, side));
    for (let row = 0; row < 5; row++)
      for (const dv of [-0.0115, 0.0115])
        p.add('copperwire', Kit.at(Kit.cyl(0.0115, OUT * 2, 'z', 4, 0), 0.79 + row * 0.029, dv, 0).rotateZ(a));
  }
  for (const side of [-1, 1]) {
    // Filling, so that nobody looks through the bundle
    const z = side * (OUT + 0.15);
    p.add('copperwire', Kit.at(Kit.torus(0.905, 0.075, 'z', 48, 6), 0, 0, z));
    for (let i = 0; i < slots / 2; i++) p.add('filter', cord((i * 2 + 0.5) * SLOT_ANGLE, side));
  }
  p.anchors.push([-0.65, 0.65, 0.95], [-0.65, 0.65, -0.95]);
}

/** Insulating paper in every slot. */
export function liners(p: Part): void {
  for (let slot = 0; slot < slots; slot++) p.add('filter', liner((slot + 0.5) * SLOT_ANGLE));
  p.anchors.push([0, 0.85, stackZ + 0.03]);
}

/** One end of a coil: out of its slot at the outside, over a pole, and back into another slot at the inside. */
function coilEnd(slot: number, side: number): BufferGeometry[] {
  const from = (slot + 0.5) * SLOT_ANGLE;
  const lift = RISE * (0.9 + 0.09 * scatter(slot + side * 7));
  const path = [[0, 0], [0.02, 0.18], [0.12, 0.52], [0.3, 0.86], [0.5, 1], [0.7, 0.86], [0.88, 0.52], [0.98, 0.18], [1, 0]]; // prettier-ignore
  return STRANDS.map(([dr, dz], k) => {
    const points = path.map(([t, h]): Vec3 => {
      // The coils cross at their highest point: there they change from the outer layer to the inner one
      const across = 0.5 - 0.5 * Math.cos(Math.PI * t);
      const bulge = Math.sin(Math.PI * t) * 0.045;
      const loose = 0.008 * scatter(slot * 31 + k * 5 + t * 10) * h;
      return polar(
        OUTER + (INNER - OUTER) * across + bulge + 0.06 * h * (1 - across) + dr + loose,
        from + SPAN * SLOT_ANGLE * t,
        side * (OUT + h * lift + dz * h + loose),
      );
    });
    return Kit.tube(points, 0.0125, 8, 4);
  });
}

/** Cord around the bundle. */
function cord(a: number, side: number): BufferGeometry {
  const points = Array.from({ length: 11 }, (_, i): Vec3 => {
    const t = (i / 10) * Math.PI * 2;
    const r = 0.9 + Math.cos(t) * 0.1;
    return polar(r, a + 0.05 * Math.sin(t), side * (OUT + 0.17 + Math.sin(t) * 0.165));
  });
  return Kit.tube(points, 0.008, 9, 3);
}

/** One folded paper, a little longer than its slot. */
function liner(a: number): BufferGeometry {
  const shape = Kit.rect(0.156, 0.053, 0.004, 0.85, 0);
  shape.holes.push(Kit.rectPath(0.15, 0.047, 0.003, 0.85, 0));
  return Kit.at(Kit.ext(shape, 2 * (stackZ + 0.03), { bevel: 0, curve: 1 })).rotateZ(a);
}

/** The ends of the three phases, in sleeves. */
export function leads(p: Part): void {
  const end = motorZ + 0.05;
  LEADS.forEach((y, i) => {
    const a = Math.atan2(y, TUNNEL.x);
    const start = a + (i - 1 || 0.6) * 0.5;
    const arc = Array.from({ length: 6 }, (_, k): Vec3 =>
      polar(1.035, start + ((a - start) * k) / 5, -0.86 - i * 0.045),
    );
    const path: Vec3[] = [polar(0.98, start, -0.8), ...arc, [TUNNEL.x, y, -1.02], [TUNNEL.x, y, end]];
    p.add('orange', Kit.tube(path, 0.03, 44, 10));
    p.add('copper', Kit.at(Kit.cyl(0.042, 0.1, 'z', 20), TUNNEL.x, y, end));
    p.add('copper', Kit.at(Kit.box(0.024, 0.13, 0.1, 0.004), TUNNEL.x, y, end - 0.06));
  });
  p.anchors.push([TUNNEL.x, LEADS[2], -1.03]);
}

/** Temperature sensor among the coils, with its wire. */
export function windingsensor(p: Part): void {
  const wire = Array.from({ length: 9 }, (_, i) => polar(1.045, 0.6 + i * 0.16, 0.86 + 0.02 * Math.sin(i)));
  p.add('black', Kit.tube(wire, 0.011, 30, 6), Kit.at(Kit.box(0.05, 0.08, 0.06, 0.01), 1.03, 0, 0.86).rotateZ(0.6));
  p.anchors.push([0.85, 0.58, 0.9]);
}
