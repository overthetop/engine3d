/* Pistons, pins, rings, rods and their bearings: everything that goes up and down. */
import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper, splitRing } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { TsiMoving } from '../moving';
import { RING_HEIGHTS } from '../pose';

const R = 0.369;
const GROOVES = [0.014, 0.014, 0.022];
const PIN = 0.095;

/** Cast pistons with an almost flat crown and pockets for the valves. Their origin is the pin. */
export function pistons(p: Part, moving: TsiMoving): void {
  const c = dims.pinToCrown;
  const grooves = RING_HEIGHTS.map((y, i): Vec2[] => {
    const half = GROOVES[i] / 2;
    return [[R, y - half], [0.332, y - half], [0.332, y + half], [R, y + half]]; // prettier-ignore
  });
  const outside: Vec2[] = [[0, c - 0.07], [0.27, c - 0.08], [0.3, 0.09], [R, 0.09], ...grooves.toReversed().flat(), [R, c - 0.012], [R - 0.012, c], [0.26, c], [0.22, c - 0.008], [0, c - 0.01]]; // prettier-ignore
  const skirt = slipper(new Shape(), R - 0.001, 0.58, [0.17, 0.235]);
  skirt.holes.push(slipper(new Path(), 0.338, 0.48, [0.135, 0.2]));
  const pocket = (x: number, z: number, r: number) => {
    // Only the part of the pocket that lies on the flat rim shows
    const s = new Shape();
    const out = Math.atan2(z, x);
    s.absarc(0, 0, 0.352, out - 0.36, out + 0.36, false);
    s.absarc(x, z, r, out + 0.62, out - 0.62, true);
    return Kit.plan(s, c + 0.0005, c + 0.002, { bevel: 0, curve: 10 });
  };
  const { intake, exhaust } = dims;
  moving.piston = p.instanced(
    {
      piston: [Kit.lathe(outside, 40), ...[-1, 1].map((s) => Kit.at(Kit.ring(PIN + 0.001, 0.15, 0.11, 'z', 22), 0, 0, s * 0.185))], // prettier-ignore
      aluDark: [Kit.plan(skirt, -0.2, 0.095, { bevel: 0.006, curve: 14 })],
      bowl: [-1, 1].flatMap((s) => [pocket(intake.x, s * intake.z, 0.1), pocket(-exhaust.x, s * exhaust.z, 0.09)]),
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 1.5, z]);
}

/** Hollow pins, with a wire ring at either end that keeps them in the piston. */
export function pins(p: Part, moving: TsiMoving): void {
  const clip = (z: number) => {
    const s = new Shape();
    s.absarc(0, 0, PIN + 0.004, 0.3, Math.PI * 2 - 0.3, false);
    s.absarc(0, 0, PIN - 0.012, Math.PI * 2 - 0.3, 0.3, true);
    return Kit.at(Kit.ext(s, 0.012, { bevel: 0, curve: 16 }), 0, 0, z);
  };
  moving.pins = p.instanced({ gloss: [Kit.ring(0.052, PIN, 0.44, 'z', 28)], zinc: [clip(-0.234), clip(0.234)] }, dims.bores.length); // prettier-ignore
  for (const z of dims.bores) p.anchors.push([0, 1.4, z]);
}

/** Two compression rings and an oil ring in three pieces for each piston. */
export function rings(p: Part, moving: TsiMoving): void {
  const count = dims.bores.length;
  const ring = (height: number) => splitRing(dims.boreR - 0.0005, 0.336, 0.03, height, 18);
  moving.rings = {
    compression: p.instanced('ringA', [ring(0.012)], count * 2),
    oil: p.instanced('ringB', [Kit.at(ring(0.005), 0, 0.007, 0), Kit.at(ring(0.005), 0, -0.007, 0), Kit.at(Kit.gear(0.364, 54, 0.009, { bore: 0.342, depth: 0.012, bevel: 0 }), 0, 0, 0, Math.PI / 2)], count), // prettier-ignore
  };
  for (const z of dims.bores) p.anchors.push([0.37, 1.6, z]);
}

/** Forged rods with cracked caps, and a small end shaped like a trapezoid. Their origin is the crankpin. */
export function rods(p: Part, moving: TsiMoving): void {
  const L = dims.rodL;
  const big = new Shape();
  big.absarc(0, 0, 0.31, 0.55, Math.PI - 0.55, false);
  for (const [x, y] of [[-0.34, 0.12], [-0.34, -0.12], [-0.262, -0.19]]) big.lineTo(x, y); // prettier-ignore
  big.absarc(0, 0, 0.31, Math.PI + 0.7, Math.PI * 2 - 0.7, false);
  for (const [x, y] of [[0.262, -0.19], [0.34, -0.12], [0.34, 0.12]]) big.lineTo(x, y); // prettier-ignore
  Kit.hole(big, 0, 0, 0.262);
  const rail = (s: number): Vec2[] => [[s * 0.18, 0.25], [s * 0.095, L - 0.1], [s * 0.06, L - 0.1], [s * 0.12, 0.25]]; // prettier-ignore
  const web: Vec2[] = [[-0.15, 0.25], [0.15, 0.25], [0.08, L - 0.1], [-0.08, L - 0.1]]; // prettier-ignore
  // Narrow above the pin, where little pulls on the eye, and wide below, where the gas pushes
  const eye = Kit.lathe([[PIN + 0.002, -0.1], [0.146, -0.1], [0.152, -0.09], [0.152, 0.09], [0.146, 0.1], [PIN + 0.002, 0.1], [PIN + 0.002, -0.1]], 32, 'z'); // prettier-ignore
  const position = eye.getAttribute('position');
  for (let i = 0; i < position.count; i++) position.setZ(i, position.getZ(i) * (1 - Math.max(0, position.getY(i)) * 2.2)); // prettier-ignore
  moving.rods = p.instanced(
    {
      forged: [
        Kit.ext(big, 0.235, { bevel: 0.014, curve: 18 }),
        Kit.ext(Kit.poly(web), 0.055, { bevel: 0 }),
        Kit.at(eye, 0, L, 0),
        Kit.ext(Kit.poly(rail(1)), 0.16, { bevel: 0.012 }),
        Kit.ext(Kit.poly(rail(-1).reverse()), 0.16, { bevel: 0.012 }),
      ],
      bolt: [-1, 1].flatMap((s) => [
        ...Kit.boltAt(0.043, 0.07, s * 0.294, -0.13, 0, Math.PI),
        Kit.at(Kit.cyl(0.032, 0.05, 'y', 10), s * 0.294, 0.13, 0),
        // Where the cap was cracked off the rod
        Kit.at(Kit.box(0.082, 0.005, 0.238, 0), s * 0.301, 0, 0),
      ]),
    },
    dims.bores.length,
  );
  for (const z of dims.bores) p.anchors.push([0, 0.8, z]);
}

/** Two half shells around each crankpin. */
export function rodbearings(p: Part, moving: TsiMoving): void {
  const half = (from: number) => {
    const s = new Shape();
    s.absarc(0, 0, 0.261, from + 0.012, from + Math.PI - 0.012, false);
    s.absarc(0, 0, 0.243, from + Math.PI - 0.012, from + 0.012, true);
    return Kit.ext(s, 0.2, { bevel: 0.004, curve: 18 });
  };
  moving.rodShells = p.instanced({ satin: [half(0)], bronze: [half(Math.PI)] }, dims.bores.length);
  for (const z of dims.bores) p.anchors.push([0, 0.4, z]);
}
