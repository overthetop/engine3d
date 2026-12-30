import { Group, Path, Shape, Vector2 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';
import { boltRing, bolts, mesh, onBothSides, plate, rotorOutline } from '../shapes';

const { rotorX: X, rotorY: Y, rotorZ, top } = dims;
const [Z0, Z1] = rotorZ;
const BORE = 0.272;
const LENGTH = Z1 - Z0;
const MID = (Z0 + Z1) / 2;

/** Both bores of the casing as one outline. */
function bores(r: number): Vec2[] {
  const open = Math.acos(X / r);
  const arc = (cx: number, from: number): Vec2[] =>
    Array.from({ length: 25 }, (_, i) => {
      const a = from + ((2 * Math.PI - 2 * open) * i) / 24;
      return [cx + Math.cos(a) * r, Y + Math.sin(a) * r];
    });
  return [...arc(X, open - Math.PI), ...arc(-X, open)];
}

const reversed = (points: readonly Vec2[]) => new Path(points.map(([x, y]) => new Vector2(x, y)).toReversed());

/** Outline of the case around the gears and the timing chain: wide at the camshafts, round over the crankshaft. */
export function shoulders(grow = 0): Shape {
  const s = new Shape();
  const r = 0.56 + grow;
  s.moveTo(-0.99 - grow, 2.34 - grow);
  s.lineTo(-0.5 - grow, 2.13 - grow);
  s.lineTo(0.5 + grow, 2.13 - grow);
  s.lineTo(0.99 + grow, 2.34 - grow);
  s.lineTo(0.99 + grow, 2.72 + grow);
  s.absarc(0, top, r, 0.28, Math.PI - 0.28, false);
  s.lineTo(-0.99 - grow, 2.72 + grow);
  return s;
}

/** Blower casing, gear case, intake silencer, and the ducts to both air receivers. */
export function blower(p: Part): void {
  // Gear case: a rim with a face in front, open toward the engine
  const rim = shoulders();
  rim.holes.push(new Path(shoulders(-0.04).getPoints(10).toReversed()));
  p.add('aluDark', Kit.at(Kit.ext(rim, 0.34, { bevel: 0.008 }), 0, 0, 4.33));
  const face = shoulders();
  face.holes.push(reversed(bores(BORE - 0.07)));
  p.add('aluDark', Kit.at(Kit.ext(face, 0.045, { bevel: 0.01 }), 0, 0, 4.515));
  const edge = shoulders(-0.03)
    .getPoints(4)
    .map(({ x, y }): Vec2 => [x, y]);
  p.add(
    'bolt',
    ...bolts(
      Kit.along(edge, 0.2).map(([x, y]): Vec3 => [x, y, 4.537]),
      [0, 0, 1],
      0.019,
    ),
  );
  // Rotor casing with ribs and its end plate
  const casing = Kit.rect(1.06, 0.62, 0.2, 0, Y);
  casing.holes.push(reversed(bores(BORE)));
  p.add('aluDark', Kit.at(Kit.ext(casing, LENGTH, { bevel: 0.008, curve: 8 }), 0, 0, MID));
  for (let i = 0; i < 5; i++) {
    const rib = Kit.rect(1.13, 0.69, 0.22, 0, Y);
    rib.holes.push(new Path(Kit.rect(1.05, 0.61, 0.2, 0, Y).getPoints(8).toReversed()));
    p.add('aluDark', Kit.at(Kit.ext(rib, i % 4 ? 0.025 : 0.05, { bevel: 0.006, curve: 8 }), 0, 0, Z0 + 0.03 + (i * (LENGTH - 0.06)) / 4)); // prettier-ignore
  }
  p.add('aluDark', Kit.at(Kit.ext(Kit.rect(1.13, 0.69, 0.22, 0, Y), 0.06, { bevel: 0.014 }), 0, 0, Z1 + 0.035));
  const cover = Kit.along(Kit.rect(1.05, 0.61, 0.2, 0, Y).getPoints(6).map(({ x, y }): Vec2 => [x, y]), 0.16); // prettier-ignore
  p.add(
    'bolt',
    ...bolts(
      cover.map(([x, y]): Vec3 => [x, y, Z1 + 0.065]),
      [0, 0, 1],
      0.017,
    ),
  );
  for (const x of [-X, X]) {
    p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.1, 0.06], [0, 0.065]], 32, 'z'), x, Y, Z1 + 0.062)); // prettier-ignore
    p.add('bolt', ...boltRing(6, 0.108, [x, Y, Z1 + 0.09], 1, 0.011));
  }
  silencer(p);
  ducts(p);
  plate(p, ['SCAVENGING BLOWER', '1440 rpm'], [0.34, 0.13], [0, Y - 0.19, Z1 + 0.0665], 0);
  p.anchors.push([0, Y, Z1], [0, 3.5, MID]);
}

