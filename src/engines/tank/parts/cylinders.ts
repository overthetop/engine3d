import { type BufferGeometry, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { seat, type TankMoving } from '../moving';
import { BANKS, CYLINDERS, inBank, nut, onCylinder, onValve, sideOf, slab, valveAxis, zsOf } from '../shapes';

/** Half the length and half the width of the box round the valves. */
const BOX = { x: 0.78, z: 0.435, floor: 2.72 };
/** The nozzle leans away from the V, past the camshaft. */
export const NOZZLE_DEG = 15;
/** Holes of the fins, just inside the outside of the barrel. */
const FIN_BORE = 0.428;
/** Faces of the ports, up the bore and away from its axis. */
export const PORT = { up: 2.52, out: 0.72, r: 0.15 };
/** Sleeves between the cylinders, round the camshaft. */
export const SLEEVE_R = 0.19;

/** Steel barrels with a shrunk-on muff of aluminum fins, each in one piece with its head. */
export function cylinders(p: Part, moving: TankMoving): void {
  const fins = [
    ...Array.from({ length: 10 }, (_, i) => fin(1.34 + i * 0.08, 0.98 + i * 0.012, 0.92, 0.3)),
    ...Array.from({ length: 7 }, (_, i) => fin(2.15 + i * 0.08, 1.24, 0.925, 0.2)),
  ];
  seat(p, moving, {
    alu: [
      ...fins,
      Kit.lathe([[0.405, 1.27], [0.43, 1.28], [0.43, 2.1], [0.47, 2.12], [0.47, 2.3], [0.44, 2.72]], 22), // prettier-ignore
      Kit.lathe(
        [
          [dims.boreR, 2.2],
          [0.35, 2.231],
          [0.29, 2.288],
          [0.2, 2.344],
          [0.1, 2.379],
          [0, dims.headY],
        ],
        22,
      ),
      ...[1, -1].flatMap(port),
      ...box(),
      ...saddles(-1),
      ...[1, -1].map((s) => onValve(s as 1 | -1, 0.41, Kit.cyl(0.135, 0.11, 'y', 14, 0))), // seats of the springs
    ],
    liner: [Kit.lathe([[dims.boreR, 2.2], [dims.boreR, 0.875]], 30)], // prettier-ignore
    forged: [
      Kit.lathe([[dims.boreR + 0.004, 0.868], [0.398, 0.868], [0.404, 0.88], [0.404, 1.151], [0.47, 1.151], [0.47, 1.196], [0.42, 1.21], [0.404, 1.28]], 22), // prettier-ignore
    ],
    steel: [1, -1].map((s) => onValve(s as 1 | -1, -0.002, Kit.ring((s > 0 ? 0.16 : 0.145) - 0.03, (s > 0 ? 0.16 : 0.145) + 0.006, 0.03, 'y', 12, 0))), // prettier-ignore
    bronze: [1, -1].map((s) => onValve(s as 1 | -1, 0.37, Kit.cyl(0.05, 0.2, 'y', 10, 0))),
  });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 1.8, 0.5));
}

/** A fin. Round the bore it has a hole, without the edge that is out of sight on the barrel. */
function fin(y: number, w: number, d: number, r: number): BufferGeometry {
  const open = y < dims.headY;
  const shape = Kit.rect(w, d, r);
  if (open) Kit.hole(shape, 0, 0, FIN_BORE);
  const plate = Kit.plan(shape, y - 0.014, y + 0.014, { bevel: 0, curve: 2 });
  if (!open) return plate;
  const pos = plate.getAttribute('position');
  const nrm = plate.getAttribute('normal');
  const keep = Array.from({ length: pos.count }, (_, i) => i).filter((i) => {
    const first = i - (i % 3);
    return [0, 1, 2].some((k) => Math.hypot(pos.getX(first + k), pos.getZ(first + k)) > FIN_BORE + 1e-3);
  });
  return Kit.geo(
    keep.flatMap((i) => [pos.getX(i), pos.getY(i), pos.getZ(i)]),
    keep.flatMap((i) => [nrm.getX(i), nrm.getY(i), nrm.getZ(i)]),
  );
}

