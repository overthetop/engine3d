import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, LEVEL } from '../dims';
import { bar, flange, nuts, pipe } from '../shapes';

const { frame: BOTTOM, cylinders: TOP } = LEVEL;
const [EXHAUST_X, CAM_X] = [0.49, -0.46];
const LENGTH = 4.25;
const MIDDLE = -0.035;
const H = TOP - BOTTOM;

/** Outline of the camshaft's box, on the side of the cylinder frame. */
const CAM_BOX: Vec2[] = [
  [-0.395, TOP - 0.002],
  [-0.872, TOP - 0.002],
  [-0.872, 3.37],
  [-0.85, 3.346],
  [-0.395, 3.346],
];
const TIE_X = 0.4;

/** Cylinder frame: holds the liners, with the scavenge air around their ports, and the camshaft in a box at the side. */
export function jacket(p: Part): void {
  const plate = (r: number, x0: number) => {
    const s = Kit.rect(EXHAUST_X - x0, LENGTH, 0.02, (EXHAUST_X + x0) / 2, -MIDDLE);
    for (const z of dims.bores) Kit.hole(s, 0, -z, r);
    return s;
  };
  p.add('enamel', Kit.plan(plate(0.241, CAM_X), TOP - 0.13, TOP, { bevel: 0.006, curve: 12 }));
  p.add('enamel', Kit.plan(plate(0.173, CAM_X), BOTTOM + 0.002, BOTTOM + 0.034, { bevel: 0.004, curve: 8 }));
  // Exhaust side, open to the scavenge air receiver; the other side with round covers
  const open = Kit.rect(LENGTH, H, 0.01, -MIDDLE, 0);
  for (const z of dims.bores) open.holes.push(Kit.rectPath(0.44, 0.46, 0.08, -z, 3.09 - (TOP + BOTTOM) / 2));
  p.add('enamel', Kit.at(Kit.ext(open, 0.035, { bevel: 0.004, curve: 4 }), EXHAUST_X - 0.018, (TOP + BOTTOM) / 2, 0, 0, Math.PI / 2)); // prettier-ignore
  const low = Kit.rect(LENGTH, 3.36 - BOTTOM, 0.01, MIDDLE, 0);
  for (const z of dims.bores) Kit.hole(low, z, 0, 0.15);
  p.add('enamel', Kit.at(Kit.ext(low, 0.035, { bevel: 0.004, curve: 6 }), CAM_X + 0.018, (3.36 + BOTTOM) / 2, 0, 0, -Math.PI / 2)); // prettier-ignore
  for (const end of [1, -1]) p.add('enamel', Kit.at(Kit.box(EXHAUST_X - CAM_X, H - 0.02, 0.035, 0.004), (EXHAUST_X + CAM_X) / 2, (TOP + BOTTOM) / 2, MIDDLE + end * (LENGTH / 2 - 0.018))); // prettier-ignore
  const inside = p.addHidden();
  for (const z of dims.mains.slice(1, -1)) {
    const web = Kit.rect(EXHAUST_X - CAM_X - 0.06, H - 0.18, 0.02, (EXHAUST_X + CAM_X) / 2, 0);
    web.holes.push(Kit.rectPath(0.5, 0.5, 0.1, 0, -0.1));
    p.mesh('enamel', [Kit.at(Kit.ext(web, 0.03, { bevel: 0, curve: 3 }), 0, (TOP + BOTTOM) / 2 - 0.04, z)], inside);
  }
  // Foot flanges with the bolts into the frame box
  for (const [x, s] of [
    [EXHAUST_X, 1],
    [CAM_X, -1],
  ] as const) {
    p.add('enamel', Kit.at(Kit.box(0.09, 0.035, LENGTH, 0.005), x + s * 0.04, BOTTOM + 0.02, MIDDLE));
    p.add('bolt', nuts(0.016, Array.from({ length: 13 }, (_, i) => [x + s * 0.055, BOTTOM + 0.037, 1.98 - i * 0.336] as const))); // prettier-ignore
  }
  cambox(p);
  dims.bores.forEach((z) => p.anchors.push([0.2, TOP, z]));
}

