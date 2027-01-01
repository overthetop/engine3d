/* Cylinder heads, and what is pressed or screwed into them. */
import { Path } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { seat, type VTwinMoving } from '../moving';
import { BOX, CYLINDERS, finEdge, finShape, HEAD_BOLT, inBank, PLUG_X, PORT, RELEASE_X, SIDE_SEAT, sideHole, sideOf, valveX } from '../shapes'; // prettier-ignore
import { HEAD_CORNERS } from './cases';

const BODY = { half: 0.61, top: 3.33 };
/** Slope of both ports. They fall away from the head. */
const FALL = 0.3;

/** Cylinder heads: chamber, ports, fins, and the deck that the rocker box stands on. */
export function heads(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    const valves = [valveX(c, 0), valveX(c, 1)];
    const wells = (shape: ReturnType<typeof Kit.rect>, r: number, spring: number) => {
      for (const [x, z] of HEAD_CORNERS) Kit.hole(shape, x, -z, r);
      for (const x of valves) Kit.hole(shape, x, 0, spring);
      return shape;
    };
    const slab = wells(Kit.rect(1.16, 1.18, 0.18), 0.04, 0);
    slab.holes.length = HEAD_CORNERS.length;
    slab.holes.push(
      new Path(
        Kit.rect(1.0, 0.54, 0.26, s * 0.02)
          .getPoints(8)
          .reverse(),
      ),
    );
    p.addBank(c, 'deck', Kit.plan(slab, dims.headY, dims.seatY, { bevel: 0.004, curve: 10 }));
    p.addBank(c, 'wrinkle', Kit.plan(wells(Kit.rect(BODY.half * 2, BODY.half * 2, 0.16), 0.04, 0.066), dims.seatY + 0.003, BODY.top, { bevel: 0.006, curve: 10 })); // prettier-ignore
    p.addBank(c, 'bowl', Kit.at(Kit.box(0.98, 0.004, 0.52, 0.001), s * 0.02, dims.seatY + 0.002, 0));
    // Wells for springs and bolts, and the deck on top with the holes of the pushrods
    p.addBank(c, 'wrinkle', Kit.plan(wells(Kit.rect(1.32, BODY.half * 2, 0.16), 0.068, 0.222), BODY.top, 3.6, { bevel: 0.006, curve: 14 })); // prettier-ignore
    const deck = wells(Kit.rect(1.94, 1.66, 0.14, 0, -0.21), 0.068, 0.222);
    for (const x of valves) Kit.hole(deck, x, -dims.tipZ - 0.01, 0.072);
    p.addBank(c, 'alu', Kit.plan(deck, 3.6, BOX.base - 0.002, { bevel: 0.008, curve: 14 }));
    for (let i = 0; i < 7; i++) {
      const up = 2.95 + i * 0.097;
      const half = 0.945 - i * 0.004;
      const [z0, z1] = [-0.985 + i * 0.03, 0.78];
      const fin = finShape(up, half, z0, z1, s);
      fin.holes.push(Kit.rectPath(1.2, 1.18, 0.16));
      p.addBank(c, 'wrinkle', Kit.plan(fin, up - 0.016, up + 0.016, { bevel: 0.004, curve: 5 }));
      p.addBank(c, 'deck', Kit.plan(finEdge(up, half, z0, z1, s), up - 0.0105, up + 0.0105, { bevel: 0, curve: 3 }));
    }
    ports(p, c);
    for (const x of [PLUG_X, RELEASE_X]) {
      const r = x === PLUG_X ? 0.11 : 0.095;
      p.addBank(c, 'alu', Kit.at(Kit.ring(0.058, r, SIDE_SEAT - 0.35, 'y', 24, 0.01), 0, (SIDE_SEAT + 0.35) / 2).applyMatrix4(sideHole(s * x))); // prettier-ignore
    }
    p.anchors.push([...inBank(3.2, 0.94, s), -0.3]);
  }
}

