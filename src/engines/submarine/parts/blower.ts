import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, onBothSides, plate, rotorOutline, slab, twisted } from '../shapes';
import { RECEIVER } from './air';
import { FRAME } from './block';

const { rotorY, rotorZ, timingZ, blowerGear, top } = dims;
const [Z0, Z1] = rotorZ;
const LENGTH = Z1 - Z0;
const MID = (Z0 + Z1) / 2;
const [LOW, HIGH] = rotorY;
const BORE = 0.472;
/** Each rotor twists by 60° from end to end, so that the air leaves without pulsing. */
const TWIST = Math.PI / 3;
const RATIO = blowerGear.teeth / blowerGear.drivenTeeth;
const COVER = -5.28;

/** Both bores of the casing as one outline. */
function bores(r: number): Vec2[] {
  const middle = (LOW + HIGH) / 2;
  const open = Math.acos((HIGH - middle) / r);
  const arc = (cy: number, from: number): Vec2[] =>
    Array.from({ length: 17 }, (_, i) => {
      const a = from + ((2 * Math.PI - 2 * open) * i) / 16;
      return [Math.cos(a) * r, cy + Math.sin(a) * r];
    });
  return [...arc(HIGH, open - Math.PI / 2), ...arc(LOW, open + Math.PI / 2)];
}
const around = (r: number, grow = 0) => Kit.hull([[0, LOW, r], [0, HIGH, r]], grow, 28); // prettier-ignore

/** Casing of the rotors with its ribs, the housing of its gears, and the air spaces above and below. */
export function blower(p: Part): void {
  const casing = Kit.poly(around(0.52));
  casing.holes.push(Kit.holeOf(bores(BORE)));
  p.add('enamel', Kit.at(Kit.ext(casing, LENGTH, { bevel: 0.006 }), 0, 0, MID));
  for (let i = 0; i < 8; i++) p.add('enamel', Kit.wall(around(0.575), around(0.515), Z0 + 0.12 + i * 0.145, Z0 + 0.15 + i * 0.145, 0.005)); // prettier-ignore
  p.add('enamel', Kit.wall(around(0.61), around(0.48), Z0, Z0 + 0.045), Kit.wall(around(0.61), around(0.48), Z1 - 0.045, Z1)); // prettier-ignore
  // Inlet above the rotors, outlet below
  p.add('enamel', Kit.at(Kit.loft([{ y: 4.1, w: 0.62, d: LENGTH - 0.16, r: 0.05 }, { y: 4.3, w: 0.76, d: LENGTH - 0.12, r: 0.08 }, { y: 4.78, w: 0.76, d: LENGTH - 0.12, r: 0.08 }, { y: 4.78, w: 0.86, d: LENGTH - 0.02, r: 0.08 }, { y: 4.82, w: 0.86, d: LENGTH - 0.02, r: 0.08 }]), 0, 0, MID)); // prettier-ignore
  p.add('enamel', Kit.at(Kit.loft([{ y: 2.3, w: 0.78, d: 0.96, r: 0.1 }, { y: 2.34, w: 0.84, d: 1.02, r: 0.1 }, { y: 2.66, w: 0.66, d: LENGTH - 0.14, r: 0.05 }]), 0, 0, MID)); // prettier-ignore
  // Housing of the gears and the arched flange on the engine
  const gears = (grow: number) => Kit.hull([[0, top, 0.63], [0, LOW, 0.5]], grow, 32); // prettier-ignore
  p.add('enamel', Kit.wall(gears(0.03), gears(0), -3.0, Z1 + 0.01));
  const back = Kit.poly(gears(0.03));
  back.holes.push(Kit.holeOf(around(0.5)));
  p.add('enamel', Kit.at(Kit.ext(back, 0.03, { bevel: 0.006 }), 0, 0, Z1 + 0.015));
  const half = FRAME.wide - 0.03;
  const arch = Array.from({ length: 17 }, (_, i): Vec2 => {
    const a = (i / 16) * Math.PI;
    return [Math.cos(a) * half, 3.86 + Math.sin(a) * 0.8];
  });
  const flange = Kit.poly([...arch, [-half, 2.36], [half, 2.36]]);
  flange.holes.push(Kit.holeOf(gears(0)));
  p.add('enamel', Kit.at(Kit.ext(flange, 0.045, { bevel: 0.006 }), 0, 0, -2.981));
  const rim: Vec2[] = [...arch.map(([x, y]): Vec2 => [x * 0.95, y - 0.03]), [-half * 0.95, 2.41], [half * 0.95, 2.41]];
  p.add('bolt', ...bolts(Kit.along(rim, 0.25).map(([x, y]): Vec3 => [x, y, -3.003]), [0, 0, -1], 0.018)); // prettier-ignore
  p.add(
    'bolt',
    ...bolts(
      Kit.along(around(0.585), 0.24).map(([x, y]): Vec3 => [x, y, Z0]),
      [0, 0, -1],
      0.015,
    ),
  );
  onBothSides((s) => {
    // Brackets under the overhanging end
    p.add('enamel', Kit.at(Kit.ext(Kit.poly([[0, 0], [0.5, 0.1], [0.5, 0.3], [0, 0.3]]), 0.035, { bevel: 0.006 }).rotateY(Math.PI / 2), s * 0.5, 2.32, -3.0)); // prettier-ignore
  });
  plate(p, ['SCAVENGING BLOWER', '1200 RPM'], [0.3, 0.12], [0.5815, 3.4, MID], Math.PI / 2);
  p.anchors.push([0.55, 3.4, MID], [-0.55, 3.4, MID]);
}

