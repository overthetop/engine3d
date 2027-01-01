import { Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { slipper, splitRing } from '../../../motion/piston';
import type { Vec2 } from '../../../types';
import { dims, INCH } from '../dims';
import { seat, type TankMoving } from '../moving';
import { CYLINDERS, nut, onCylinder, slab } from '../shapes';

/** Radius of the ring belt. The skirt below it is 5.7415 inches wide. */
const BELT = 0.362;
const SKIRT = 2.8707 * INCH;
/** Width of a rod where it holds the crankpin: two of them fill the pin of 3.149 inches. */
const WIDTH = 1.562 * INCH;
/** Radius of the bore in the big end, outside of its bearing. */
const BIG_END = 0.2475;

/** Height of the domed crown at a distance from the bore's axis. */
const dome = (x: number): Vec2 => [x, dims.pinToCrown - dims.domeR + Math.sqrt(dims.domeR ** 2 - x ** 2)];

/** Aluminum pistons with a domed crown, origin at the pin. */
export function pistons(p: Part, moving: TankMoving): void {
  const groove = (middle: number, height: number): Vec2[] => [
    [BELT, middle - height / 2],
    [0.327, middle - height / 2],
    [0.327, middle + height / 2],
    [BELT, middle + height / 2],
  ];
  const crown = Kit.lathe(
    [
      [0.29, 0.17],
      [BELT, 0.17],
      ...groove(0.214, 0.026),
      ...groove(0.278, 0.014),
      ...groove(0.325, 0.014),
      ...groove(0.372, 0.014),
      [BELT, dims.pinToEdge - 0.008],
      dome(0.35),
      dome(0.3),
      dome(0.24),
      dome(0.17),
    ],
    20,
  );
  const bowl = Kit.lathe([dome(0.17), [0.155, 0.53], [0.12, 0.492], [0.06, 0.485], [0, 0.515]], 18);
  // The skirt reaches all the way round, but is cut away below the ends of the pin
  const upper = new Shape();
  upper.absarc(0, 0, SKIRT, 0, Math.PI * 2, false);
  const inner = new Path();
  inner.absarc(0, 0, 0.325, 0, Math.PI * 2, true);
  upper.holes.push(inner);
  const lower = slipper(new Shape(), SKIRT, 0.95, [0.24, 0.27]);
  lower.holes.push(slipper(new Path(), 0.325, 0.85, [0.2, 0.235]));
  moving.piston = p.instanced(
    {
      piston: [
        crown,
        Kit.plan(upper, 0.13, 0.172, { bevel: 0, curve: 7 }),
        Kit.plan(lower, -0.255, 0.132, { bevel: 0, curve: 7 }),
        Kit.at(Kit.cyl(0.325, 0.02, 'y', 16, 0), 0, 0.2, 0),
        ...[-1, 1].map((s) => Kit.at(Kit.ring(dims.pinR + 0.001, 0.2, 0.13, 'z', 14, 0), 0, 0, s * 0.215)),
      ],
      bowl: [bowl],
      dark: Kit.circle(8, BELT - 0.03).map(([x, z]) => Kit.at(nut(0.009, 0.004, 5), x, 0.2125, z)),
    },
    CYLINDERS.length,
  );
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 1.9, 0));
}

/** Hollow pins, free to turn in piston and rod, each with a retaining ring at both ends. */
export function pins(p: Part, moving: TankMoving): void {
  const gap = 0.4;
  const clip = new Shape();
  clip.absarc(0, 0, dims.pinR - 0.002, gap, Math.PI * 2 - gap, false);
  clip.absarc(0, 0, dims.pinR - 0.016, Math.PI * 2 - gap, gap, true);
  moving.pins = p.instanced(
    {
      steel: [Kit.ring(0.075, dims.pinR, 0.545, 'z', 16, 0.008)],
      satin: [-1, 1].map((s) => Kit.at(Kit.ext(clip, 0.01, { bevel: 0, curve: 5 }), 0, 0, s * 0.281)),
    },
    CYLINDERS.length,
  );
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 1.4, 0));
}

/** Three compression rings above one oil ring with a coil spring behind it. */
export function rings(p: Part, moving: TankMoving): void {
  const [outer, inner] = [dims.boreR - 0.0004, 0.333];
  const compression = () => splitRing(outer, inner, 0.006, 0.0118, 8);
  const edge = () => splitRing(outer, inner, 0.009, 0.0075, 8);
  moving.topRing = p.instanced({ satin: [compression()] }, CYLINDERS.length);
  moving.rings = {
    compression: p.instanced({ ringA: [compression()] }, CYLINDERS.length * 2),
    oil: p.instanced(
      {
        satin: [Kit.at(edge(), 0, -0.008, 0), Kit.at(edge(), 0, 0.008, 0)],
        zinc: [Kit.torus(0.338, 0.006, 'y', 20, 4)],
      },
      CYLINDERS.length,
    ),
  };
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 2.05, 0));
}