/** Pipe from a valve to the flange on the side, with its studs. */
function port(side: number): BufferGeometry[] {
  const s = side as 1 | -1;
  const [x, y] = valveAxis(s).along(0.02);
  const flange = Kit.ext(Kit.hole(Kit.rect(0.4, 0.4, 0.07), 0, 0, PORT.r - 0.02), 0.05, { bevel: 0, curve: 5 });
  return [
    Kit.tube([[x, y, 0], [x + s * 0.13, y + 0.12, 0], [s * 0.5, PORT.up, 0], [s * PORT.out, PORT.up, 0]], PORT.r, 5, 12), // prettier-ignore
    Kit.at(flange.rotateY(Math.PI / 2), s * (PORT.out - 0.025), PORT.up, 0),
  ];
}

/** The lower half of the box round the valves, open at the top. */
function box(): BufferGeometry[] {
  const { x, z, floor } = BOX;
  const top = dims.camY;
  const rim = Kit.rect(x * 2 + 0.06, z * 2, 0.16);
  rim.holes.push(Kit.rectPath(x * 2 - 0.1, z * 2 - 0.12, 0.12));
  return [
    Kit.plan(Kit.rect(x * 2, z * 2 - 0.02, 0.14), floor - 0.03, floor + 0.02, { bevel: 0, curve: 3 }),
    Kit.plan(rim, top - 0.045, top - 0.002, { bevel: 0, curve: 4 }),
    ...[1, -1].map((s) => slab(0.04, top - floor, z * 2 - 0.16, s * (x - 0.02), (top + floor) / 2)), // prettier-ignore
  ];
}

/** End walls with half of the opening for the camshaft: dir -1 for the cylinder, and 1 for the cover above it. */
function saddles(dir: 1 | -1): BufferGeometry[] {
  return [-1, 1].map((end) => {
    const wide = BOX.x - 0.03;
    const r = end > 0 ? BEARING_R + 0.012 : 0.165;
    const y = dims.camY + dir * 0.002;
    const shape = new Shape();
    const far = dir < 0 ? BOX.floor : 0;
    const roof: Vec2[] = dir < 0 ? [[-wide, far], [wide, far]] : [[wide, ROOF.eave - 0.02], [ROOF.ridge, ROOF.y - 0.02], [-ROOF.ridge, ROOF.y - 0.02], [-wide, ROOF.eave - 0.02]]; // prettier-ignore
    shape.moveTo(wide, y);
    for (const [x, v] of dir < 0 ? roof.toReversed() : roof) shape.lineTo(x, v);
    shape.lineTo(-wide, y);
    shape.lineTo(-r, y);
    shape.absarc(0, dims.camY, r, Math.PI, 0, dir > 0);
    return Kit.at(Kit.ext(shape, 0.07, { bevel: 0, curve: 4 }), 0, 0, end * (BOX.z - 0.04));
  });
}

/** Radius of the camshaft's bearings in the split between cylinder and cover. */
export const BEARING_R = 0.0834;
/** Roof of a rocker cover: flat in the middle, and sloping down over both valves. */
const ROOF = { eave: 3.17, ridge: 0.46, y: 3.5 };

