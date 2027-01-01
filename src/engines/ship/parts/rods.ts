import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { collect, type ShipMoving } from '../moving';
import { bar, nut, pinAnchor, pipe } from '../shapes';

const L = dims.rodL;
const PIN = 0.246;
const CROSS = 0.183;
const COUNT = dims.bores.length;

const arc = (r: number, from: number, to: number, n = 12): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

/** Connecting rods with the fixed half of both bearings (origin at the crankpin). */
export function rods(p: Part, moving: ShipMoving): void {
  // Broad foot above the crankpin: shoulders for the studs, then a taper into the shaft
  const foot = Kit.poly([...arc(PIN + 0.008, 0, Math.PI).toReversed(), [0.335, 0.003], [0.335, 0.26], [0.29, 0.285], [0.22, 0.34], [0.1, 0.5], [0.085, 0.6], [-0.085, 0.6], [-0.1, 0.5], [-0.22, 0.34], [-0.29, 0.285], [-0.335, 0.26], [-0.335, 0.003]]); // prettier-ignore
  const lower = Kit.poly([...arc(CROSS + 0.006, Math.PI, Math.PI * 2).toReversed().map(([x, y]): Vec2 => [x, y + L]), ...arc(0.283, Math.PI, Math.PI * 2).map(([x, y]): Vec2 => [x, y + L])]); // prettier-ignore
  const shaft = Kit.lathe(
    [
      [0.086, 0.5],
      [0.086, L - 0.4],
      [0.1, L - 0.32],
      [0.15, L - 0.24],
      [0.15, L - 0.2],
    ],
    20,
  );
  const { position } = shaft.attributes;
  for (let i = 0; i < position.count; i++) position.setZ(i, Math.max(-0.083, Math.min(0.083, position.getZ(i))));
  const forged = [
    Kit.ext(foot, 0.166, { bevel: 0.01, crease: 0.4 }),
    Kit.ext(lower, 0.4, { bevel: 0.01, crease: 0.4 }),
    Kit.crease(shaft, 0.6),
  ];
  const metal = [
    Kit.ext(Kit.poly([...arc(PIN + 0.009, 0, Math.PI), ...arc(PIN, 0, Math.PI).toReversed()]), 0.17, { bevel: 0, crease: 0.4 }), // prettier-ignore
    Kit.at(Kit.ext(Kit.poly([...arc(CROSS + 0.007, Math.PI, Math.PI * 2), ...arc(CROSS, Math.PI, Math.PI * 2).toReversed()]), 0.41, { bevel: 0, crease: 0.4 }), 0, L, 0), // prettier-ignore
  ];
  collect(moving, 'onRod', p.instanced({ forged, ringB: metal }, COUNT));
  dims.bores.forEach((z) => p.anchors.push([0, 1.1, z]));
}

/** Lower halves of the crankpin bearings, with the studs that hold them. */
export function bigends(p: Part, moving: ShipMoving): void {
  const cap = Kit.poly([...arc(0.33, Math.PI + 0.35, Math.PI * 2 - 0.35), [0.335, -0.1], [0.335, -0.003], ...arc(PIN + 0.008, 0, -Math.PI), [-0.335, -0.003], [-0.335, -0.1]]); // prettier-ignore
  const metal = Kit.poly([...arc(PIN + 0.009, Math.PI, Math.PI * 2), ...arc(PIN, Math.PI, Math.PI * 2).toReversed()]);
  const [bolt, satin]: BufferGeometry[][] = [[], []];
  for (const x of [-0.296, 0.296])
    for (const z of [-0.042, 0.042]) {
      bolt.push(...nut(0.026, 0.05).map((g) => Kit.at(g, x, 0.283, z)));
      satin.push(Kit.at(Kit.cyl(0.015, 0.48, 'y', 8, 0), x, 0.15, z));
    }
  const pieces = {
    forged: [Kit.ext(cap, 0.166, { bevel: 0.01, crease: 0.4 })],
    ringB: [Kit.ext(metal, 0.17, { bevel: 0, crease: 0.4 })],
    bolt,
    satin,
  };
  collect(moving, 'onRod', p.instanced(pieces, COUNT));
  dims.bores.forEach((z, i) => p.anchors.push([...crankpin(i), z]));
}

/** Where a crankpin is at phase 0, for the labels. */
function crankpin(i: number): Vec2 {
  const a = (-dims.tdcOffset[i] * Math.PI) / 180;
  return [Math.sin(a) * dims.crankR, Math.cos(a) * dims.crankR - 0.3];
}