function ports(p: Part, c: number): void {
  const s = sideOf(c);
  const tilt = -s * FALL;
  const pipe = (r: number, length: number, x: number, y: number) => Kit.at(Kit.ring(r, r + 0.07, length, 'x', 32), x, y, 0, 0, 0, tilt); // prettier-ignore
  // The exhaust port points away from the V and down, with a stud on each side
  p.addBank(c, 'alu', pipe(0.19, 0.36, s * (PORT.outlet - 0.18), PORT.exhaustUp + 0.05));
  p.addBank(c, 'dark', Kit.at(Kit.cyl(0.192, 0.01, 'x', 26, 0), s * (PORT.outlet - 0.2), PORT.exhaustUp + 0.06, 0, 0, 0, tilt)); // prettier-ignore
  const flange = Kit.poly(
    Kit.hull([
      [0, 0, 0.27],
      [-0.33, 0, 0.075],
      [0.33, 0, 0.075],
    ]),
  );
  Kit.hole(flange, 0, 0, 0.2);
  p.addBank(c, 'alu', Kit.at(Kit.at(Kit.ext(flange, 0.06), 0, 0, 0, 0, Math.PI / 2), s * (PORT.outlet - 0.03), PORT.exhaustUp, 0, 0, 0, tilt)); // prettier-ignore
  for (const z of [-0.33, 0.33]) p.addBank(c, 'zinc', Kit.at(Kit.cyl(0.026, 0.24, 'x', 10), s * (PORT.outlet + 0.1), PORT.exhaustUp - 0.04, z, 0, 0, tilt)); // prettier-ignore
  p.addBank(c, 'alu', Kit.at(Kit.ring(0.22, 0.3, 0.1, 'x', 32), -s * (PORT.inlet - 0.05), PORT.up, 0));
  p.addBank(c, 'dark', Kit.at(Kit.cyl(0.222, 0.01, 'x', 26, 0), -s * (PORT.inlet - 0.06), PORT.up, 0));
}

/** Long nuts on the studs. They clamp the cylinder between head and crankcase. */
export function headbolts(p: Part, moving: VTwinMoving): void {
  const nut = ([x, z]: readonly [number, number]) => [
    Kit.at(Kit.cyl(0.034, 0.62, 'y', 12), x, 3.03, z),
    Kit.at(Kit.ring(0.03, 0.06, 0.014, 'y', 18), x, 3.34, z),
    Kit.at(Kit.cyl(0.05, 0.1, 'y', 12), x, 3.395, z),
  ];
  seat(p, moving, { zinc: HEAD_CORNERS.flatMap(nut) });
  for (const s of [1, -1]) p.anchors.push([...inBank(3.44, HEAD_BOLT, s), HEAD_BOLT]);
}

/** Hard rings that the valves close against. */
export function seats(p: Part): void {
  for (const c of CYLINDERS)
    for (const e of [0, 1] as const) {
      const r = VALVE_R[e];
      p.addBank(c, e ? 'forged' : 'satin', Kit.at(Kit.lathe([[r - 0.028, 0.012], [r - 0.008, 0], [r + 0.02, 0], [r + 0.02, 0.07], [r - 0.028, 0.07], [r - 0.028, 0.012]], 36), valveX(c, e), dims.seatY + 0.004, 0)); // prettier-ignore
      p.anchors.push([...inBank(dims.seatY, e ? dims.exhaustX : -dims.intakeX, sideOf(c)), 0.2]);
    }
}

/** Radius of the intake and exhaust valves. */
export const VALVE_R = [0.25, 0.2] as const;

/** Sleeves that guide the valve stems, with a seal on top. */
export function guides(p: Part): void {
  for (const c of CYLINDERS)
    for (const e of [0, 1] as const) {
      const at = (g: ReturnType<typeof Kit.ring>, y: number) => Kit.at(g, valveX(c, e), y, 0);
      p.addBank(c, 'bronze', at(Kit.ring(0.0405, 0.064, 0.36, 'y', 20), 3.24));
      p.addBank(c, 'black', at(Kit.lathe([[0.041, 0], [0.078, 0], [0.078, 0.05], [0.056, 0.075], [0.041, 0.075], [0.041, 0]], 20), 3.39)); // prettier-ignore
      p.anchors.push([...inBank(3.4, e ? dims.exhaustX : -dims.intakeX, sideOf(c)), 0]);
    }
}