/** Outer cover over the bearings of the rotors. */
export function blowercover(p: Part): void {
  const outline = around(0.5);
  p.add('enamel', Kit.wall(outline, around(0.47), COVER + 0.02, Z0 - 0.045, 0.006));
  p.add('enamel', Kit.at(Kit.ext(Kit.poly(around(0.5, -0.004)), 0.035, { bevel: 0.014 }), 0, 0, COVER + 0.0175));
  p.add('enamel', Kit.wall(around(0.61), around(0.48), Z0 - 0.046, Z0 - 0.002));
  p.add('bolt', ...bolts(Kit.along(around(0.585), 0.24).map(([x, y]): Vec3 => [x, y, Z0 - 0.046]), [0, 0, -1], 0.015)); // prettier-ignore
  p.add('enamel', Kit.at(slab(0.5, 0.05, 0.03, 0.008), 0, (LOW + HIGH) / 2, COVER - 0.01));
  // Plates of the bearings, which carry the ends of the rotor shafts
  for (const y of rotorY) {
    p.add('case', Kit.at(Kit.ring(0.1, 0.24, 0.05, 'z', 32), 0, y, Z0 - 0.08));
    p.add('steel', Kit.at(Kit.ring(0.081, 0.1, 0.08, 'z', 28), 0, y, Z0 - 0.09));
  }
  p.anchors.push([0, (LOW + HIGH) / 2, COVER]);
}

/** Intake silencer on top of the blower, with louvers on both sides. */
export function silencer(p: Part): void {
  const y = 5.16;
  p.add('enamel', Kit.at(slab(0.84, 0.05, LENGTH - 0.02, 0.008), 0, 4.848, MID));
  p.add(
    'pan',
    Kit.at(Kit.ext(Kit.rect(1.0, 0.56, 0.2), LENGTH + 0.02, { bevel: 0.03, round: 3, curve: 8 }), 0, y, MID),
  );
  onBothSides((s) => {
    p.add('dark', Kit.at(slab(0.02, 0.34, LENGTH - 0.22, 0), s * 0.493, y, MID));
    for (let i = 0; i < 10; i++) p.add('satin', Kit.at(slab(0.05, 0.008, LENGTH - 0.2, 0), s * 0.512, y - 0.15 + i * 0.034, MID, 0, 0, -s * 0.6)); // prettier-ignore
    for (const o of [-1, 0, 1]) p.add('pan', Kit.at(slab(0.05, 0.38, 0.03, 0.006), s * 0.51, y, MID + o * (LENGTH / 2 - 0.1))); // prettier-ignore
  });
  p.add('bolt', ...bolts([-0.3, 0.3].flatMap((x) => [-0.45, -0.15, 0.15, 0.45].map((z): Vec3 => [x, y + 0.28, MID + z])), [0, 1, 0], 0.018)); // prettier-ignore
  p.anchors.push([0, y + 0.28, MID]);
}

