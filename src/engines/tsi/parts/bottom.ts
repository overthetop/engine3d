/* What turns in the block: crankshaft, bearings, and what is bolted to either end. */
import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims } from '../dims';
import type { TsiMoving } from '../moving';
import { HALF } from '../shapes';

/** z of the front face of the timing belt's lower cover, and of the flywheel. */
const PULLEY_Z = 2.52;
const FLYWHEEL_Z = -2.02;
/** Journals of 48 mm, as in the engine family. */
const JOURNAL = 0.24;

/** Forged crankshaft with five bearings and a counterweight on every second web. */
export function crank(p: Part, moving: TsiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const r = dims.crankR;
  const pieces: Record<'forged' | 'steel' | 'dark', BufferGeometry[]> = { forged: [], steel: [], dark: [] };
  dims.bores.forEach((z, i) => {
    const angle = dims.tdcOffset[i] * RAD;
    const [x, y] = [-Math.sin(angle) * r, Math.cos(angle) * r];
    for (const s of [-1, 1]) {
      // Four counterweights in all: at both ends, and beside the middle bearing
      const heavy = i === 0 || i === 3 ? Math.sign(z) === s : Math.sign(z) === -s;
      pieces.forged.push(Kit.at(Kit.ext(web(heavy), 0.165, { bevel: 0.018, curve: 14, round: 2 }), 0, 0, z + s * 0.222, 0, 0, angle)); // prettier-ignore
      const side = angle + s * 1.2;
      pieces.dark.push(Kit.at(Kit.cyl(0.018, 0.008, 'x', 8, 0), x - Math.sin(side) * (JOURNAL - 0.002), y + Math.cos(side) * (JOURNAL - 0.002), z + s * 0.05, 0, 0, side + Math.PI / 2)); // prettier-ignore
    }
    pieces.steel.push(Kit.at(Kit.cyl(JOURNAL, 0.29, 'z', 36), x, y, z));
  });
  for (const z of dims.mains) pieces.steel.push(Kit.at(Kit.cyl(JOURNAL, 0.22, 'z', 36), 0, 0, z));
  // Snout for the wheels at the belt end, and the flange for the flywheel
  pieces.steel.push(Kit.at(Kit.cyl(0.17, 0.75, 'z', 30), 0, 0, 2.02), Kit.at(Kit.cyl(0.35, 0.18, 'z', 40), 0, 0, -1.83)); // prettier-ignore
  for (const [x, y] of Kit.circle(8, 0.25)) pieces.dark.push(Kit.at(Kit.cyl(0.032, 0.004, 'z', 10, 0), x, y, -1.921));
  p.mesh('forged', pieces.forged, spin);
  p.mesh('steel', pieces.steel, spin);
  p.mesh('dark', pieces.dark, spin);
  p.anchors.push([0, 0, 1.64], [0, 0, 0], [0, 0, -1.64]);
}

/** Crank web with the throw up. */
function web(heavy: boolean): Shape {
  const s = new Shape();
  s.absarc(0, dims.crankR, 0.29, -0.2, Math.PI + 0.2, false);
  s.lineTo(-0.31, 0.02);
  if (heavy) {
    s.lineTo(-0.53, -0.24);
    s.absarc(0, 0, 0.62, Math.PI + 0.42, -0.42, false);
    s.lineTo(0.53, -0.24);
  } else s.absarc(0, 0, 0.32, Math.PI, 0, false);
  s.lineTo(0.31, 0.02);
  return s;
}

/** Two half shells for each main bearing, and thrust washers at the middle one. */
export function mainbearings(p: Part): void {
  for (const z of dims.mains) {
    for (const upper of [true, false]) {
      const s = new Shape();
      const [from, to] = upper ? [0.01, Math.PI - 0.01] : [Math.PI + 0.01, Math.PI * 2 - 0.01];
      s.absarc(0, 0, 0.27, from, to, false);
      s.absarc(0, 0, JOURNAL + 0.003, to, from, true);
      p.add(upper ? 'bronze' : 'satin', Kit.at(Kit.ext(s, 0.17, { bevel: 0.004, curve: 18 }), 0, 0, z));
      // The lug that keeps a shell from turning
      const turn = upper ? 0.06 : Math.PI + 0.06;
      p.add(
        'satin',
        Kit.at(Kit.box(0.012, 0.03, 0.05, 0.002), Math.cos(turn) * 0.272, Math.sin(turn) * 0.272, z + 0.04),
      );
      if (z === 0) for (const side of [-1, 1]) p.add('copper', Kit.at(Kit.ext(washer(upper), 0.014, { bevel: 0, curve: 16 }), 0, 0, side * 0.103)); // prettier-ignore
    }
    p.add('dark', Kit.at(Kit.cyl(0.022, 0.006, 'y', 10, 0), 0, 0.269, z));
    p.anchors.push([0, -0.26, z]);
  }
}

function washer(upper: boolean): Shape {
  const s = new Shape();
  const [from, to] = upper ? [0.1, Math.PI - 0.1] : [Math.PI + 0.1, Math.PI * 2 - 0.1];
  s.absarc(0, 0, 0.35, from, to, false);
  s.absarc(0, 0, 0.272, to, from, true);
  return s;
}

