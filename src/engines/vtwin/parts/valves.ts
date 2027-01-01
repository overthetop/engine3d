/* Valves, springs and the rocker arms that open them. */
import * as Kit from '../../../modeling/kit';
import type { Part, PartInstances } from '../../../modeling/part';
import { dims } from '../dims';
import type { VTwinMoving } from '../moving';
import { BOX, CYLINDERS, inBank, sideOf, socketHead, SPRING, valveX } from '../shapes';
import { VALVE_R } from './heads';

/** From the seat to the tip, which the roller of the rocker arm touches. */
const STEM = dims.rockerY - 0.05 - dims.seatY;

function valves(p: Part, e: 0 | 1): PartInstances {
  const r = VALVE_R[e];
  const head = Kit.lathe([[0, 0], [r - 0.01, 0], [r, 0.01], [r, 0.022], [r * 0.84, 0.046], [r * 0.45, 0.085], [0.055, 0.15], [0.0395, 0.24], [0.0395, STEM - 0.07], [0.033, STEM - 0.065], [0.033, STEM - 0.05], [0.0395, STEM - 0.045], [0.0395, STEM - 0.008], [0.034, STEM], [0, STEM]], 32); // prettier-ignore
  for (const c of CYLINDERS) p.anchors.push([...inBank(3.05, e ? dims.exhaustX : -dims.intakeX, sideOf(c)), 0]);
  return p.instanced({ [e ? 'exvalve' : 'steel']: [head] }, 2);
}

export const intakevalves = (p: Part, moving: VTwinMoving): void => void (moving.intakeValves = valves(p, 0));
export const exhaustvalves = (p: Part, moving: VTwinMoving): void => void (moving.exhaustValves = valves(p, 1));

const overValves = (p: Part, up: number) => {
  for (const c of CYLINDERS) for (const e of [0, 1]) p.anchors.push([...inBank(up, e ? dims.exhaustX : -dims.intakeX, sideOf(c)), 0]); // prettier-ignore
};

/** Two springs for each valve, one inside the other. They stand on y = 0 here. */
export function springs(p: Part, moving: VTwinMoving): void {
  moving.springs = p.instanced(
    { satin: [Kit.coil(0.182, 0.025, SPRING.length, 5, 84)], blued: [Kit.coil(0.118, 0.017, SPRING.length, 6.5, 84, 5)] }, // prettier-ignore
    4,
  );
  overValves(p, SPRING.y + 0.2);
}

/** Collar at the top of the springs, and the two locks that wedge it on the stem. The origin is at the top of the spring. */
export function retainers(p: Part, moving: VTwinMoving): void {
  moving.retainers = p.instanced(
    {
      titanium: [Kit.lathe([[0.062, -0.03], [0.098, -0.03], [0.1, 0], [0.205, 0], [0.208, 0.014], [0.13, 0.028], [0.1, 0.045], [0.07, 0.045], [0.062, -0.03]], 30)], // prettier-ignore
      steel: [-1, 1].map((s) => Kit.at(Kit.lathe([[0.04, -0.03], [0.058, -0.03], [0.07, 0.05], [0.04, 0.05], [0.04, -0.03]], 12), s * 0.0015, 0, 0)), // prettier-ignore
    },
    4,
  );
  overValves(p, SPRING.y + SPRING.length);
}

/** Forged arms with a roller over the valve and a cup over the pushrod. They turn around X at the origin. */
export function rockerarms(p: Part, moving: VTwinMoving): void {
  const [valve, rod] = [-dims.pivotZ, dims.tipZ - dims.pivotZ];
  const fork = [-0.038, 0.038].map((x) => Kit.at(Kit.box(0.022, 0.085, 0.16, 0.006), x, 0.008, valve + 0.05));
  moving.rockers = p.instanced(
    {
      forged: [
        Kit.ring(0.058, 0.098, 0.26, 'x', 26),
        Kit.at(Kit.box(0.1, 0.1, 0.34, 0.018), 0, 0.025, valve / 2 - 0.01, -0.03),
        ...fork,
        Kit.at(Kit.box(0.1, 0.11, rod - 0.1, 0.018), 0, 0.01, rod / 2 + 0.03),
        Kit.at(
          Kit.lathe(
            [
              [0.03, -0.085],
              [0.062, -0.085],
              [0.066, 0.04],
              [0.045, 0.06],
              [0, 0.06],
            ],
            18,
          ),
          0,
          0,
          rod,
        ),
      ],
      steel: [Kit.at(Kit.cyl(0.05, 0.05, 'x', 22), 0, 0, valve), Kit.at(Kit.cyl(0.018, 0.1, 'x', 10), 0, 0, valve)],
      bronze: [-1, 1].map((s) => Kit.at(Kit.ring(0.0505, 0.057, 0.06, 'x', 20, 0), s * 0.1, 0, 0)),
    },
    4,
  );
  for (const c of CYLINDERS) for (const e of [0, 1] as const) p.anchors.push([...inBank(4.0, sideOf(c) * valveX(c, e), sideOf(c)), 0.55]); // prettier-ignore
}

/** Each arm turns on its own shaft. A notch in the shaft lets a bolt of the support pass, and keeps it from turning. */
export function rockershafts(p: Part): void {
  for (const c of CYLINDERS)
    for (const e of [0, 1] as const) {
      const x = valveX(c, e);
      p.addBank(c, 'steel', Kit.at(Kit.ring(0.02, 0.05, 0.44, 'x', 20), x, dims.rockerY, dims.pivotZ));
      p.addBank(c, 'dark', Kit.at(Kit.box(0.05, 0.006, 0.07, 0.002), x + Math.sign(x) * 0.18, dims.rockerY + 0.049, dims.pivotZ)); // prettier-ignore
      p.anchors.push([...inBank(dims.rockerY, sideOf(c) * x, sideOf(c)), dims.pivotZ]);
    }
}

/** One support for each head, with the eyes of both shafts and a plate across the top. */
export function rockersupports(p: Part): void {
  for (const c of CYLINDERS) {
    const s = sideOf(c);
    for (const x of [-dims.intakeX - 0.19, 0.02, dims.exhaustX + 0.19]) {
      const wide = x === 0.02 ? 0.2 : 0.09;
      const leg = Kit.poly([[dims.pivotZ - 0.15, BOX.base + 0.055], [dims.pivotZ + 0.15, BOX.base + 0.055], [dims.pivotZ + 0.1, 4.03], [dims.pivotZ - 0.1, 4.03]]); // prettier-ignore
      Kit.hole(leg, dims.pivotZ, dims.rockerY, 0.052);
      const g = Kit.at(Kit.at(Kit.ext(leg, wide, { bevel: 0.01, curve: 14 }), 0, 0, 0, 0, -Math.PI / 2), s * x);
      p.addBank(c, 'alu', g);
    }
    const plate = Kit.rect(1.02, 0.34, 0.08, s * 0.02, -dims.pivotZ);
    Kit.hole(plate, s * 0.02, -dims.pivotZ, 0.06);
    p.addBank(c, 'alu', Kit.plan(plate, 4.03, 4.07, { bevel: 0.01 }));
    for (const x of [-0.37, 0.41]) for (const z of [-0.12, 0.12]) p.addBank(c, 'zinc', Kit.at(socketHead(0.034), s * x, 4.07, dims.pivotZ + z)); // prettier-ignore
    p.anchors.push([...inBank(4.07, 0, s), dims.pivotZ]);
  }
}
