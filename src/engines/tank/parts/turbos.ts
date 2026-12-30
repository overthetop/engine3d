import { type BufferGeometry, Group } from 'three';
import { RAD } from '../../../math';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { TankMoving } from '../moving';
import { BANKS, sideOf, upright } from '../shapes';

/** Shaft along x, compressor toward the middle of the engine. Distances from the middle. */
const AT = { y: 2.3, z: -3.85, compressor: 0.92, turbine: 1.62 };

/** One exhaust turbocharger for each bank, behind the cylinders. */
export function turbos(p: Part, moving: TankMoving): void {
  moving.turbos = [];
  for (const bank of BANKS) {
    const side = sideOf(bank);
    /** Geometry around the shaft; x counts away from the middle of the engine. */
    const add = (finish: Finish, x: number, g: BufferGeometry) =>
      p.addBank(bank, finish, upright(bank, Kit.at(side > 0 ? g : g.rotateY(Math.PI), side * x, AT.y, AT.z)));
    const volute = (finish: Finish, x: number, g: BufferGeometry) =>
      p.addBank(bank, finish, upright(bank, Kit.at(g, side * x, AT.y, AT.z)));
    volute('alu', AT.compressor, Kit.volute(0.28, 0.05, 0.15, 0.42, 52, 14));
    add('alu', AT.compressor, Kit.lathe(COMPRESSOR, 40, 'x'));
    volute('heat', AT.turbine, Kit.volute(0.28, 0.055, 0.15, 0.42, 52, 14).rotateX(Math.PI / 2));
    add('heat', AT.turbine, Kit.lathe(TURBINE, 40, 'x'));
    add('forged', 1.27, Kit.lathe(BEARING, 36, 'x'));
    add('zinc', 1.44, Kit.ring(0.27, 0.32, 0.05, 'x', 40));
    add('satin', 1.1, Kit.ring(0.26, 0.37, 0.04, 'x', 40));
    for (const [y, z] of Kit.circle(10, 0.34)) volute('bolt', 1.075, Kit.at(Kit.hex(0.02, 0.03, 'x'), 0, y, z));
    // Flange at the turbine's inlet, below
    volute('forged', AT.turbine, Kit.at(Kit.ring(0.13, 0.22, 0.05, 'y', 28), 0, -0.42, 0.4075));
    // Oil feed and drain
    const pipe = (finish: Finish, r: number, points: [number, number, number][]) =>
      p.addBank(
        bank,
        finish,
        upright(
          bank,
          Kit.tube(
            points.map(([x, y, z]) => [side * x, y, z] as const),
            r,
            24,
            10,
          ),
        ),
      );
    pipe('copper', 0.02, [[1.27, 2.44, -3.85], [1.27, 2.62, -3.84], [1.24, 2.68, -3.7], [1.2, 2.5, -3.45], [1.18, 2.2, -3.32]]); // prettier-ignore
    pipe('satin', 0.045, [
      [1.27, 2.16, -3.85],
      [1.27, 1.9, -3.84],
      [1.25, 1.68, -3.75],
      [1.22, 1.55, -3.62],
    ]);
    // Duct from the compressor down to the charge cooler
    pipe('alu', 0.15, [[0.92, 2.7075, -3.44], [0.92, 2.7, -3.3], [0.8, 2.6, -3.1], [0.52, 2.38, -2.97], [0.31, 2.24, -2.86], [0.28, 2.2, -2.66]]); // prettier-ignore
    volute('rubber', 0.92, Kit.at(Kit.ring(0.148, 0.18, 0.14, 'z', 26), 0, 0.4075, 0.45));
    for (const z of [0.4, 0.5]) volute('zinc', 0.92, Kit.at(Kit.ring(0.179, 0.19, 0.025, 'z', 24, 0), 0, 0.4075, z));
    // Outlet elbow, turned to the rear
    pipe('heat', 0.16, [[1.9, 2.3, -3.85], [2.06, 2.31, -3.86], [2.2, 2.36, -3.96], [2.25, 2.42, -4.16], [2.25, 2.46, -4.4]]); // prettier-ignore
    volute('zinc', 1.93, Kit.ring(0.155, 0.19, 0.045, 'x', 28));
    volute('dark', 2.25, Kit.at(Kit.cyl(0.145, 0.01, 'z', 20, 0), 0, 0.161, -0.551));
    volute('heat', 2.25, Kit.at(Kit.ring(0.145, 0.178, 0.05, 'z', 28), 0, 0.16, -0.54));
    // Bracket down to the flywheel housing
    volute('forged', 1.27, Kit.at(Kit.box(0.24, 0.62, 0.05, 0.012), 0, -0.5, 0.12));

    const holder = new Group();
    holder.rotation.z = side * dims.bankDeg * RAD;
    p.banks[bank].add(holder);
    moving.turbos.push(
      wheel(p, holder, 'steel', side * (AT.compressor - 0.06), 0.18, -side),
      wheel(p, holder, 'bronze', side * (AT.turbine + 0.03), 0.17, side),
    );
    p.anchors.push([side * 1.27, AT.y, AT.z]);
  }
}

const COMPRESSOR: Vec2[] = [
  [0.19, -0.36],
  [0.235, -0.36],
  [0.235, -0.32],
  [0.215, -0.31],
  [0.215, -0.17],
  [0.27, -0.12],
  [0.34, -0.06],
  [0.36, 0.06],
  [0.34, 0.12],
  [0.08, 0.12],
  [0.08, 0.1],
  [0.2, 0.06],
  [0.185, -0.1],
  [0.19, -0.36],
];
const BEARING: Vec2[] = [
  [0, -0.18],
  [0.24, -0.18],
  [0.24, -0.13],
  [0.16, -0.09],
  [0.14, 0.04],
  [0.21, 0.1],
  [0.21, 0.17],
  [0, 0.17],
];
const TURBINE: Vec2[] = [
  [0.08, -0.13],
  [0.3, -0.12],
  [0.33, 0],
  [0.31, 0.08],
  [0.22, 0.14],
  [0.17, 0.26],
  [0.17, 0.31],
  [0.15, 0.31],
  [0.15, 0.1],
  [0.18, 0],
  [0.08, -0.1],
];

/** A wheel with curved blades that turns about the shaft. dir points out of the housing. */
function wheel(p: Part, holder: Group, finish: Finish, x: number, r: number, dir: number): Group {
  const spin = new Group();
  spin.position.set(x, AT.y, AT.z);
  holder.add(spin);
  const hub = Kit.lathe([[0, -0.08], [r * 0.95, -0.08], [r * 0.4, -0.02], [r * 0.24, 0.08], [0, 0.11]], 24); // prettier-ignore
  const blades = Array.from({ length: 12 }, (_, i) =>
    Kit.ext(
      Kit.poly([
        [r * 0.2, -0.07],
        [r * 0.95, -0.07],
        [r * 0.72, 0.07],
        [r * 0.2, 0.07],
      ]),
      0.01,
      { bevel: 0 },
    ) // prettier-ignore
      .rotateX(0.35)
      .rotateY((i / 12) * Math.PI * 2),
  );
  const pieces = [hub, ...blades].map((g) => g.rotateZ((-dir * Math.PI) / 2));
  p.mesh(finish, pieces, spin);
  return spin;
}
