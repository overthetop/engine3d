import { type BufferGeometry, Matrix4 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { seat, type TankMoving } from '../moving';
import { SPRING } from '../pose';
import { KINDS, type Kind, LOBE_Z, PIVOT, rocker } from '../rockers';
import { CYLINDERS, onCylinder, SIDES, valveAxis } from '../shapes';

/** Bore of the rocker arms. */
const SHAFT_R = 0.0475;

/** A valve that stands on the middle of its face. */
function valve(kind: Kind): BufferGeometry[] {
  const { headR: r, stemR, length } = dims[kind];
  const lock = length - 0.05;
  return [
    Kit.lathe(
      [
        [0, 0],
        [r - 0.02, 0],
        [r - 0.004, 0.01],
        [r, 0.022],
        [r * 0.84, 0.042],
        [r * 0.5, 0.075],
        [stemR * 1.25, 0.15],
        [stemR, 0.24],
        [stemR, lock],
        [stemR * 0.8, lock + 0.006],
        [stemR * 0.8, lock + 0.02],
        [stemR, lock + 0.026],
        [stemR, length - 0.005],
        [stemR - 0.005, length],
        [0, length],
      ],
      12,
    ),
  ];
}

export function intakevalves(p: Part, moving: TankMoving): void {
  moving.intakeValves = p.instanced('steel', valve('intake'), CYLINDERS.length);
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, ...anchor('intake', 0.35)));
}

export function exhaustvalves(p: Part, moving: TankMoving): void {
  moving.exhaustValves = p.instanced('exvalve', valve('exhaust'), CYLINDERS.length);
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, ...anchor('exhaust', 0.35)));
}

/** A point up the stem of a valve, as height and distance from the bore's axis. */
function anchor(kind: Kind, s: number): [number, number] {
  const [x, y] = valveAxis(SIDES[kind]).along(s);
  return [y, x];
}

/** Three springs inside each other on every valve, standing on y = 0. */
export function springs(p: Part, moving: TankMoving): void {
  const { length } = SPRING;
  moving.springs = p.instanced(
    {
      satin: [Kit.coil(0.115, 0.0115, length, 4, 24, 4), Kit.coil(0.062, 0.006, length, 5, 25, 3)],
      blued: [Kit.coil(0.088, 0.009, length, 4.5, 22, 3)],
    },
    CYLINDERS.length * 2,
  );
  for (const c of CYLINDERS) for (const kind of KINDS) p.anchors.push(onCylinder(c, ...anchor(kind, 0.6)));
}

/** Retainers on top of the springs, and the split locks that hold them on the stem. */
export function retainers(p: Part, moving: TankMoving): void {
  moving.retainers = p.instanced(
    {
      satin: [Kit.lathe([[0.047, -0.03], [0.072, -0.03], [0.076, -0.002], [0.13, 0], [0.13, 0.016], [0.07, 0.03], [0.055, 0.03], [0.047, -0.03]], 12)], // prettier-ignore
      bronze: [Kit.lathe([[0.036, -0.02], [0.046, -0.02], [0.054, 0.032], [0.036, 0.032]], 10)], // prettier-ignore
    },
    CYLINDERS.length * 2,
  );
  for (const c of CYLINDERS) for (const kind of KINDS) p.anchors.push(onCylinder(c, ...anchor(kind, 0.76)));
}

/** Rocker arms with a roller on the cam side, and a screw and lock nut for the clearance on the valve side. */
export function rockerarms(p: Part, moving: TankMoving): void {
  const arm = (kind: Kind) => {
    const { pivot, roller, tip } = rocker(kind);
    const at = LOBE_Z[kind];
    const { way } = valveAxis(SIDES[kind]);
    const local = ([x, y]: Vec2): Vec2 => [x - pivot[0], y - pivot[1]];
    const [[rx, ry], [tx, ty]] = [local(roller), local(tip)];
    const end: Vec2 = [tx + way[0] * 0.075, ty + way[1] * 0.075];
    const cheek = (z: number) => Kit.at(Kit.ext(Kit.poly(Kit.hull([[0, 0, 0.075], [rx, ry, 0.045]], 0, 16)), 0.02, { bevel: 0, curve: 1 }), 0, 0, z); // prettier-ignore
    // The arm to the valve also leads from the plane of the cam to that of the valves
    const lever = Kit.ext(Kit.poly(Kit.hull([[0, 0, 0.072], [...end, 0.045]], 0, 14)), 0.07, { bevel: 0.006, curve: 1 }); // prettier-ignore
    lever.applyMatrix4(new Matrix4().makeShear(0, -at / end[0], 0, 0, 0, 0));
    return p.instanced(
      {
        forged: [Kit.at(Kit.ring(SHAFT_R + 0.004, 0.084, 0.126, 'z', 16, 0), 0, 0, at), cheek(at - 0.04), cheek(at + 0.04), Kit.at(lever, 0, 0, at)], // prettier-ignore
        bronze: [Kit.at(Kit.ring(SHAFT_R, SHAFT_R + 0.005, 0.128, 'z', 10, 0), 0, 0, at)],
        steel: [
          Kit.at(Kit.cyl(dims.rollerR, 0.055, 'z', 20, 0), rx, ry, at),
          Kit.at(Kit.cyl(0.024, 0.108, 'z', 8, 0), rx, ry, at),
          Kit.aim(Kit.lathe([[0, 0], [0.03, 0], [0.034, 0.012], [0.02, 0.022], [0.02, 0.15], [0, 0.15]], 7), [tx, ty, 0], [...way, 0]), // prettier-ignore
        ],
        zinc: [Kit.aim(Kit.at(Kit.hex(0.036, 0.03), 0, 0.12, 0), [tx, ty, 0], [...way, 0])],
      },
      CYLINDERS.length,
    );
  };
  moving.rockers = { intake: arm('intake'), exhaust: arm('exhaust') };
  for (const c of CYLINDERS) for (const s of [1, -1]) p.anchors.push(onCylinder(c, PIVOT.y, s * PIVOT.x));
}

/** Shafts of the rocker arms, each pushed into the cover from the side and closed with a threaded plug. */
export function rockershafts(p: Part, moving: TankMoving): void {
  const both = (g: (s: number) => BufferGeometry) =>
    KINDS.map((kind) => Kit.at(g(SIDES[kind]), SIDES[kind] * PIVOT.x, PIVOT.y, LOBE_Z[kind]));
  seat(p, moving, {
    steel: both(() => Kit.cyl(SHAFT_R - 0.0005, 0.205, 'z', 14, 0)),
    brass: both((s) => Kit.at(Kit.cyl(0.055, 0.03, 'z', 12, 0), 0, 0, s * 0.265)),
    dark: both((s) => Kit.at(Kit.hex(0.028, 0.004, 'z'), 0, 0, s * 0.281)),
  });
  for (const c of CYLINDERS) for (const s of [1, -1]) p.anchors.push(onCylinder(c, PIVOT.y, s * PIVOT.x, s * 0.2));
}
