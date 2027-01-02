import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FINGER } from '../dims';
import type { BmwMoving } from '../moving';
import { SPRING } from '../pose';
import { fingerShaft, fromValve, rowOf, type Side, SIDES } from '../shapes';

/** Foot of the shim: the finger's round end rests on top of it. */
const TIP = FINGER.pivot[1] - FINGER.tipR - FINGER.shim;

const COUNT = dims.bores.length * 2;

/** Head and stem of a valve. */
const valve = (r: number) => [
  Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.022], [r * 0.82, 0.045], [r * 0.45, 0.085], [0.036, 0.15], [0.03, 0.22], [0.03, TIP], [0, TIP]], 15), // prettier-ignore
];

const anchors = (p: Part, side: Side, up: number) => {
  const [x, y] = fromValve(side, [0, up]);
  for (const z of dims.bores) p.anchors.push([x, y, z + rowOf(side).z]);
};

/** Twelve intake valves of 35 mm with stems of 6 mm. */
export function intakevalves(p: Part, moving: BmwMoving): void {
  moving.intakeValves = p.instanced({ steel: valve(dims.intake.r) }, COUNT);
  anchors(p, 1, 0.3);
}

/** Twelve exhaust valves of 30.5 mm. Sodium inside their stems carries the heat away. */
export function exhaustvalves(p: Part, moving: BmwMoving): void {
  moving.exhaustValves = p.instanced({ exvalve: valve(dims.exhaust.r) }, COUNT);
  anchors(p, -1, 0.3);
}

/** Two springs for every valve, one inside the other. A stripe of paint marks the end toward the head. */
export function springs(p: Part, moving: BmwMoving): void {
  moving.springs = p.instanced(
    { satin: [Kit.coil(0.105, 0.0135, SPRING.length, 5, 30, 4)], forged: [Kit.coil(0.072, 0.01, SPRING.length, 6, 28, 3)], yellow: [Kit.at(Kit.box(0.004, 0.02, 0.05, 0), 0.12, 0.04, 0)] }, // prettier-ignore
    COUNT * 2,
  );
  for (const side of SIDES) anchors(p, side, 0.7);
}

/** 24 fingers between the lobes and the valves. */
export function fingers(p: Part, moving: BmwMoving): void {
  moving.fingers = p.instanced({ polish: finger() }, COUNT * 2);
  for (const side of SIDES) anchors(p, side, 1.05);
}

/** Two hollow shafts that the fingers turn on, with the springs that hold the fingers in place. */
export function fingershafts(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = fingerShaft(side);
    p.add('steel', Kit.at(Kit.cyl(0.055, 5.7, 'z', 18), x, y, 0));
    for (const z of [-2.86, 2.86]) p.add('bolt', Kit.at(Kit.hex(0.04, 0.03, 'z'), x, y, z));
    for (const z of dims.bores) p.add('zinc', Kit.at(Kit.ring(0.055, 0.074, 0.16, 'z', 12, 0), x, y, z));
    // Bolt at the rear that keeps the shaft from turning
    p.add('bolt', Kit.boltAt(0.034, 0.05, x, y + 0.055, -2.69));
    p.anchors.push([x, y, 2.4], [x, y, -2.4]);
  }
}

/** 24 round shims of 9 mm, whose thickness sets the gap between lobe and finger, and the retainers around them. */
export function shims(p: Part, moving: BmwMoving): void {
  const shim = Kit.at(Kit.cyl(0.045, FINGER.shim, 'y', 12, 0.002), 0, TIP + FINGER.shim / 2, 0);
  const retainer = Kit.at(Kit.lathe([[0.03, 0], [0.066, 0], [0.074, 0.02], [0.122, 0.02], [0.122, 0.042], [0.06, 0.055], [0.03, 0.055]], 11), 0, SPRING.y + SPRING.length - 0.02, 0); // prettier-ignore
  moving.shims = p.instanced({ zinc: [shim], steel: [retainer] }, COUNT * 2);
  for (const side of SIDES) anchors(p, side, TIP);
}

/** The finger lies along +X from its shaft: hub, arm, the curved pad under the cam, and the round end on the shim. */
function finger() {
  const [px, py] = FINGER.roller;
  const { rollerR: padR, tip, tipR } = FINGER;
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
