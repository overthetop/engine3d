import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { type JetMoving, movingGroup } from '../moving';
import { around, blade, block, bolts, mm, point, ring, type Section, turned, zAt } from '../shapes';

/** Radius, front, rear, front angle, rear angle, thickness: broad and curved at the root, thin and flat at the tip. */
const SECTIONS = (
  [
    [205, 6, 214, 38, -14, 0.105],
    [260, 3, 218, 42, -4, 0.092],
    [330, 0, 222, 46, 10, 0.08],
    [410, 0, 222, 50, 24, 0.066],
    [500, 4, 214, 54, 38, 0.052],
    [590, 16, 202, 58, 49, 0.042],
    [670, 32, 192, 62, 57, 0.034],
    [730, 46, 188, 64, 61, 0.03],
    [dims.fan.tip, 58, 186, 65, 63, 0.028],
  ] as const
).map(([r, from, to, inlet, outlet, thickness]): Section => ({ r, from, to, inlet, outlet, thickness }));

/** The leading edge again, a little larger: a thin metal cap against rain and grit. */
const EDGE = SECTIONS.map((section): Section => {
  const length = section.to - section.from;
  const bend = section.inlet - section.outlet;
  return {
    ...section,
    from: section.from - 1.5,
    to: section.from + length * 0.1,
    outlet: section.inlet - bend * 0.12,
    thickness: section.thickness * 5.6,
  };
});

/** Fan blades and disk. */
export function fan(p: Part, moving: JetMoving): void {
  const group = (moving.fan = movingGroup(p));
  const { count } = dims.fan;
  p.mesh('titanium', around(blade(SECTIONS, 12), count), group);
  p.mesh('steel', around(blade(EDGE, 4), count), group);
  // Platforms between the blades make a smooth wall for the air
  p.mesh(
    'satin',
    [
      turned(
        [
          [-14, 172],
          [0, 178],
          [60, 192],
          [130, 212],
          [200, 238],
          [246, 254],
          [246, 246],
          [130, 203],
          [0, 168],
          [-14, 166],
          [-14, 172],
        ],
        88,
      ),
    ],
    group,
  );
  p.mesh(
    'satin',
    [
      turned(
        [
          [16, 88],
          [16, 166],
          [30, 172],
          [90, 192],
          [180, 220],
          [214, 224],
          [214, 176],
          [150, 158],
          [138, 110],
          [138, 84],
          [84, 78],
          [80, 88],
          [16, 88],
        ],
        72,
      ),
      ring(214, 244, 150, 180, 72),
    ],
    group,
  );
  p.mesh('rubber', around(Kit.at(block(4, 5, 228), 0, mm(212), zAt(128), -0.33), count, 0.5 / count), group);
  p.mesh('bolt', bolts(36, [18, 132], 6, 12, 'front'), group);
  p.mesh('zinc', around(Kit.at(Kit.box(mm(18), mm(22), mm(6), 0.003), 0, mm(157), zAt(13)), count), group);
  p.anchors.push(point([120, 62, 600]));
}