/** Intake on top: a rounded drum with louvers on both sides. */
function silencer(p: Part): void {
  p.add('aluDark', Kit.at(Kit.box(0.66, 0.12, 0.8, 0.014), 0, Y + 0.36, MID + 0.02));
  p.add(
    'pan',
    Kit.at(Kit.ext(Kit.rect(0.9, 0.52, 0.2, 0, 0), 0.86, { bevel: 0.03, round: 3, curve: 8 }), 0, 3.13, MID + 0.03),
  );
  onBothSides((s) => {
    p.add('dark', Kit.at(Kit.box(0.02, 0.3, 0.66, 0), s * 0.443, 3.13, MID + 0.03));
    for (let i = 0; i < 9; i++) {
      p.add('satin', Kit.at(Kit.box(0.05, 0.008, 0.68, 0), s * 0.462, 3.0 + i * 0.033, MID + 0.03, 0, 0, -s * 0.6));
    }
    for (const z of [-0.36, 0.36])
      p.add('pan', Kit.at(Kit.box(0.05, 0.34, 0.03, 0.006), s * 0.46, 3.13, MID + 0.03 + z));
  });
  p.add('bolt', ...bolts([-0.3, 0.3].flatMap((x) => [-0.3, 0, 0.3].map((z): Vec3 => [x, 3.39, MID + z])), [0, 1, 0], 0.018)); // prettier-ignore
}

/** Outlet box under the casing, and a bend to the front of each receiver. */
function ducts(p: Part): void {
  p.add('aluDark', Kit.at(Kit.loft([{ y: 1.88, w: 0.62, d: 0.5, r: 0.12 }, { y: 1.95, w: 0.7, d: 0.6, r: 0.12 }, { y: 2.16, w: 0.74, d: 0.72, r: 0.08 }]), 0, 0, MID - 0.04)); // prettier-ignore
  onBothSides((s) => {
    p.add('aluDark', Kit.tube([[s * 0.24, 2.03, 4.92], [s * 0.42, 2.03, 4.86], [s * 0.52, 2.01, 4.62], [s * 0.52, 2, 4.4], [s * 0.52, 2, 4.17]], 0.105, 26, 20)); // prettier-ignore
    p.add('aluDark', Kit.at(Kit.ext(Kit.rect(0.31, 0.235, 0.05), 0.035), s * 0.52, 2, 4.165));
    p.add('bolt', ...bolts([-0.12, 0.12].flatMap((x) => [-0.085, 0.085].map((y): Vec3 => [s * 0.52 + x, 2 + y, 4.182])), [0, 0, 1], 0.015)); // prettier-ignore
  });
}

/** Rotors with their timing gears, driven by the upper crankshaft. */
export function rotors(p: Part, moving: SubmarineMoving): void {
  const rotor = (x: number) => {
    const spin = new Group();
    spin.position.set(x, Y, 0);
    p.content.add(spin);
    p.mesh(
      'piston',
      [Kit.at(Kit.ext(Kit.poly(rotorOutline()), LENGTH - 0.012, { bevel: 0, crease: 0.5 }), 0, 0, MID)],
      spin,
    );
    p.mesh('steel', [Kit.at(Kit.cyl(0.055, 1.22, 'z', 24), 0, 0, 4.88)], spin);
    return spin;
  };
  const [driven, idle] = [rotor(X), rotor(-X)];
  moving.rotors = [driven, idle];
  const timing = (turn: number) =>
    Kit.at(Kit.gear(X + 0.006, 24, 0.07, { bore: 0.05, depth: 0.018 }), 0, 0, 4.45, 0, 0, turn);
  p.mesh('satin', [timing(0)], driven);
  p.mesh('satin', [timing(mesh(24, 180, 24, 0))], idle);
  const { teeth, drivenR, drivenTeeth } = dims.blowerGear;
  const [dx, dy] = [X, Y - top];
  const down = (Math.atan2(dy, dx) * 180) / Math.PI;
  const turn = mesh(teeth, down, drivenTeeth, down + 180);
  p.mesh('satin', [Kit.at(Kit.gear(drivenR, drivenTeeth, 0.08, { bore: 0.05, depth: 0.03, holes: 5, holeR: 0.035, holeAt: 0.14 }), 0, 0, 4.32, 0, 0, turn)], driven); // prettier-ignore
  p.anchors.push([X, Y, MID], [-X, Y, MID]);
}
