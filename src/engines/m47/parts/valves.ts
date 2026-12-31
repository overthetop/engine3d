import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, FINGER } from '../dims';
import type { M47Moving } from '../moving';
import { SPRING } from '../pose';
import { SIDES, valveFrame } from '../shapes';

/** End of the stem: the round end of the finger rests on it. */
const TIP = FINGER.pivot[1] - FINGER.tipR;

/** 16 equal valves, the fingers with rollers that open them, and the hydraulic elements that take up the play. */
export function valves(p: Part, moving: M47Moving): void {
  const r = dims.valveR;
  const valve = [
    Kit.lathe([[0, 0], [r - 0.008, 0], [r, 0.01], [r, 0.022], [r * 0.82, 0.045], [r * 0.45, 0.085], [0.036, 0.15], [0.0296, 0.22], [0.0296, TIP], [0, TIP]], 20), // prettier-ignore
    // Retainer around two keepers
    Kit.at(Kit.lathe([[0.03, 0], [0.066, 0], [0.074, 0.02], [0.115, 0.02], [0.115, 0.04], [0.06, 0.05], [0.03, 0.05]], 16), 0, SPRING.y + SPRING.length - 0.02, 0), // prettier-ignore
  ];
  const count = dims.bores.length * 4;
  moving.valves = {
    valve: p.instanced('exvalve', valve, count),
    spring: p.instanced('satin', [Kit.coil(0.098, 0.016, SPRING.length, 5, 44, 5)], count),
    finger: p.instanced({ satin: finger(), steel: roller() }, count),
  };
  const [u, v] = FINGER.pivot;
  for (const side of SIDES) {
    for (const z of dims.bores) {
      for (const s of [-1, 1]) {
        const element = [
          Kit.lathe([[0, v - 0.4], [0.054, v - 0.4], [0.058, v - 0.39], [0.058, v - 0.13], [0.046, v - 0.12], [0, v - 0.12]], 12), // prettier-ignore
          Kit.lathe([[0, v - 0.12], [0.03, v - 0.12], [0.03, v - 0.05], [0.04, v - 0.02], [0.034, v + 0.012], [0, v + 0.024]], 10), // prettier-ignore
        ];
        p.add('steel', element.map((g) => g.translate(u, 0, 0).applyMatrix4(valveFrame(side, z + s * dims.valveZ)))); // prettier-ignore
      }
      p.anchors.push([side * dims.valveX, dims.headY + 0.7, z + dims.valveZ]);
    }
  }
}

/** Pressed from sheet metal: two side walls, a cap over the ball of the element, and the round end on the stem. */
function finger() {
  const { tip, tipR, roller: axle } = FINGER;
  const side = Kit.poly([[0.055, 0], [0.045, 0.055], [-0.05, 0.06], [-0.12, 0.045], [axle[0], 0.062], [-0.28, 0.045], [-tip - 0.045, 0.02], [-tip - 0.05, -0.01], [-tip, -tipR + 0.012], [-0.28, -0.05], [axle[0], -0.045], [-0.06, -0.04], [0.02, -0.03]]); // prettier-ignore
  return [
    ...[-0.044, 0.044].map((z) => Kit.at(Kit.ext(side, 0.014, { bevel: 0 }), 0, 0, z)),
    Kit.at(Kit.box(0.09, 0.03, 0.084, 0.006), 0, 0.045, 0),
    Kit.at(Kit.cyl(tipR, 0.08, 'z', 14), -tip, 0, 0),
    Kit.at(Kit.box(0.05, 0.02, 0.084, 0.004), -0.085, 0, 0),
  ];
}

const roller = () => [
  Kit.at(Kit.ring(0.045, FINGER.rollerR, 0.056, 'z', 18, 0), ...FINGER.roller, 0),
  Kit.at(Kit.cyl(0.036, 0.108, 'z', 12), ...FINGER.roller, 0),
];