/** Ducts from the outlet of the blower to the air receivers on both sides. */
export function ducts(p: Part): void {
  const x = RECEIVER.x + 0.04;
  onBothSides((s, bank) => {
    const add = (...args: Parameters<Part['add']>) => p.addBank(bank, ...args);
    add('enamel', Kit.tube([[s * 0.36, 2.47, MID], [s * 0.55, 2.47, MID + 0.02], [s * 0.78, 2.52, MID + 0.16], [s * 0.94, 2.66, MID + 0.5], [s * 0.99, 2.86, -3.3], [s * x, 3.0, -2.9], [s * x, 3.06, -2.5], [s * x, 3.08, -2.19]], 0.15, 26, 16)); // prettier-ignore
    add('enamel', Kit.at(Kit.ext(Kit.rect(0.25, 0.5, 0.06), 0.035, { bevel: 0.006 }), s * (x - 0.03), 3.08, -2.18));
    add(
      'satin',
      Kit.aim(Kit.at(Kit.ring(0.14, 0.2, 0.035, 'y', 30), 0, 0.04, 0), [s * 0.4, 2.47, MID], [1 * s, 0, 0.1]),
    );
    add('bolt', ...bolts([-0.09, 0.09].flatMap((a) => [-0.215, 0.215].map((b): Vec3 => [s * (x - 0.03) + a, 3.08 + b, -2.198])), [0, 0, -1], 0.013)); // prettier-ignore
    p.anchors.push([s * 0.99, 2.9, -3.2]);
  });
}

/** Two rotors with three twisted lobes each. They turn into each other without touching. */
export function rotors(p: Part, moving: SubmarineMoving): void {
  const outline = rotorOutline(0.004, 54).map(([x, y]): Vec2 => [-y, x]);
  for (const [i, y] of rotorY.entries()) {
    const spin = turning(moving, p.addGroup(0, y), 'upper', i ? RATIO : -RATIO);
    p.mesh('piston', [twisted(outline, Z0 + 0.008, Z1 - 0.008, i ? -TWIST : TWIST, 9)], spin);
    p.mesh('steel', [Kit.at(Kit.cyl(0.08, i ? 1.68 : 1.98, 'z', 26), 0, 0, i ? -4.2 : -4.05)], spin);
    p.mesh('zinc', [Kit.at(Kit.hex(0.075, 0.05, 'z'), 0, 0, -5.06)], spin);
    p.anchors.push([0, y, MID]);
  }
}

/** Pair of timing gears: the lower rotor drives the upper one, and the gears keep the lobes apart. */
export function timinggears(p: Part, moving: SubmarineMoving): void {
  const r = (HIGH - LOW) / 2;
  const teeth = 48;
  const gear = (turn: number) => Kit.at(Kit.gear(r + 0.011, teeth, 0.1, { bore: 0.1, depth: 0.024, bevel: 0, holes: 6, holeR: 0.05, holeAt: 0.225 }), 0, 0, timingZ, 0, 0, turn); // prettier-ignore
  for (const [i, y] of rotorY.entries()) {
    const spin = turning(moving, p.addGroup(0, y), 'upper', i ? RATIO : -RATIO);
    p.mesh('satin', [gear(i ? Kit.meshed({ teeth }, teeth, Math.PI / 2) : 0), Kit.at(Kit.ring(0.081, 0.15, 0.14, 'z', 28), 0, 0, timingZ)], spin); // prettier-ignore
    p.mesh('bolt', boltRing(6, 0.125, [0, 0, timingZ + 0.07], 1, 0.014), spin);
    p.anchors.push([0, y, timingZ]);
  }
}

