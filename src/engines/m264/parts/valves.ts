import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FINGER } from '../dims';
import type { M264Moving } from '../moving';
import { SPRING } from '../pose';
import { fromValve, rowOf, type Side, SIDES, valveFrame } from '../shapes';

/** End of the stem: the round end of the finger rests on it. */
const TIP = FINGER.pivot[1] - FINGER.tipR;

const COUNT = dims.bores.length * 2;

/** Valve with the retainer of its spring around two keepers. */
const valve = (r: number) => [
  Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.022], [r * 0.82, 0.045], [r * 0.45, 0.085], [0.036, 0.15], [0.03, 0.22], [0.03, TIP], [0, TIP]], 16), // prettier-ignore
  Kit.at(Kit.lathe([[0.03, 0], [0.066, 0], [0.074, 0.02], [0.118, 0.02], [0.118, 0.04], [0.06, 0.05], [0.03, 0.05]], 14), 0, SPRING.y + SPRING.length - 0.02, 0), // prettier-ignore
];

/** A name label for each pair of valves, at a height along the stems. */
function mark(p: Part, side: Side, v: number): void {
  const [x, y] = fromValve(side, [0, v]);
  for (const z of dims.bores) p.anchors.push([x, y, z + rowOf(side).z]);
}

/** The same pieces in the frame of every valve of one side. */
function onEach(side: Side, build: () => ReturnType<typeof Kit.cyl>) {
  return dims.bores.flatMap((z) => [-1, 1].map((s) => build().applyMatrix4(valveFrame(side, z + s * rowOf(side).z))));
}

export function intakevalves(p: Part, moving: M264Moving): void {
  moving.intakeValves = p.instanced('steel', valve(dims.intake.r), COUNT);
  mark(p, 1, 0.3);
}

export function exhaustvalves(p: Part, moving: M264Moving): void {
  moving.exhaustValves = p.instanced('exvalve', valve(dims.exhaust.r), COUNT);
  mark(p, -1, 0.3);
}

/** Rings of hard steel, pressed into the head. */
export function valveseats(p: Part): void {
  for (const side of SIDES) {
    const { r } = rowOf(side);
    p.add(side > 0 ? 'satin' : 'forged', onEach(side, () => Kit.lathe([[r - 0.032, 0.062], [r - 0.032, 0.034], [r - 0.004, 0.006], [r + 0.008, 0.006], [r + 0.008, 0.062], [r - 0.032, 0.062]], 16))); // prettier-ignore
    mark(p, side, 0.04);
  }
}

/** Small caps of rubber that wipe the oil off the stems, each with a garter spring. */
export function stemseals(p: Part): void {
  for (const side of SIDES) {
    const y = SPRING.y + 0.01;
    p.add('satin', onEach(side, () => Kit.lathe([[0.05, y], [0.088, y], [0.088, y + 0.008], [0.058, y + 0.012], [0.056, y + 0.07], [0.05, y + 0.07], [0.05, y]], 11))); // prettier-ignore
    p.add('red', onEach(side, () => Kit.lathe([[0.031, y + 0.06], [0.056, y + 0.07], [0.05, y + 0.1], [0.04, y + 0.125], [0.031, y + 0.125], [0.031, y + 0.06]], 11))); // prettier-ignore
    p.add(
      'steel',
      onEach(side, () => Kit.at(Kit.torus(0.046, 0.005, 'y', 11, 4), 0, y + 0.112, 0)),
    );
    mark(p, side, y + 0.08);
  }
}

export function springs(p: Part, moving: M264Moving): void {
  moving.springs = p.instanced('satin', [Kit.coil(0.1, 0.016, SPRING.length, 5, 40, 4)], COUNT * 2);
  for (const side of SIDES) mark(p, side, 0.75);
}

/** Small cylinders full of oil in the head. Each holds one finger on its ball and takes up the play. */
export function lifters(p: Part): void {
  const [u, v] = FINGER.pivot;
  for (const side of SIDES) {
    p.add('satin', onEach(side, () => Kit.at(Kit.lathe([[0, v - 0.44], [0.058, v - 0.44], [0.062, v - 0.43], [0.062, v - 0.13], [0.05, v - 0.12], [0, v - 0.12]], 12), u, 0, 0))); // prettier-ignore
    p.add('steel', onEach(side, () => Kit.at(Kit.lathe([[0, v - 0.12], [0.03, v - 0.12], [0.03, v - 0.05], [0.04, v - 0.02], [0.034, v + 0.012], [0, v + 0.024]], 12), u, 0, 0))); // prettier-ignore
    const [x, y] = fromValve(side, [u, v - 0.3]);
    for (const z of dims.bores) p.anchors.push([x, y, z + rowOf(side).z]);
  }
}

/** Width of the rollers. Those of the intake are narrower: two lobes lie side by side above them. */
export const ROLLER = { intake: 0.04, exhaust: 0.058 };

/** Pressed fingers with a roller on needles, between the lobes and the valves. */
export function intakefingers(p: Part, moving: M264Moving): void {
  moving.intakeFingers = p.instanced({ satin: finger(), steel: roller(ROLLER.intake) }, COUNT);
  mark(p, 1, 1.05);
}

export function exhaustfingers(p: Part, moving: M264Moving): void {
  moving.exhaustFingers = p.instanced({ satin: finger(), steel: roller(ROLLER.exhaust) }, COUNT);
  mark(p, -1, 1.05);
}

/** Two side walls, a cap over the ball of the element, and the round end on the stem. */
function finger() {
  const { tip, tipR, roller: axle } = FINGER;
  const side = Kit.poly([[0.055, 0.0], [0.045, 0.055], [-0.05, 0.06], [-0.12, 0.045], [axle[0], 0.062], [-0.28, 0.045], [-tip - 0.045, 0.02], [-tip - 0.05, -0.01], [-tip, -tipR + 0.012], [-0.28, -0.05], [axle[0], -0.045], [-0.06, -0.04], [0.02, -0.03]]); // prettier-ignore
  return [
    ...[-0.044, 0.044].map((z) => Kit.at(Kit.ext(side, 0.014, { bevel: 0 }), 0, 0, z)),
    Kit.at(Kit.box(0.09, 0.03, 0.084, 0.006), 0, 0.045, 0),
    Kit.at(Kit.cyl(tipR, 0.08, 'z', 10), -tip, 0, 0),
    Kit.at(Kit.box(0.05, 0.02, 0.084, 0.004), -0.085, 0.0, 0),
  ];
}

const roller = (width: number) => [
  Kit.at(Kit.ring(0.045, FINGER.rollerR, width, 'z', 12, 0), ...FINGER.roller, 0),
  Kit.at(Kit.cyl(0.036, 0.108, 'z', 8), ...FINGER.roller, 0),
];