function cambox(p: Part): void {
  // Open at the top, under the housings of the roller guides, and with a window to the camshaft for each cylinder
  p.add('enamel', Kit.at(Kit.ext(Kit.poly([[-0.395, 3.346], [-0.85, 3.346], [-0.872, 3.37], [-0.842, 3.375], [-0.395, 3.375]].map(([x, y]): Vec2 => [x, y]).toReversed()), LENGTH, { bevel: 0.003 }), 0, 0, MIDDLE)); // prettier-ignore
  const side = Kit.rect(LENGTH, TOP - 3.37, 0.01, MIDDLE, 0);
  for (const z of dims.bores) side.holes.push(Kit.rectPath(0.44, 0.3, 0.07, z, -0.02));
  p.add(
    'enamel',
    Kit.at(Kit.ext(side, 0.03, { bevel: 0.004, curve: 4 }), -0.857, (TOP + 3.37) / 2, 0, 0, -Math.PI / 2),
  );
  const top = Kit.rect(0.46, LENGTH, 0.01, -0.64, -MIDDLE);
  for (const z of dims.bores) for (const dz of [dims.exhaustCam.z, dims.fuelCam.z]) Kit.hole(top, dims.camX, -z - dz, 0.088); // prettier-ignore
  p.add('enamel', Kit.plan(top, TOP - 0.03, TOP, { bevel: 0.004, curve: 8 }));
  for (const end of [1, -1]) {
    const wall = Kit.poly(CAM_BOX.toReversed());
    Kit.hole(wall, dims.camX, dims.camY, 0.1);
    p.add(
      'enamel',
      Kit.at(Kit.ext(wall, 0.03, { bevel: 0.004, curve: 10 }), 0, 0, MIDDLE + end * (LENGTH / 2 - 0.016)),
    );
  }
}

/** Covers on the camshaft side: oval ones over the cams, round ones over the scavenge air space. */
export function camcovers(p: Part): void {
  for (const z of dims.bores) {
    const lid = Kit.ext(Kit.rect(0.52, 0.37, 0.09), 0.028, { bevel: 0.007, curve: 4 });
    p.add('enamel', Kit.at(lid, -0.888, 3.58, z, 0, -Math.PI / 2));
    p.add('enamel', Kit.at(Kit.ext(Kit.rect(0.36, 0.2, 0.06), 0.016, { bevel: 0.005, curve: 4 }), -0.908, 3.58, z, 0, -Math.PI / 2)); // prettier-ignore
    p.add('bolt', nuts(0.014, [-1, 1].flatMap((a) => [-1, 0, 1].map((b) => [-0.902, 3.58 + a * 0.155, z + b * 0.2] as const)), [-1, 0, 0])); // prettier-ignore
    p.add('satin', Kit.tube([[-0.91, 3.58, z - 0.06], [-0.945, 3.58, z - 0.05], [-0.945, 3.58, z + 0.05], [-0.91, 3.58, z + 0.06]], 0.008, 8, 6)); // prettier-ignore
    // Sight glass and inspection cover of the scavenge air space
    p.add('enamel', Kit.at(Kit.cyl(0.19, 0.028, 'x', 28, 0.005), -0.475, 3.066, z), Kit.at(Kit.cyl(0.13, 0.02, 'x', 22, 0), -0.496, 3.066, z)); // prettier-ignore
    p.add(
      'bolt',
      nuts(
        0.014,
        Kit.circle(8, 0.162).map(([a, b]) => [-0.488, 3.066 + a, z + b] as const),
        [-1, 0, 0],
      ),
    );
    p.add('satin', Kit.at(Kit.ring(0.02, 0.036, 0.02, 'x', 16, 0), -0.512, 3.066, z));
    p.add('dark', Kit.at(Kit.cyl(0.022, 0.006, 'x', 12, 0), -0.512, 3.066, z));
    p.anchors.push([-0.91, 3.58, z]);
  }
}

/** Stay bolts: they press cylinder frame, frame box and bedplate together. */
export function tierods(p: Part): void {
  const low = -0.55;
  for (const z of dims.mains)
    for (const x of [-TIE_X, TIE_X]) {
      p.add('satin', Kit.at(Kit.cyl(0.028, TOP - low + 0.12, 'y', 10, 0), x, (TOP + low + 0.12) / 2, z));
      p.add('forged', Kit.at(Kit.cyl(0.062, 0.05, 'y', 8, 0), x, low + 0.05, z)); // thread in the bedplate
      p.add('bolt', Kit.at(Kit.cyl(0.07, 0.022, 'y', 16, 0), x, TOP + 0.012, z), nuts(0.06, [[x, TOP + 0.022, z]], [0, 1, 0], 0.06)); // prettier-ignore
      p.add('yellow', Kit.at(Kit.lathe([[0.046, 0], [0.05, 0.01], [0.042, 0.13], [0.03, 0.15], [0, 0.152]], 12), x, TOP + 0.085, z)); // prettier-ignore
      p.anchors.push([x, TOP + 0.1, z]);
    }
}