/** Flexible gear on the upper crankshaft: the springs between rim and spider soften the drive of the blower. */
export function blowergear(p: Part, moving: SubmarineMoving): void {
  const { r, teeth, z } = blowerGear;
  const spin = turning(moving, p.addGroup(0, top), 'upper', 1);
  p.mesh('satin', [Kit.at(Kit.gear(r + 0.012, teeth, 0.1, { bore: 0.42, depth: 0.028, bevel: 0 }), 0, 0, z), Kit.at(Kit.ring(0.131, 0.2, 0.18, 'z', 32), 0, 0, z)], spin); // prettier-ignore
  const radial = (g: ReturnType<typeof slab>, a: number, at: number) => Kit.at(g, Math.cos(a) * at, Math.sin(a) * at, z, 0, 0, a); // prettier-ignore
  const sixth = (i: number) => (i * Math.PI) / 3;
  p.mesh('forged', [
    ...Array.from({ length: 6 }, (_, i) => radial(slab(0.21, 0.05, 0.08, 0.008), sixth(i), 0.3)),
    ...Array.from({ length: 6 }, (_, i) => radial(slab(0.09, 0.06, 0.08, 0), sixth(i + 0.5), 0.385)),
  ], spin); // prettier-ignore
  const coils = Array.from({ length: 12 }, (_, i) => {
    const a = ((i + 0.5) / 12) * Math.PI * 2;
    const along: Vec3 = [-Math.sin(a), Math.cos(a), 0];
    return Kit.aim(Kit.coil(0.034, 0.008, 0.12, 4, 28, 4), [Math.cos(a) * 0.355 - along[0] * 0.06, Math.sin(a) * 0.355 - along[1] * 0.06, z], along); // prettier-ignore
  });
  p.mesh('zinc', coils, spin);
  // End plate with its wearing ring, toward the engine. On the other side the springs stay in view
  p.mesh('satin', [Kit.at(Kit.ring(0.2, 0.46, 0.016, 'z', 44), 0, 0, z + 0.06)], spin);
  p.mesh('bronze', [Kit.at(Kit.ring(0.4, 0.45, 0.01, 'z', 44), 0, 0, z + 0.047)], spin);
  p.mesh('bolt', [...boltRing(6, 0.17, [0, 0, z - 0.09], -1, 0.018), ...boltRing(12, 0.44, [0, 0, z + 0.068], 1, 0.013)], spin); // prettier-ignore
  p.mesh('dark', Kit.circle(4, 0.17, 0.25).map(([x, y]) => Kit.at(Kit.cyl(0.014, 0.003, 'z', 10, 0), x, y, z - 0.091)), spin); // prettier-ignore
  p.anchors.push([0, top + 0.4, z]);
}

/** Pinion on the shaft of the lower rotor, with its key and lock nut. */
export function blowerpinion(p: Part, moving: SubmarineMoving): void {
  const { drivenR, drivenTeeth, teeth, z } = blowerGear;
  const spin = turning(moving, p.addGroup(0, LOW), 'upper', -RATIO);
  const turn = Kit.meshed({ teeth }, drivenTeeth, -Math.PI / 2);
  p.mesh('satin', [Kit.at(Kit.gear(drivenR + 0.012, drivenTeeth, 0.11, { bore: 0.081, depth: 0.028, bevel: 0, holes: 6, holeR: 0.045, holeAt: 0.205 }), 0, 0, z, 0, 0, turn), Kit.at(Kit.ring(0.081, 0.14, 0.16, 'z', 28), 0, 0, z)], spin); // prettier-ignore
  p.mesh('zinc', [Kit.at(Kit.ring(0.06, 0.115, 0.035, 'z', 8, 0), 0, 0, z + 0.1)], spin);
  p.mesh('dark', [Kit.at(slab(0.03, 0.03, 0.165, 0), 0, 0.08, z)], spin);
  p.anchors.push([0, LOW, z + 0.06]);
}
