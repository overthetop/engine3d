import { Path } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { bolts, onBothSides, plate } from '../shapes';

const OUTLINE = () => Kit.rect(1.26, 1.1, 0.26, 0, -0.12);
const LEVER_Y = 1.82;
const HORN = [-0.92, 1.67] as const;

/** Front gear case with the governor on top, the linkage to the injection pumps, and the gauge board. */
export function gearcase(p: Part): void {
  const rim = OUTLINE();
  rim.holes.push(new Path(Kit.rect(1.18, 1.02, 0.23, 0, -0.12).getPoints(8).toReversed()));
  p.add('alu', Kit.at(Kit.ext(rim, 0.33, { bevel: 0.008, curve: 8 }), 0, 0, 4.325));
  p.add('alu', Kit.at(Kit.ext(OUTLINE(), 0.035, { bevel: 0.01, curve: 8 }), 0, 0, 4.505));
  const edge = Kit.rect(1.2, 1.04, 0.24, 0, -0.12)
    .getPoints(5)
    .map(({ x, y }): Vec2 => [x, y]);
  p.add(
    'bolt',
    ...bolts(
      Kit.along(edge, 0.15).map(([x, y]): Vec3 => [x, y, 4.522]),
      [0, 0, 1],
      0.015,
    ),
  );
  // Seats of the three pumps, and the cap over the end of the crankshaft
  for (const [x, y] of [[0.42, 0.16], [-0.42, 0.16], [0, -0.45]]) p.add('satin', Kit.at(Kit.ring(0.06, 0.13, 0.02, 'z', 32), x, y, 4.53)); // prettier-ignore
  p.add(
    'alu',
    Kit.at(
      Kit.lathe(
        [
          [0, 0],
          [0.13, 0],
          [0.13, 0.02],
          [0.1, 0.05],
          [0, 0.06],
        ],
        32,
        'z',
      ),
      0,
      0.02,
      4.52,
    ),
  );
  for (const x of [-0.24, 0.24]) p.add('alu', Kit.at(Kit.box(0.02, 0.5, 0.025, 0.004), x, -0.2, 4.53));
  governor(p);
  gauges(p);
  alarmPlate(p);
  p.anchors.push([0, 0.42, 4.33], [0, 0.95, 4.34]);
}

/** Governor: flyweights in the bell sense the speed, and an oil piston moves the racks of all pumps. */
function governor(p: Part): void {
  const z = 4.34;
  p.add(
    'alu',
    Kit.at(Kit.box(0.34, 0.05, 0.28, 0.01), 0, 0.455, z),
    Kit.at(Kit.box(0.27, 0.2, 0.23, 0.024), 0, 0.57, z),
  );
  p.add('pan', Kit.at(Kit.lathe([[0, 0], [0.115, 0], [0.115, 0.03], [0.1, 0.045], [0.1, 0.2], [0.085, 0.25], [0.04, 0.275], [0, 0.28]], 36), 0, 0.67, z)); // prettier-ignore
  p.add(
    'satin',
    Kit.at(Kit.cyl(0.03, 0.05, 'y', 20), 0, 0.965, z),
    Kit.at(Kit.cyl(0.04, 0.03, 'z', 20), 0.05, 0.57, z + 0.125),
  );
  p.add('brass', Kit.at(Kit.cyl(0.024, 0.012, 'z', 16), -0.07, 0.57, z + 0.12));
  p.add('bolt', ...bolts([-0.145, 0.145].flatMap((x) => [-0.11, 0.11].map((o): Vec3 => [x, 0.48, z + o])), [0, 1, 0], 0.014)); // prettier-ignore
  p.add(
    'bolt',
    ...bolts(
      Kit.circle(6, 0.106).map(([a, b]): Vec3 => [a, 0.7, z + b]),
      [0, 1, 0],
      0.009,
    ),
  );
  // Output shaft, vertical rod and the cross shaft between the racks of both sides
  p.add('steel', Kit.at(Kit.cyl(0.014, 0.18, 'x', 12), 0.21, 0.6, z), Kit.at(Kit.cyl(0.011, LEVER_Y - 0.62, 'y', 10), 0.45, (LEVER_Y + 0.62) / 2, 4.26)); // prettier-ignore
  p.add(
    'forged',
    Kit.aim(Kit.box(0.02, 0.2, 0.035, 0.004).translate(0, 0.08, 0), [0.3, 0.6, z - 0.02], [1, 0.12, -0.5]),
  );
  p.add('forged', Kit.at(Kit.box(0.02, 0.035, 0.09, 0.004), 0.45, LEVER_Y, 4.235));
  p.add('steel', Kit.at(Kit.cyl(0.016, 1.72, 'x', 14), 0, LEVER_Y, 4.21));
  onBothSides((s) => {
    p.add('aluDark', Kit.at(Kit.box(0.05, 0.08, 0.09, 0.008), s * 0.3, LEVER_Y, 4.19));
    p.add('forged', Kit.aim(Kit.box(0.016, 0.47, 0.03, 0.004).translate(0, 0.22, 0), [s * 0.85, LEVER_Y, 4.21], [0, 0.45, -0.15])); // prettier-ignore
    p.add('satin', Kit.at(Kit.cyl(0.028, 0.03, 'x', 14), s * 0.85, LEVER_Y, 4.21), Kit.at(Kit.cyl(0.02, 0.04, 'x', 12), s * 0.852, 2.262, 4.06)); // prettier-ignore
  });
}