/** Covers that close the box round the valves and carry the rocker shafts. */
export function rockercovers(p: Part, moving: TankMoving): void {
  const { x, z } = BOX;
  const base = dims.camY;
  const outer: Vec2[] = [[x, base], [x, ROOF.eave], [ROOF.ridge, ROOF.y], [-ROOF.ridge, ROOF.y], [-x, ROOF.eave], [-x, base]]; // prettier-ignore
  const inner: Vec2[] = [[-x + 0.045, base], [-x + 0.045, ROOF.eave - 0.02], [-ROOF.ridge + 0.02, ROOF.y - 0.045], [ROOF.ridge - 0.02, ROOF.y - 0.045], [x - 0.045, ROOF.eave - 0.02], [x - 0.045, base]]; // prettier-ignore
  const rim = Kit.rect(x * 2 + 0.06, z * 2, 0.16);
  rim.holes.push(Kit.rectPath(x * 2 - 0.1, z * 2 - 0.12, 0.12));
  const edge: Vec2[] = [[0.74, 0.34], [0.74, -0.34], [0.42, 0.395], [0.42, -0.395]]; // prettier-ignore
  const around = [...edge, ...edge.map(([a, b]): Vec2 => [-a, b])];
  // Pads that hold the rocker shafts, from the roof down
  const pad = (s: number, at: number) => slab(0.1, 0.32, 0.03, s * 0.33, 3.3, at);
  const nozzle = 3.5 - dims.headY;
  seat(p, moving, {
    alu: [
      Kit.ext(Kit.poly([...outer, ...inner]), z * 2 - 0.02, { bevel: 0.01 }),
      Kit.plan(rim, base + 0.002, base + 0.045, { bevel: 0, curve: 3 }),
      ...saddles(1),
      ...[1, -1].flatMap((s) => [pad(s, s * 0.069), pad(s, s * 0.235)]),
      Kit.at(Kit.lathe([[0.075, -0.07], [0.12, -0.05], [0.12, 0.06], [0.11, 0.07], [0.075, 0.07], [0.075, -0.07]], 12), nozzle * Math.tan(NOZZLE_DEG * RAD), 3.52, 0, 0, 0, -NOZZLE_DEG * RAD), // prettier-ignore
      ...[-0.3, 0.3].map((dz) => slab(0.05, 0.03, 0.2, -0.2, ROOF.y + 0.012, dz)),
    ],
    zinc: around.map(([a, b]) => Kit.at(nut(0.032, 0.05), a, base + 0.045, b)),
    bolt: [[0.16, 0.33], [-0.16, 0.33], [0.16, -0.33], [-0.16, -0.33]].map(([a, b]) => Kit.at(nut(0.036, 0.05), a, ROOF.y, b)), // prettier-ignore
    rubber: [Kit.plan(rimGasket(), base - 0.003, base + 0.003, { bevel: 0, curve: 2 })],
  });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 3.5, -0.3));
}

function rimGasket(): Shape {
  const rim = Kit.rect(BOX.x * 2 + 0.066, BOX.z * 2 + 0.006, 0.16);
  rim.holes.push(Kit.rectPath(BOX.x * 2 - 0.1, BOX.z * 2 - 0.12, 0.12));
  return rim;
}

/** Small lids over the adjusting screws, upper and lower on each cylinder. */
export function adjustcovers(p: Part, moving: TankMoving): void {
  const slope = Math.atan2(ROOF.y - ROOF.eave, BOX.x - ROOF.ridge);
  const lid = Kit.poly(Kit.hull([[0, 0, 0.1], [0, 0.145, 0.045], [0, -0.145, 0.045]], 0, 16)); // prettier-ignore
  const middle: Vec2 = [(BOX.x + ROOF.ridge) / 2, (ROOF.y + ROOF.eave) / 2];
  const pieces = (s: number) => {
    const on = (g: BufferGeometry) => Kit.at(g.rotateZ(-s * slope), s * middle[0], middle[1], 0);
    return {
      alu: [on(Kit.plan(lid.clone(), 0.01, 0.045, { bevel: 0, curve: 1 })), on(Kit.at(Kit.cyl(0.07, 0.03, 'y', 14, 0), 0, 0.05, 0))], // prettier-ignore
      rubber: [on(Kit.plan(lid.clone(), 0.001, 0.009, { bevel: 0, curve: 1 }))],
      zinc: [-1, 1].map((d) => on(Kit.at(nut(0.03, 0.04), 0, 0.045, d * 0.145))),
    };
  };
  const [a, b] = [pieces(1), pieces(-1)];
  seat(p, moving, { alu: [...a.alu, ...b.alu], rubber: [...a.rubber, ...b.rubber], zinc: [...a.zinc, ...b.zinc] });
  for (const c of CYLINDERS) for (const s of [1, -1]) p.anchors.push(onCylinder(c, middle[1], s * middle[0]));
}

