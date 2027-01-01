import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FINGER } from '../dims';
import type { DieselMoving } from '../moving';
import { SPRING } from '../pose';
import { FLOOR_Y, KINDS, SIDES, valveAt } from '../shapes';

/** End of the stem: the round end of the finger rests on it. */
const TIP = FINGER.pivot[1] - FINGER.tipR;
const COUNT = dims.bores.length * 4;

/** Something at every valve, in its frame. */
const atValves = (put: (frame: ReturnType<typeof valveAt>) => void) => {
  for (const side of SIDES) for (const z of dims.bores) for (const kind of KINDS) put(valveAt(side, z, kind)); // prettier-ignore
};
const anchorsAt = (p: Part, x: number, y: number) => {
  for (const side of SIDES) for (const z of dims.bores) p.anchors.push([side * x, dims.headY + y, z + dims.valveZ]);
};

/** Valve with two grooves near the end of its stem, which hold the collets. */
const valve = () => {
  const r = dims.valveR;
  const stem = 0.0296;
  return Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.022], [r * 0.82, 0.045], [r * 0.45, 0.085], [0.036, 0.15], [stem, 0.22], [stem, TIP - 0.09], [stem - 0.006, TIP - 0.08], [stem, TIP - 0.07], [stem, TIP], [0, TIP]], 16); // prettier-ignore
};

/** Two for each cylinder, one under either camshaft, on the side toward the belts. */
export function intakevalves(p: Part, moving: DieselMoving): void {
  moving.intakeValves = p.instanced('steel', [valve()], COUNT / 2);
  for (const z of dims.bores) p.anchors.push([dims.valveX, dims.headY + 0.4, z + dims.valveZ]);
}

/** The other two, on the side toward the flywheel. */
export function exhaustvalves(p: Part, moving: DieselMoving): void {
  moving.exhaustValves = p.instanced('exvalve', [valve()], COUNT / 2);
  for (const z of dims.bores) p.anchors.push([-dims.valveX, dims.headY + 0.4, z - dims.valveZ]);
}

/** Springs with the plate on top and the collets that hold it on the stem, and the seals of the stems below. */
export function springs(p: Part, moving: DieselMoving): void {
  const top = SPRING.length - 0.02;
  moving.springs = p.instanced(
    {
      satin: [Kit.coil(0.098, 0.016, SPRING.length, 5, 27, 3)],
      zinc: [Kit.at(Kit.lathe([[0.042, 0], [0.066, 0], [0.074, 0.02], [0.115, 0.02], [0.115, 0.04], [0.06, 0.05], [0.042, 0.05]], 11), 0, top, 0)], // prettier-ignore
      bronze: [Kit.at(Kit.ring(0.03, 0.042, 0.056, 'y', 10, 0), 0, top + 0.026, 0)],
    },
    COUNT,
  );
  const floor = FLOOR_Y - dims.headY;
  atValves((frame) => {
    p.add('satin', Kit.at(Kit.ring(0.034, 0.115, 0.01, 'y', 16, 0), 0, floor + 0.013, 0).applyMatrix4(frame));
    p.add('rubber', Kit.at(Kit.lathe([[0.031, 0], [0.054, 0], [0.054, 0.06], [0.044, 0.08], [0.031, 0.08]], 9), 0, 0.655, 0).applyMatrix4(frame)); // prettier-ignore
  });
  anchorsAt(p, dims.valveX, 0.8);
}

/** Levers with rollers that press the valves open, and the hydraulic elements on which they rock. */
export function fingers(p: Part, moving: DieselMoving): void {
  moving.fingers = p.instanced({ satin: lever(), steel: roller() }, COUNT);
  const [u, v] = FINGER.pivot;
  atValves((frame) => {
    const element = [
      Kit.lathe([[0, v - 0.4], [0.054, v - 0.4], [0.058, v - 0.39], [0.058, v - 0.13], [0.046, v - 0.12], [0, v - 0.12]], 7), // prettier-ignore
      Kit.lathe([[0, v - 0.12], [0.03, v - 0.12], [0.03, v - 0.05], [0.04, v - 0.02], [0.034, v + 0.012], [0, v + 0.024]], 6), // prettier-ignore
    ];
    p.add('steel', element.map((g) => g.translate(u, 0, 0).applyMatrix4(frame))); // prettier-ignore
  });
  anchorsAt(p, dims.valveX + u, v);
}

/** Pressed from sheet metal: two side walls, a cap over the ball of the element, and the round end on the stem. */
function lever() {
  const { tip, tipR, roller: axle } = FINGER;
  const side = Kit.poly([[0.055, 0], [0.045, 0.055], [-0.05, 0.06], [-0.12, 0.045], [axle[0], 0.062], [-0.28, 0.045], [-tip - 0.045, 0.02], [-tip - 0.05, -0.01], [-tip, -tipR + 0.012], [-0.28, -0.05], [axle[0], -0.045], [-0.06, -0.04], [0.02, -0.03]]); // prettier-ignore
  return [
    ...[-0.044, 0.044].map((z) => Kit.at(Kit.ext(side, 0.014, { bevel: 0 }), 0, 0, z)),
    Kit.at(Kit.box(0.09, 0.03, 0.084, 0), 0, 0.045, 0),
    Kit.at(Kit.cyl(tipR, 0.08, 'z', 9), -tip, 0, 0),
    Kit.at(Kit.box(0.05, 0.02, 0.084, 0), -0.085, 0, 0),
  ];
}

const roller = () => [
  Kit.at(Kit.ring(0.045, FINGER.rollerR, 0.056, 'z', 11, 0), ...FINGER.roller, 0),
  Kit.at(Kit.cyl(0.036, 0.108, 'z', 7), ...FINGER.roller, 0),
];
