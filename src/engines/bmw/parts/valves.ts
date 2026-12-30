import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FINGER } from '../dims';
import type { BmwMoving } from '../moving';
import { SPRING } from '../pose';
import { fingerShaft, fromValve, rowOf, SIDES } from '../shapes';

/** Foot of the shim: the finger's round end rests on top of it. */
const TIP = FINGER.pivot[1] - FINGER.tipR - FINGER.shim;

/** 24 valves with double springs, and the fingers that open them. */
export function valves(p: Part, moving: BmwMoving): void {
  const valve = (r: number) => [
    Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.022], [r * 0.82, 0.045], [r * 0.45, 0.085], [0.036, 0.15], [0.03, 0.22], [0.03, TIP], [0, TIP]], 18), // prettier-ignore
    // Retainer around two keepers
    Kit.at(Kit.lathe([[0.03, 0], [0.066, 0], [0.074, 0.02], [0.122, 0.02], [0.122, 0.042], [0.06, 0.055], [0.03, 0.055]], 14), 0, SPRING.y + SPRING.length - 0.02, 0), // prettier-ignore
  ];
  const shim = Kit.at(Kit.cyl(0.045, FINGER.shim, 'y', 14, 0.003), 0, TIP + FINGER.shim / 2, 0);
  const count = dims.bores.length * 2;
  moving.valves = {
    intake: p.instanced({ steel: valve(dims.intake.r), zinc: [shim] }, count),
    exhaust: p.instanced({ exvalve: valve(dims.exhaust.r), zinc: [shim.clone()] }, count),
    spring: p.instanced(
      { satin: [Kit.coil(0.105, 0.0135, SPRING.length, 5, 38, 4)], forged: [Kit.coil(0.072, 0.01, SPRING.length, 6, 38, 3)] }, // prettier-ignore
      count * 2,
    ),
    finger: p.instanced({ polish: finger() }, count * 2),
  };
  for (const side of SIDES) {
    const [x, y] = fingerShaft(side);
    p.add('steel', Kit.at(Kit.cyl(0.055, 5.62, 'z', 18), x, y, 0));
    for (const z of [-2.82, 2.82]) p.add('bolt', Kit.at(Kit.hex(0.04, 0.03, 'z'), x, y, z));
    // Spring clips that hold the fingers beside each other
    for (const z of dims.bores) p.add('zinc', Kit.at(Kit.ring(0.055, 0.074, 0.16, 'z', 12, 0), x, y, z));
    const [vx, vy] = fromValve(side, [0, 0.7]);
    for (const z of dims.bores) p.anchors.push([vx, vy, z + rowOf(side).z]);
  }
}

/** The finger lies along +X from its shaft: hub, arm, the curved pad under the cam, and the round end on the shim. */
function finger() {
  const [px, py] = FINGER.pad;
  const { padR, tip, tipR } = FINGER;
  const arc = Array.from({ length: 11 }, (_, i) => {
    const a = (138 - i * 9.6) * (Math.PI / 180);
    return [px + Math.cos(a) * padR, py + Math.sin(a) * padR] as const;
  });
  const end = Array.from({ length: 7 }, (_, i) => {
    const a = (30 - i * 25) * (Math.PI / 180);
    return [tip + Math.cos(a) * tipR, Math.sin(a) * tipR] as const;
  });
  const outline = Kit.poly([...arc, ...end, [0.22, -0.02], [0.08, -0.05], [0, -0.075], [0, 0.07], [0.05, 0.055]]);
  return [Kit.ext(outline, 0.11, { bevel: 0.004, curve: 1 }), Kit.ring(0.056, 0.082, 0.12, 'z', 18, 0.006)];
}
