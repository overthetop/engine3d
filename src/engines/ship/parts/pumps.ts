import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { ShipMoving } from '../moving';
import { bar, nuts } from '../shapes';
import { roller } from './roller';

/** Fuel pumps, one per cylinder, with their supply pipes and the shaft that sets how much they deliver. */
export function pumps(p: Part, moving: ShipMoving): void {
  const x = dims.camX;
  const base = dims.camY + 0.32;
  for (const z of dims.bores.map((each) => each + dims.fuelCam.z)) {
    p.add(
      'iron',
      Kit.at(
        Kit.loft(
          [
            { y: base, w: 0.26, d: 0.26, r: 0.05 },
            { y: base + 0.05, w: 0.26, d: 0.26, r: 0.05 },
            { y: base + 0.07, w: 0.2, d: 0.2, r: 0.07 },
            { y: base + 0.24, w: 0.2, d: 0.2, r: 0.07 },
            { y: base + 0.3, w: 0.27, d: 0.25, r: 0.05 },
            { y: base + 0.56, w: 0.27, d: 0.25, r: 0.05 },
            { y: base + 0.58, w: 0.25, d: 0.23, r: 0.05 },
          ],
          { seg: 4 },
        ),
        x,
        0,
        z,
      ),
    );
    p.add(
      'dark',
      Kit.at(Kit.ext(Kit.rect(0.1, 0.12, 0.03), 0.004, { bevel: 0 }), x - 0.101, base + 0.155, z, 0, -Math.PI / 2),
    ); // window to the rack
    p.add('steel', Kit.at(Kit.cyl(0.055, 0.1, 'y', 24), x, base + 0.62, z), Kit.at(Kit.cyl(0.02, 0.2, 'z', 10), x - 0.1, base + 0.15, z)); // prettier-ignore
    p.add('bolt', nuts(0.022, [-1, 1].flatMap((a) => [-1, 1].map((b) => [x + a * 0.09, base + 0.578, z + b * 0.08] as const)), [0, 1, 0], 0.04)); // prettier-ignore
    p.add('bolt', nuts(0.016, [-1, 1].flatMap((a) => [-1, 1].map((b) => [x + a * 0.108, base + 0.05, z + b * 0.108] as const)))); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.038, 0.06), x, base + 0.69, z));
    // Puncture valve on the side: it stops the injection at once
    p.add('brass', Kit.at(Kit.cyl(0.03, 0.08, 'x', 14), x - 0.17, base + 0.45, z));
    // Fuel in and back, lagged because heavy fuel oil has to stay hot
    for (const [dy, r] of [
      [0.36, 0.034],
      [0.5, 0.026],
    ] as const) {
      p.add('polish', Kit.at(Kit.cyl(r, 0.12, 'x', 12), x + 0.17, base + dy, z));
    }
    // Lever from the regulating shaft
    p.add('forged', Kit.aim(bar(0.02, 0.2, 0.025, 0, 0.1, 0), [x - 0.2, base + 0.06, z + 0.07], [0.45, 0.9, 0]));
    p.anchors.push([x - 0.13, base + 0.4, z]);
  }
  p.add(
    'polish',
    Kit.at(Kit.cyl(0.05, 4.2, 'z', 18), x + 0.25, base + 0.36, 0),
    Kit.at(Kit.cyl(0.04, 4.2, 'z', 18), x + 0.25, base + 0.5, 0),
  );
  for (const z of [2, 0.7, -0.7, -2]) p.add('case', Kit.at(Kit.ring(0.048, 0.056, 0.03, 'z', 18), x + 0.25, base + 0.36, z), Kit.at(Kit.ring(0.038, 0.046, 0.03, 'z', 18), x + 0.25, base + 0.5, z)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.02, 4.32, 'z', 12), x - 0.2, base + 0.06, 0.06)); // regulating shaft
  for (const z of [2.02, 0, -2.02]) p.add('forged', Kit.at(Kit.box(0.06, 0.1, 0.04, 0.008), x - 0.2, base + 0.03, z));
  governor(p);
  moving.rollers = { ...moving.rollers, fuelCam: roller(p) };
}

/** Electric governor on the front end of the regulating shaft. The valve on top sends air to all puncture valves. */
function governor(p: Part): void {
  const [x, y, z] = [-1.2, 3.88, 2.31];
  p.add('case', Kit.at(Kit.box(0.24, 0.32, 0.2, 0.02), x, y, z), Kit.at(Kit.box(0.27, 0.03, 0.23, 0.008), x, y + 0.08, z)); // prettier-ignore
  p.add('enamel', Kit.at(Kit.box(0.2, 0.2, 0.03, 0.006), x + 0.05, y - 0.2, 2.215)); // bracket on the camshaft's case
  p.add('forged', Kit.at(Kit.cyl(0.036, 0.05, 'z', 14), x + 0.02, y - 0.08, 2.18)); // coupling
  p.add('bolt', nuts(0.014, [-1, 1].flatMap((a) => [-1, 1].map((b) => [x + a * 0.095, y + b * 0.135, z + 0.1] as const)), [0, 0, 1])); // prettier-ignore
  p.add('brass', Kit.at(Kit.box(0.09, 0.1, 0.09, 0.01), x, y + 0.21, z - 0.015));
  const rear = dims.bores[5] + dims.fuelCam.z;
  p.add('copper', Kit.at(Kit.cyl(0.009, 2.27 - rear, 'z', 6, 0), x, y + 0.31, (2.27 + rear) / 2), Kit.at(Kit.cyl(0.009, 0.06, 'y', 6, 0), x, y + 0.285, 2.265)); // prettier-ignore
}