/** Eighteen studs and nuts round the foot of every cylinder. */
export function basenuts(p: Part, moving: TankMoving): void {
  seat(p, moving, {
    zinc: Kit.circle(18, 0.4375, 10 * RAD).map(([x, z]) => Kit.at(nut(0.033, 0.05), x, 1.197, z)),
  });
  for (const c of CYLINDERS) p.anchors.push(onCylinder(c, 1.22, 0.44));
}

/** Where the oil from the rocker boxes leaves, low on the outside of each cylinder. */
const DRAIN = { up: 2.83, out: 0.89 };

/** Pipes along the outside of each bank that take the oil from the rocker boxes back to the pan. */
export function draintubes(p: Part): void {
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const zs = zsOf(bank);
    const at = (up: number, out: number, z: number): Vec3 => [...inBank(up, out, side), z];
    const [x, y] = inBank(DRAIN.up, DRAIN.out, side);
    const pipe = (r: number, points: Vec3[], steps = 24) => Kit.tube(points, r, steps, 8);
    p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.055, zs[0] - zs[5] + 0.3, 'z', 12, 0), x, y, (zs[0] + zs[5]) / 2));
    for (const z of zs) {
      p.addBank(bank, 'satin', pipe(0.045, [at(BOX.floor + 0.02, BOX.x - 0.03, z + 0.22), at(DRAIN.up + 0.04, DRAIN.out - 0.05, z + 0.22), at(DRAIN.up, DRAIN.out, z + 0.22)], 4)); // prettier-ignore
      if (z === zs[0]) continue;
      p.addBank(bank, 'rubber', Kit.at(Kit.cyl(0.07, 0.2, 'z', 12), x, y, z + 0.475));
      for (const dz of [-0.07, 0.07]) p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.069, 0.077, 0.02, 'z', 10, 0), x, y, z + 0.475 + dz)); // prettier-ignore
    }
    // Down to the rail of the oil pan at both ends, at the rear round starter and generator
    const X = (v: number) => side * v;
    const front = 2.84;
    const rear = -2.84;
    p.addBank(bank, 'satin', pipe(0.055, [[x, y, zs[0] + 0.14], [x, y, front - 0.06], [X(2.55), y - 0.14, front], [X(1.55), 0.55, front], [X(1.28), 0.1, front], [X(1.24), -0.5, front], [X(1.22), -0.88, front]], 26)); // prettier-ignore
    p.addBank(bank, 'satin', pipe(0.055, [[x, y, zs[5] - 0.14], [x, y, rear + 0.06], [X(2.6), y - 0.14, rear], [X(2.42), 0.75, rear], [X(2.24), 0.05, rear], [X(2.14), -0.55, rear], [X(1.8), -0.9, rear], [X(1.2), -0.93, rear]], 26)); // prettier-ignore
    p.addBank(bank, 'zinc', Kit.at(Kit.box(0.05, 0.16, 0.24, 0.006), X(1.14), -0.9, front), Kit.at(Kit.box(0.05, 0.16, 0.24, 0.006), X(1.14), -0.93, rear)); // prettier-ignore
    p.addBank(bank, 'rubber', Kit.at(Kit.cyl(0.071, 0.2, 'y', 14), X(1.26), -0.2, front));
    for (const dy of [-0.07, 0.07]) p.addBank(bank, 'zinc', Kit.at(Kit.ring(0.07, 0.078, 0.02, 'y', 12, 0), X(1.26), -0.2 + dy, front)); // prettier-ignore
    p.anchors.push([x, y, zs[2]]);
  }
}