/** Alpha lubricators on the cylinder frame, one for each cylinder, with the pipes to the quills in the liner. */
export function lubricators(p: Part): void {
  for (const z of dims.bores) {
    const [x, y, dz] = [-0.42, TOP + 0.13, z];
    p.add('enamel', Kit.at(Kit.box(0.1, 0.16, 0.17, 0.01), x, y, dz), Kit.at(Kit.box(0.13, 0.05, 0.2, 0.006), x, TOP + 0.026, dz)); // prettier-ignore
    p.add('black', Kit.at(Kit.cyl(0.028, 0.07, 'y', 14, 0), x, y + 0.11, dz - 0.045)); // solenoid valve
    p.add('satin', Kit.at(Kit.cyl(0.03, 0.09, 'y', 16, 0), x, y + 0.125, dz + 0.045)); // accumulator
    const quills = Kit.circle(8, 0.3, 0.2);
    quills.forEach(([a, b], i) => {
      p.add('brass', Kit.at(Kit.aim(Kit.at(Kit.cyl(0.01, 0.05, 'y', 6, 0), 0, -0.01, 0), [a * 0.96, 4.05, b * 0.96], [a, 0, b]), 0, 0, z)); // prettier-ignore
      const angle = 0.2 + (i / 8) * Math.PI * 2;
      const steps = Math.ceil(Math.abs(Math.PI - angle) / 0.5);
      const around = Array.from({ length: steps + 1 }, (_, k) => {
        const t = angle + ((Math.PI - angle) * k) / Math.max(steps, 1);
        return [Math.cos(t) * 0.315, 4.05 - (k / Math.max(steps, 1)) * (0.03 + i * 0.008), z + Math.sin(t) * 0.315] as const; // prettier-ignore
      });
      if (steps) p.add('copper', Kit.tube(around, 0.0045, steps * 2, 3));
    });
    p.anchors.push([x, y, dz]);
  }
}

/** Pump station that feeds the lubricators with cylinder oil, on the front of the frame box. */
export function lubestation(p: Part): void {
  const [x, y, z] = [0.36, 1.86, 2.32];
  p.add('enamel', Kit.at(Kit.box(0.5, 0.05, 0.28, 0.008), x, y - 0.16, z), Kit.at(Kit.box(0.44, 0.26, 0.2, 0.015), x, y, z)); // prettier-ignore
  for (const dx of [-0.12, 0.12]) {
    p.add('anod', Kit.at(Kit.cyl(0.065, 0.2, 'y', 20), x + dx, y + 0.28, z));
    p.add('black', Kit.at(Kit.cyl(0.062, 0.03, 'y', 20), x + dx, y + 0.395, z), Kit.at(bar(0.05, 0.05, 0.03), x + dx, y + 0.27, z + 0.07)); // prettier-ignore
    p.add('satin', Kit.at(Kit.ring(0.03, 0.075, 0.025, 'y', 20), x + dx, y + 0.17, z));
    p.add('case', Kit.at(Kit.cyl(0.035, 0.1, 'y', 16, 0), x + dx, y - 0.05, z + 0.13)); // filter
  }
  p.add('satin', Kit.at(Kit.cyl(0.028, 0.014, 'z', 18, 0), x, y + 0.06, z + 0.108));
  p.add('filter', Kit.at(Kit.cyl(0.024, 0.006, 'z', 18, 0), x, y + 0.06, z + 0.117));
  const top = 4.3;
  p.add('copper', Kit.tube([[x - 0.2, y + 0.08, z + 0.02], [x - 0.3, y + 0.1, z + 0.03], [x - 0.34, 2.3, z - 0.02], [x - 0.34, 3.2, 2.17], [-0.05, top - 0.5, 2.17], [-0.28, 3.95, 2.13]], 0.013, 30, 7)); // prettier-ignore
  p.add('copper', pipe(0.013, [-0.28, 3.95, 2.13], [-0.34, 3.91, 2.06], 7));
  flange(p, [x + 0.24, y - 0.04, z], [1, 0, 0], 0.025, 4, 0.05);
  p.anchors.push([x, y, z]);
}