/** Caps of the crosshead bearings, in one piece with a cut-out for the foot of the piston rod (origin at the crankpin). */
export function xbearings(p: Part, moving: ShipMoving): void {
  const open = 0.72; // angle up to which the cap is whole; above it, only two narrow bridges remain
  const forged: BufferGeometry[] = [];
  const ringB: BufferGeometry[] = [];
  for (const s of [1, -1]) {
    const cheek = Kit.poly([...arc(0.283, 0.003, open, 8), ...arc(CROSS + 0.006, open, 0.003, 8)].map(([x, y]): Vec2 => [x * s, y + L])); // prettier-ignore
    forged.push(Kit.ext(cheek, 0.4, { bevel: 0.008, crease: 0.4 }));
    const bridge = Kit.poly([...arc(0.262, open - 0.02, Math.PI - open + 0.02, 8), ...arc(CROSS + 0.006, Math.PI - open + 0.02, open - 0.02, 8)].map(([x, y]): Vec2 => [x, y + L])); // prettier-ignore
    forged.push(Kit.at(Kit.ext(bridge, 0.09, { bevel: 0.008, crease: 0.4 }), 0, 0, s * 0.155));
    const metal = Kit.poly([...arc(CROSS + 0.007, 0.003, Math.PI - 0.003, 12), ...arc(CROSS, Math.PI - 0.003, 0.003, 12)].map(([x, y]): Vec2 => [x, y + L])); // prettier-ignore
    ringB.push(Kit.at(Kit.ext(metal, 0.085, { bevel: 0, crease: 0.4 }), 0, 0, s * 0.16));
  }
  const [bolt, satin]: BufferGeometry[][] = [[], []];
  for (const x of [-0.237, 0.237])
    for (const z of [-0.13, 0.13]) {
      bolt.push(...nut(0.026, 0.05).map((g) => Kit.at(g, x, L + 0.135, z)));
      satin.push(Kit.at(Kit.cyl(0.015, 0.36, 'y', 8, 0), x, L + 0.06, z));
    }
  collect(moving, 'onRod', p.instanced({ forged, ringB, bolt, satin }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, CROSS)));
}

/** Crosshead pins (origin at the pin). The flat on top carries the foot of the piston rod. */
export function crossheads(p: Part, moving: ShipMoving): void {
  const r = CROSS - 0.002;
  const flat = Math.asin(0.117 / r);
  const middle = Kit.poly(arc(r, Math.PI - flat, Math.PI * 2 + flat, 24));
  const ends = [-1, 1].map((s) => Kit.at(Kit.cyl(r, 0.118, 'z', 28), 0, 0, s * 0.181));
  const trunnions = [-1, 1].map((s) => Kit.at(Kit.cyl(0.13, 0.085, 'z', 22), 0, 0, s * 0.28));
  collect(moving, 'onPin', p.instanced({ steel: [Kit.ext(middle, 0.244, { bevel: 0, crease: 0.4 }), ...ends, ...trunnions], dark: [-1, 1].map((s) => Kit.at(Kit.cyl(0.022, 0.004, 'z', 10, 0), 0, 0, s * 0.3235))}, COUNT)); // prettier-ignore
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, 0)));
}

/** Guide shoes on both ends of the pin, lined with white metal. */
export function shoes(p: Part, moving: ShipMoving): void {
  const forged: BufferGeometry[] = [];
  const ringB: BufferGeometry[] = [];
  const bolt: BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    const plate = Kit.poly([[-0.305, -0.255], [0.305, -0.255], [0.305, 0.255], [0.19, 0.265], [-0.19, 0.265], [-0.305, 0.255]]); // prettier-ignore
    Kit.hole(plate, 0, 0, 0.131);
    forged.push(Kit.at(Kit.ext(plate, 0.07, { bevel: 0.006, curve: 9 }), 0, 0, s * 0.279));
    for (const x of [-1, 1]) {
      ringB.push(bar(0.016, 0.5, 0.072, x * 0.313, 0, s * 0.279));
      for (const y of [-0.17, 0.17]) bolt.push(Kit.at(Kit.cyl(0.016, 0.014, 'z', 5, 0), x * 0.2, y, s * 0.319));
    }
    bolt.push(...Kit.circle(6, 0.15).map(([x, y]) => Kit.at(Kit.cyl(0.014, 0.014, 'z', 5, 0), x, y, s * 0.319)));
  }
  collect(moving, 'onPin', p.instanced({ forged, ringB, bolt }, COUNT));
  dims.bores.forEach((_, i) => p.anchors.push(pinAnchor(i, 0, 0.3)));
}

/** Where the telescopic pipes stand beside the crank webs, seen from the cylinder's axis. */
export const TELESCOPE = { x: 0.27, z: 0.243 };

/** Telescopic pipes: a fixed inner one below the cylinder frame, and an outer one that travels with the crosshead. */
export function telescopes(p: Part, moving: ShipMoving): void {
  const { x, z: dz } = TELESCOPE;
  const moved = [Kit.at(Kit.ring(0.0115, 0.015, 1.64, 'y', 9, 0), x, -0.55, dz)];
  const gland = [Kit.at(Kit.ring(0.012, 0.026, 0.06, 'y', 10, 0), x, 0.27, dz)];
  const arm = [Kit.at(bar(0.07, 0.03, 0.05), x - 0.02, 0.25, dz)];
  collect(moving, 'onPin', p.instanced({ satin: moved, brass: gland, forged: arm }, COUNT));
  for (const z of dims.bores) {
    p.add('steel', pipe(0.0095, [x, 2.76, z + dz], [x, 1.0, z + dz], 12));
    p.add('bolt', Kit.at(Kit.ring(0.01, 0.045, 0.02, 'y', 14, 0), x, 2.735, z + dz));
    p.add('copper', Kit.tube([[x, 2.72, z + dz], [x + 0.06, 2.7, z + dz + 0.01], [0.42, 2.68, z + 0.27], [0.62, 2.68, z + 0.27]], 0.014, 14, 8)); // prettier-ignore
    p.anchors.push([x, 2.6, z + dz]);
  }
}
