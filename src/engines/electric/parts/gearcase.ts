import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { caseCircles } from '../layout';
import { boltsOn, hull, wall } from '../shapes';

const { splitZ, caseZ, idler, axle } = dims;

/** Outer half of the gear housing. */
export function gearcase(p: Part): void {
  const inside = hull(caseCircles, -0.07);
  p.add('case', wall(hull(caseCircles), inside, caseZ, splitZ));
  p.add('case', wall(hull(caseCircles, 0.1), inside, splitZ - 0.09, splitZ, 0.012));
  const face = Kit.poly(hull(caseCircles));
  Kit.hole(face, ...axle, 0.34);
  p.add('case', Kit.at(Kit.ext(face, 0.08, { bevel: 0.03, round: 3, curve: 24 }), 0, 0, caseZ));
  bosses(p);
  ribs(p);
  const holes = Kit.along(hull(caseCircles, 0.04), 0.42);
  for (const [x, y] of holes) p.add('case', Kit.at(Kit.cyl(0.075, 0.2, 'z', 20), x, y, splitZ - 0.1));
  p.add('zinc', boltsOn(holes, splitZ - 0.2, -1, 0.034));
  // Filler and drain plugs
  for (const [x, y] of [
    [2.42, -0.5],
    [1.62, -1.34],
  ] as const) {
    // prettier-ignore
    p.add('case', Kit.at(Kit.cyl(0.12, 0.08, 'z', 28), x, y, caseZ - 0.05));
    p.add('zinc', Kit.at(Kit.cyl(0.09, 0.03, 'z', 28), x, y, caseZ - 0.1));
    p.add('zinc', Kit.at(Kit.hex(0.06, 0.06, 'z'), x, y, caseZ - 0.13));
  }
  p.label('10.13 : 1', 0.46, 0.12, [0.72, -0.17, caseZ - 0.043, 0, Math.PI, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([0.76, 0.95, caseZ], [2.7, -0.3, -2.2]);
}

/** Seats of the three shafts. That of the axle is open, with a seal around the shaft. */
function bosses(p: Part): void {
  const cap = ([x, y, r]: Vec3) =>
    p.add(
      'case',
      Kit.at(Kit.lathe([[r, 0.05], [r, 0.16], [r - 0.03, 0.19], [r * 0.6, 0.2], [r * 0.55, 0.17], [0, 0.17]], 48, 'z'), x, y, caseZ, Math.PI), // prettier-ignore
      Kit.at(Kit.ring(r - 0.09, r - 0.03, 0.18, 'z', 48), x, y, caseZ + 0.09),
    );
  cap([...idler, 0.36]);
  cap([0, 0, 0.31]);
  p.add('case', Kit.at(Kit.ring(0.251, 0.31, 0.62, 'z', 48), 0, 0, -2.17));
  const [x, y] = axle;
  p.add('case', Kit.at(Kit.ring(0.34, 0.5, 0.24, 'z', 56), x, y, caseZ - 0.03));
  p.add('rubber', Kit.at(Kit.ring(0.24, 0.34, 0.06, 'z', 48), x, y, caseZ - 0.11));
  p.add('steel', Kit.at(Kit.torus(0.3, 0.012, 'z', 40, 6), x, y, caseZ - 0.145));
}

/** Ribs that spread from the shafts to the rim. */
function ribs(p: Part): void {
  const spread: readonly (readonly [
    center: readonly [number, number],
    from: number,
    to: number,
    angles: readonly number[],
  ])[] = [
    [axle, 0.48, 1.12, [-2.65, -2.2, -1.2, -0.7, 0.35, 0.85, 1.35]],
    [idler, 0.34, 0.76, [0.75, 1.2, 1.65, 2.1, 2.55, 3.0]],
  ];
  for (const [[x, y], from, to, angles] of spread)
    for (const a of angles) {
      const rib = Kit.loft([
        { y: from, w: 0.045, d: 0.16, r: 0.014, z: -0.08 },
        { y: to, w: 0.035, d: 0.07, r: 0.014, z: -0.05 },
      ]);
      p.add('case', rib.rotateZ(a - Math.PI / 2).translate(x, y, caseZ));
    }
}
