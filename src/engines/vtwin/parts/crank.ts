/* Flywheels, rods, and everything that they turn in. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims, PLANES } from '../dims';
import type { VTwinMoving } from '../moving';

/** Radius of the crankpin, and of the rollers around it. */
const PIN = 0.159;
const ROLLER = 0.0238;
const EYE = PIN + ROLLER * 2;

/** Three pieces pressed together: a flywheel with the sprocket shaft, one with the pinion shaft, and the crankpin. */
export function crank(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  const r = dims.crankR;
  for (const f of [1, -1]) {
    const s = new Shape();
    // The position sensor looks at teeth on the rim of the left one
    s.absarc(0, 0, f > 0 ? dims.flywheelR : 1.02, 0, Math.PI * 2, false);
    for (const x of [-1, 1]) {
      Kit.hole(s, x * 0.5, 0.58, 0.17);
      Kit.hole(s, x * 0.74, 0.16, 0.11);
    }
    Kit.hole(s, 0, r, PIN - 0.004);
    p.mesh('forged', [Kit.at(Kit.ext(s, 0.3, { bevel: 0.016, curve: 44, crease: 0.5 }), 0, 0, f * 0.34)], spin);
    p.mesh('steel', [
      Kit.at(Kit.ring(0.86, 0.96, 0.01, 'z', 56, 0.003), 0, 0, f * 0.492),
      Kit.at(Kit.cyl(0.24, 0.04, 'z', 32), 0, 0, f * 0.5),
      Kit.at(Kit.cyl(PIN, 0.33, 'z', 28), 0, r, f * 0.345),
    ], spin); // prettier-ignore
    const marks = [-0.24, 0, 0.24].map((x) => Kit.at(Kit.cyl(0.04, 0.006, 'z', 14, 0), x, -0.78 + Math.abs(x) * 0.12, f * 0.489)); // prettier-ignore
    p.mesh('dark', [Kit.at(Kit.cyl(0.05, 0.006, 'z', 16, 0), 0, r, f * 0.511), ...marks], spin);
  }
  // 32 places, two of them empty
  const teeth = Array.from({ length: 30 }, (_, i) => {
    const a = (i * Math.PI) / 16;
    const at = dims.flywheelR - 0.02;
    return Kit.at(Kit.box(0.04, 0.09, 0.16, 0.003), Math.cos(a) * at, Math.sin(a) * at, -0.33, 0, 0, a);
  });
  p.mesh('satin', teeth, spin);
  const shaft = (radius: number, z0: number, z1: number) =>
    Kit.at(Kit.cyl(radius, z1 - z0, 'z', 28), 0, 0, (z0 + z1) / 2);
  p.mesh('steel', [
    Kit.at(Kit.cyl(PIN - 0.002, 0.38, 'z', 28), 0, r, 0),
    shaft(0.17, 0.5, 0.76), // runs in the roller bearing of the right half
    shaft(0.095, 0.75, 1.43),
    shaft(0.068, 1.42, 1.66), // runs in the bushing of the gear cover
    shaft(0.16, -1.0, -0.5), // carries both taper bearings
    shaft(0.125, -1.42, -0.99),
  ], spin); // prettier-ignore
  const splines = Kit.circle(12, 0.127).map(([x, y], i) => Kit.at(Kit.box(0.022, 0.02, 0.3, 0.004), x, y, -1.2, 0, 0, (i * Math.PI) / 6)); // prettier-ignore
  p.mesh('steel', splines, spin);
  p.anchors.push([0, -0.9, 0.5], [0, 0, -1.1], [0, 0, 1.2]);
}