/** Vibration damper: an iron ring on rubber around the hub, and the one bolt that clamps everything on the snout. */
export function damper(p: Part, moving: TsiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const put = (g: BufferGeometry) => Kit.at(g, 0, 0, PULLEY_Z);
  const face = Kit.poly(Kit.circle(64, 0.56));
  Kit.hole(face, 0, 0, 0.13);
  for (const [x, y] of Kit.circle(5, 0.37)) Kit.hole(face, x, y, 0.09);
  p.mesh('forged', [put(Kit.ext(face, 0.07, { bevel: 0.01, curve: 12 })), put(Kit.ring(0.13, 0.2, 0.3, 'z', 36)), put(Kit.ring(0.52, 0.58, 0.24, 'z', 64))], spin); // prettier-ignore
  p.mesh('rubber', [put(Kit.ring(0.578, 0.61, 0.22, 'z', 64, 0))], spin);
  // The outer ring is smooth: the hybrid has no belt here
  p.mesh('aluDark', [put(Kit.lathe([[0.608, -0.13], [0.735, -0.13], [0.75, -0.11], [0.75, 0.11], [0.735, 0.13], [0.608, 0.13], [0.608, -0.13]], 72, 'z'))], spin); // prettier-ignore
  p.mesh('zinc', [put(Kit.at(Kit.ring(0.1, 0.19, 0.04, 'z', 32), 0, 0, 0.17)), put(Kit.at(Kit.hex(0.11, 0.1, 'z'), 0, 0, 0.23))], spin); // prettier-ignore
  p.mesh('yellow', [put(Kit.at(Kit.box(0.02, 0.09, 0.012, 0.002), 0, 0.67, 0.131))], spin);
  p.anchors.push([0, 0, PULLEY_Z + 0.2]);
}

/** Flywheel with ring of springs, and the encoder ring that the speed sensor reads. */
export function flywheel(p: Part, moving: TsiMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const at = (g: BufferGeometry, z = 0) => Kit.at(g, 0, 0, FLYWHEEL_Z + z);
  p.mesh('forged', [at(Kit.lathe([[0.14, 0.06], [0.14, -0.02], [0.44, -0.02], [0.6, -0.1], [1.1, -0.1], [1.15, -0.06], [1.15, 0.08], [1.1, 0.1], [0.62, 0.1], [0.46, 0.06], [0.14, 0.06]], 72, 'z'))], spin); // prettier-ignore
  const plate = Kit.poly(Kit.circle(72, 1.06));
  Kit.hole(plate, 0, 0, 0.36);
  for (const [x, y] of Kit.circle(8, 0.56, 0.2)) Kit.hole(plate, x, y, 0.06);
  p.mesh('satin', [at(Kit.ext(plate, 0.05, { bevel: 0.01, curve: 10 }), -0.145)], spin);
  p.mesh('zinc', [at(Kit.ring(0.9, 1.12, 0.02, 'z', 72), -0.112)], spin);
  // Arc springs, seen through the windows of the plate
  p.mesh(
    'steel',
    [0, Math.PI].map((turn) => arcSpring(turn, 0.8, FLYWHEEL_Z - 0.1)),
    spin,
  );
  p.mesh('bolt', Kit.circle(8, 0.25).flatMap(([x, y]) => Kit.boltAt(0.045, 0.06, x, y, FLYWHEEL_Z - 0.06, -Math.PI / 2)), spin); // prettier-ignore
  // Splined hub toward the hybrid module
  p.mesh('steel', [at(Kit.gear(0.15, 26, 0.16, { bore: 0.1, depth: 0.016, bevel: 0.003 }), -0.2), at(Kit.ring(0.15, 0.37, 0.03, 'z', 40), -0.15)], spin); // prettier-ignore
  p.anchors.push([0, 0.9, FLYWHEEL_Z]);
}

function arcSpring(turn: number, radius: number, z: number): BufferGeometry {
  const steps = 130;
  return Kit.tube(
    Array.from({ length: steps }, (_, i) => {
      const a = turn + 0.2 + (i / (steps - 1)) * (Math.PI - 0.4);
      const c = (i / (steps - 1)) * Math.PI * 2 * 18;
      const r = radius + Math.cos(c) * 0.045;
      return [Math.cos(a) * r, Math.sin(a) * r, z + Math.sin(c) * 0.03] as const;
    }),
    0.013,
    180,
    3,
  );
}

/** Aluminum flange with the seal of the crankshaft and the ring of magnets for the speed sensor. */
export function rearflange(p: Part): void {
  const z = -HALF - 0.03;
  const s = Kit.poly([[-0.7, -0.5], [0.7, -0.5], [0.72, 0.12], [0.46, 0.56], [-0.46, 0.56], [-0.72, 0.12]]); // prettier-ignore
  Kit.hole(s, 0, 0, 0.42);
  p.add('diecast', Kit.at(Kit.ext(s, 0.05, { curve: 20 }), 0, 0, z));
  p.add('rubber', Kit.at(Kit.ring(0.352, 0.425, 0.045, 'z', 44), 0, 0, z));
  p.add('dark', Kit.at(Kit.ring(0.36, 0.415, 0.014, 'z', 60, 0), 0, 0, z - 0.03));
  p.add('zinc', Kit.boltsOn([[-0.62, -0.42], [0.62, -0.42], [-0.64, 0.08], [0.64, 0.08], [0.4, 0.48], [-0.4, 0.48]], z - 0.025, -1, 0.028)); // prettier-ignore
  // Seat of the speed sensor
  p.add('diecast', Kit.at(Kit.box(0.2, 0.18, 0.08, 0.02), 0.62, 0.36, z - 0.045, 0, 0, 0.535));
  p.anchors.push([0, 0.5, z]);
}