/** Twelve forged I-beam rods, origin at the crankpin. Two of them share each pin, side by side. */
export function rods(p: Part, moving: TankMoving): void {
  const L = dims.rodL;
  const web: Vec2[] = [
    [-0.13, 0.27],
    [0.13, 0.27],
    [0.075, L - 0.17],
    [-0.075, L - 0.17],
  ];
  const flange: Vec2[] = [
    [0.2, 0.25],
    [0.12, L - 0.14],
    [0.07, L - 0.14],
    [0.125, 0.3],
  ];
  const left = flange.map(([x, y]): Vec2 => [-x, y]).reverse();
  const shoulder = (y: number, h: number) => [1, -1].map((s) => slab(0.1, h, WIDTH, s * 0.29, y));
  moving.rods = p.instanced(
    {
      forged: [
        Kit.ext(Kit.poly(web), 0.06, { bevel: 0 }),
        Kit.ext(Kit.poly(flange), WIDTH * 0.9, { bevel: 0.01 }),
        Kit.ext(Kit.poly(left), WIDTH * 0.9, { bevel: 0.01 }),
        Kit.ring(BIG_END, 0.305, WIDTH, 'z', 22),
        Kit.at(Kit.ring(0.147, 0.2, WIDTH, 'z', 16), 0, L, 0),
        ...shoulder(0.075, 0.14),
        ...shoulder(-0.065, 0.12),
      ],
      dark: [slab(0.69, 0.006, WIDTH + 0.002)], // where the cap meets the rod
      bolt: [1, -1].flatMap((s) => [
        Kit.at(Kit.hex(0.039, 0.05), s * 0.295, 0.17, 0),
        Kit.at(Kit.hex(0.0395, 0.045), s * 0.295, -0.147, 0),
        Kit.at(Kit.cyl(0.021, 0.03, 'y', 8, 0), s * 0.295, -0.182, 0),
      ]),
    },
    CYLINDERS.length,
  );
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 1, 0));
}

/** Split bearings at the crankpin and the bronze bushing for the piston pin, both placed like the rod. */
export function rodbearings(p: Part, moving: TankMoving): void {
  const half = new Shape();
  half.absarc(0, 0, BIG_END - 0.0005, 0.025, Math.PI - 0.025, false);
  half.absarc(0, 0, dims.crankpinR + 0.0003, Math.PI - 0.025, 0.025, true);
  const shell = (turn: number) => Kit.at(Kit.ext(half, WIDTH * 0.96, { bevel: 0, curve: 7 }), 0, 0, 0, 0, 0, turn);
  moving.rodBearings = p.instanced(
    {
      satin: [shell(0), shell(Math.PI)],
      bronze: [Kit.at(Kit.ring(dims.pinR + 0.0002, 0.1465, WIDTH * 0.99, 'z', 18, 0), 0, dims.rodL, 0)],
    },
    CYLINDERS.length,
  );
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 0.4, 0));
}

/** Oil nozzles in the crankcase, one for each cylinder, that spray at the inside of the pistons. */
export function sprayers(p: Part, moving: TankMoving): void {
  seat(p, moving, {
    satin: [
      Kit.at(Kit.cyl(0.055, 0.05, 'x', 12, 0), 0.43, 0.93, -0.36),
      Kit.tube([[0.41, 0.93, -0.36], [0.34, 0.85, -0.34], [0.28, 0.84, -0.3]], 0.016, 5, 6), // prettier-ignore
      Kit.tube([[0.41, 0.93, -0.36], [0.41, 0.86, -0.3], [0.37, 0.84, -0.22]], 0.016, 5, 6), // prettier-ignore
    ],
    brass: [
      Kit.aim(Kit.hex(0.024, 0.04), [0.28, 0.84, -0.3], [-0.3, 1, 0.3]),
      Kit.aim(Kit.hex(0.024, 0.04), [0.37, 0.84, -0.22], [-0.3, 1, 0.3]),
    ],
    bolt: Kit.circle(3, 0.036, 0.5).map(([y, z]) => Kit.at(Kit.hex(0.01, 0.012, 'x'), 0.4, 0.93 + y, -0.36 + z)),
  });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 0.9, 0.35, -0.3));
}