/** Fork and blade rods, each built around the crankpin. The fork belongs to the rear cylinder. */
export function rods(p: Part, moving: VTwinMoving): void {
  const L = dims.rodL;
  const beam = (width: number, from: number) => [
    Kit.ext(Kit.poly([[-0.12, from], [0.12, from], [0.075, L - 0.15], [-0.075, L - 0.15]]), width * 0.42, { bevel: 0 }), // prettier-ignore
    ...[1, -1].map((s) => {
      const q: Vec2[] = [[s * 0.165, from], [s * 0.11, L - 0.13], [s * 0.062, L - 0.13], [s * 0.1, from]]; // prettier-ignore
      return Kit.ext(Kit.poly(s > 0 ? q : q.toReversed()), width, { bevel: 0.01 });
    }),
    Kit.at(Kit.ring(0.143, 0.2, 0.26, 'z', 32), 0, L, 0),
  ];
  const eye = (width: number, z: number) => Kit.at(Kit.ring(EYE + 0.002, 0.3, width, 'z', 40), 0, 0, z);
  moving.rods = [p.addGroup(), p.addGroup()];
  const yoke = [1, -1].flatMap((s) => [eye(0.085, s * 0.13), Kit.at(Kit.box(0.28, 0.32, 0.085, 0.012), 0, 0.4, s * 0.13)]); // prettier-ignore
  p.mesh('forged', [...beam(0.15, 0.24), eye(0.16, 0)], moving.rods[0]);
  p.mesh('forged', [...beam(0.18, 0.52), ...yoke, Kit.at(Kit.box(0.27, 0.16, 0.345, 0.014), 0, 0.56, 0)], moving.rods[1]); // prettier-ignore
  for (const rod of moving.rods) p.mesh('bronze', [Kit.at(Kit.ring(0.1185, 0.144, 0.265, 'z', 28), 0, L, 0)], rod);
  p.anchors.push([0.5, 1.2, 0], [-0.5, 1.2, 0]);
}

/** Rollers between the crankpin and the rods, in cages. Three rows: one for each prong, and a long one for the blade. */
export function rodbearings(p: Part, moving: VTwinMoving): void {
  const group = (moving.rodBearing = p.addGroup());
  const rows = [[-0.13, 0.08], [0, 0.15], [0.13, 0.08]] as const; // prettier-ignore
  const at = PIN + ROLLER;
  p.mesh('steel', rows.flatMap(([z, length]) => Kit.circle(17, at).map(([x, y]) => Kit.at(Kit.cyl(ROLLER, length - 0.012, 'z', 8, 0), x, y, z))), group); // prettier-ignore
  p.mesh('bronze', rows.flatMap(([z, length]) => [-1, 1].map((s) => Kit.at(Kit.ring(PIN + 0.008, EYE - 0.006, 0.008, 'z', 30, 0), 0, 0, z + (s * length) / 2.1))), group); // prettier-ignore
  p.anchors.push([0, dims.crankR, 0.1]);
}

/** Two taper roller bearings, back to back, take the pull of the primary chain. */
export function timken(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  for (const [z, side] of [
    [-0.62, 1],
    [-0.735, -1],
  ] as const) {
    const { cup, cone, rollers } = Kit.rollerBearing(0.161, 0.296, 0.11, z, side);
    p.add('satin', cup);
    p.mesh('steel', [cone, ...rollers], spin);
  }
  p.anchors.push([0, 0.29, -0.7]);
}

/** The collar on the sprocket shaft, and the seal that runs on it. */
export function shaftseal(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('steel', [Kit.at(Kit.ring(0.162, 0.215, 0.1, 'z', 32), 0, 0, -0.845)], spin);
  p.add('zinc', Kit.at(Kit.ring(0.285, 0.298, 0.05, 'z', 40), 0, 0, -0.822));
  p.add('rubber', Kit.at(Kit.lathe([[0.218, -0.02], [0.286, -0.024], [0.286, 0.024], [0.27, 0.024], [0.24, 0], [0.218, 0.01], [0.218, -0.02]], 40, 'z'), 0, 0, -0.822)); // prettier-ignore
  p.anchors.push([0, 0.25, -0.85]);
}

/** Caged rollers that carry the pinion shaft in the right half, and the ring that holds them in. */
export function pinionbearing(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 0.5);
  const rollers = Kit.circle(16, 0.21).map(([x, y]) => Kit.at(Kit.cyl(0.036, 0.13, 'z', 10, 0), x, y, 0.63));
  p.mesh('steel', rollers, spin);
  p.mesh('bronze', [-1, 1].map((s) => Kit.at(Kit.ring(0.182, 0.24, 0.012, 'z', 32, 0), 0, 0, 0.63 + s * 0.072)), spin); // prettier-ignore
  const gap = new Shape();
  gap.absarc(0, 0, 0.275, 0.16, Math.PI * 2 - 0.16, false);
  gap.absarc(0, 0, 0.235, Math.PI * 2 - 0.16, 0.16, true);
  p.add('zinc', Kit.at(Kit.ext(gap, 0.014, { bevel: 0, curve: 24 }), 0, 0, PLANES.rightWall + 0.016));
  p.anchors.push([0, 0.22, 0.7]);
}
