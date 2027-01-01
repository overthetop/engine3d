import type { BufferGeometry } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { bevel, bolts, boltsAround, slab } from '../shapes';

const { driveZ: Z, ringGear, pinion, top } = dims;
/** The vertical shaft turns this much faster than the crankshafts. */
const RATIO = ringGear.teeth / pinion.teeth;
const SHAFT = 0.085;
const SPRINGS = 8;
/** Middle of the spring coupling. */
const JOINT = 1.96;
/** Angle by which the upper shaft lags at phase 0. Its half of the coupling is set forward to stay between the springs. */
const LAG = dims.lead * RATIO * RAD;

/** Pinion on its shaft: "up" says on which side of its crankshaft it sits. */
function shaft(p: Part, moving: SubmarineMoving, up: 1 | -1): void {
  const spin = turning(moving, p.addGroup(0, 0, Z), up === 1 ? 'lower' : 'upper', RATIO, 'y');
  const base = up === 1 ? 0 : top;
  const at = (g: BufferGeometry, fromCrank: number) => Kit.at(g, 0, base + up * fromCrank, 0);
  const contact = (up * Math.PI) / 2;
  const turn = Kit.meshed({ teeth: ringGear.teeth }, pinion.teeth, contact, -contact);
  const gear = bevel(pinion.r, ringGear.r, pinion.teeth).rotateZ(turn);
  p.mesh('satin', [Kit.at(gear, 0, base, 0, (-up * Math.PI) / 2), at(Kit.ring(SHAFT, 0.15, 0.1, 'y', 28), 0.69)], spin);
  const long = Math.abs(JOINT - up * 0.06 - base) - 0.5;
  p.mesh('steel', [at(Kit.cyl(SHAFT, long, 'y', 28), 0.5 + long / 2)], spin);
  p.mesh('bolt', [at(Kit.hex(0.07, 0.05), 0.49)], spin);
  p.anchors.push([0, base + up * 0.66, Z + 0.15]);
}
export const lowershaft = (p: Part, moving: SubmarineMoving): void => shaft(p, moving, 1);
export const uppershaft = (p: Part, moving: SubmarineMoving): void => shaft(p, moving, -1);

/** One half of the coupling: a hub, a flange with bolts, and driving lugs that reach between the springs. */
function half(y: number, up: 1 | -1) {
  const lugs = Kit.circle(SPRINGS / 2, 0.215, up === 1 ? 0 : (Math.PI * 2) / SPRINGS).map(([x, z]) => Kit.at(slab(0.11, 0.2, 0.055, 0.008), x, y + up * 0.12, z, 0, -Math.atan2(z, x), 0)); // prettier-ignore
  return {
    satin: [
      Kit.at(Kit.ring(SHAFT, 0.3, 0.05, 'y', 40), 0, y, 0),
      Kit.at(Kit.ring(SHAFT, 0.15, 0.2, 'y', 28), 0, y - up * 0.11, 0),
      ...lugs,
    ],
    bolt: boltsAround(12, 0.275, [0, y - up * 0.025, 0], up === 1 ? -1 : 1, 0.014),
  };
}

/** Flexible coupling in the middle of the vertical drive: springs carry the load from one half to the other. */
export function springs(p: Part, moving: SubmarineMoving): void {
  const below = turning(moving, p.addGroup(0, 0, Z), 'lower', RATIO, 'y');
  const above = turning(moving, p.addGroup(0, 0, Z), 'upper', RATIO, 'y');
  const [lowerHalf, upperHalf] = [half(JOINT - 0.13, 1), half(JOINT + 0.13, -1)];
  for (const g of [...upperHalf.satin, ...upperHalf.bolt]) g.rotateY(LAG);
  for (const [spin, { satin, bolt }] of [
    [below, lowerHalf],
    [above, upperHalf],
  ] as const) {
    // prettier-ignore
    p.mesh('satin', satin, spin);
    p.mesh('bolt', bolt, spin);
  }
  const coils = Array.from({ length: SPRINGS }, (_, i) => {
    const a = ((i + 0.5) / SPRINGS) * Math.PI * 2;
    const along: Vec3 = [-Math.sin(a), 0, Math.cos(a)];
    const length = 0.1;
    const foot: Vec3 = [Math.cos(a) * 0.215 - (along[0] * length) / 2, JOINT, Math.sin(a) * 0.215 - (along[2] * length) / 2]; // prettier-ignore
    return Kit.aim(Kit.coil(0.042, 0.01, length, 4, 32, 4), foot, along);
  });
  p.mesh('zinc', coils, below);
  p.anchors.push([0, JOINT, Z + 0.3]);
}

/** A thrust and a roller bearing for each half of the shaft, in housings that bolt to the frame. */
export function drivebearings(p: Part): void {
  const race = (y: number, r0: number, r1: number, h: number) => Kit.at(Kit.ring(r0, r1, h, 'y', 22, 0), 0, y, Z);
  for (const up of [1, -1] as const) {
    const at = (fromCrank: number) => (up === 1 ? fromCrank : top - fromCrank);
    const [roller, ball] = [at(0.86), at(1.28)];
    // Roller bearing beside the pinion
    p.add('steel', race(roller, SHAFT + 0.002, 0.108, 0.1), race(roller, 0.148, 0.172, 0.1));
    p.add(
      'satin',
      ...Kit.circle(12, 0.128).map(([x, z]) => Kit.at(Kit.cyl(0.019, 0.085, 'y', 8, 0), x, roller, Z + z)),
    );
    // Thrust bearing: two rows of balls on both sides of a collar
    p.add('steel', ...[-0.045, 0, 0.045].map((o) => race(ball + o, o ? 0.1 : SHAFT + 0.002, 0.168, 0.016)));
    const sphere = Array.from({ length: 5 }, (_, i): Vec2 => [Math.cos((i / 4 - 0.5) * Math.PI) * 0.0145, Math.sin((i / 4 - 0.5) * Math.PI) * 0.0145]); // prettier-ignore
    for (const o of [-0.0225, 0.0225]) p.add('satin', ...Kit.circle(12, 0.135).map(([x, z]) => Kit.at(Kit.lathe(sphere, 6), x, ball + o, Z + z))); // prettier-ignore
    for (const y of [roller, ball]) {
      p.add('case', Kit.at(Kit.ring(0.173, 0.22, 0.14, 'y', 20, 0), 0, y, Z));
      // Plate across the well, with the bolts that hold the housing
      const s = Kit.rect(1.5, 0.62, 0.05);
      Kit.hole(s, 0, 0, 0.222);
      p.add('enamel', Kit.at(Kit.ext(s, 0.04, { bevel: 0.006, curve: 4 }), 0, y - up * 0.045, Z - 0.02, Math.PI / 2));
      p.add('case', Kit.at(Kit.ring(0.2, 0.275, 0.03, 'y', 20, 0), 0, y - up * 0.005, Z));
      p.add('bolt', ...bolts(Kit.circle(8, 0.25, 0.2).map(([x, z]): Vec3 => [x, y + up * 0.01, Z + z]), [0, up, 0], 0.016)); // prettier-ignore
    }
    p.anchors.push([0.22, ball, Z]);
  }
}