/** Plate beside the gauges that carries the alarm panel, the plug to the boat and the horn. */
function alarmPlate(p: Part): void {
  const z = 4.215;
  p.add('gloss', Kit.at(Kit.ext(Kit.rect(0.68, 0.56, 0.04, -0.68, 1.5), 0.02, { bevel: 0.004 }), 0, 0, z));
  p.add('aluDark', ...[1.34, 1.66].map((y) => Kit.at(Kit.box(0.16, 0.035, 0.02, 0.004), -0.33, y, z - 0.018)));
  // Horn with its magnet case behind the bell
  p.add('red', Kit.at(Kit.lathe([[0, 0], [0.055, 0], [0.055, 0.05], [0.022, 0.06], [0.02, 0.085], [0.032, 0.115], [0.07, 0.15], [0.074, 0.148], [0.034, 0.108], [0, 0.1]], 24, 'z'), HORN[0], HORN[1], z + 0.01)); // prettier-ignore
}

/** Board with the gauges for oil, water, air and exhaust. */
function gauges(p: Part): void {
  const z = 4.24;
  p.add('gloss', Kit.at(Kit.ext(Kit.rect(0.74, 0.5, 0.05, 0, 0), 0.03, { bevel: 0.006 }), 0, 1.42, z));
  for (const x of [-0.25, 0.25]) p.add('aluDark', Kit.at(Kit.box(0.03, 0.05, 0.09, 0.006), x, 1.42, z - 0.05));
  const places = [-0.24, 0, 0.24].flatMap((x) => [1.52, 1.31].map((y): Vec2 => [x, y]));
  places.forEach(([x, y], i) => {
    p.add('brass', Kit.at(Kit.lathe([[0.068, 0], [0.09, 0], [0.09, 0.03], [0.078, 0.036], [0.068, 0.03], [0.068, 0]], 32, 'z'), x, y, z + 0.013)); // prettier-ignore
    p.add('porcelain', Kit.at(Kit.cyl(0.07, 0.006, 'z', 28, 0), x, y, z + 0.024));
    const needle = 0.7 - i * 0.35;
    p.add('dark', Kit.at(Kit.box(0.006, 0.055, 0.003, 0).translate(0, 0.018, 0), x, y, z + 0.029, 0, 0, needle));
    p.add('dark', Kit.at(Kit.cyl(0.008, 0.008, 'z', 10, 0), x, y, z + 0.029));
    for (let k = 0; k < 7; k++) {
      const a = (k - 3) * 0.7 + Math.PI / 2;
      p.add('dark', Kit.at(Kit.box(0.012, 0.004, 0.002, 0), x + Math.cos(a) * 0.058, y + Math.sin(a) * 0.058, z + 0.028, 0, 0, a)); // prettier-ignore
    }
    p.add('copper', Kit.tube([[x, y, z - 0.015], [x, y - 0.03, z - 0.05], [x * 0.9, 1.2, z - 0.05], [x * 0.7, 1.08, z - 0.02], [x * 0.55, 0.96, z - 0.05]], 0.007, 14, 6)); // prettier-ignore
  });
  plate(p, ['OIL     WATER     AIR'], [0.5, 0.035], [0, 1.623, z + 0.0165], 0);
}
