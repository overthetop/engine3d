/* Cover of the gearbox, and the small pieces in and on it. */
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { caseCircles } from '../layout';
import { gearBolts } from './shell';

const { splitZ, caseZ, idler, axle } = dims;

/** Outer half of the gearbox. */
export function gearcase(p: Part): void {
  const inside = Kit.hull(caseCircles, -0.07);
  p.add('diecast', Kit.wall(Kit.hull(caseCircles), inside, caseZ, splitZ));
  p.add('diecast', Kit.wall(Kit.hull(caseCircles, 0.1), inside, splitZ - 0.09, splitZ, 0.012));
  const face = Kit.poly(Kit.hull(caseCircles));
  Kit.hole(face, ...axle, 0.38);
  Kit.hole(face, ...idler, 0.27);
  p.add('diecast', Kit.at(Kit.ext(face, 0.08, { bevel: 0.03, round: 3, curve: 24 }), 0, 0, caseZ));
  bosses(p);
  ribs(p);
  for (const [x, y] of gearBolts) p.add('diecast', Kit.at(Kit.cyl(0.075, 0.2, 'z', 16), x, y, splitZ - 0.1));
  for (const [x, y] of PLUGS) p.add('diecast', Kit.at(Kit.cyl(0.13, 0.08, 'z', 28), x, y, caseZ - 0.05));
  p.label(['0MH', 'UMF'], 0.34, 0.2, [0.95, 0.12, caseZ - 0.043, 0, Math.PI, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([0.9, 0.4, caseZ], [2.8, -0.7, -2.2]);
}

const PLUGS: readonly Vec2[] = [[2.55, -1.0], [1.5, -1.78]]; // prettier-ignore

/** Seats of the three shafts. That of the axle is open. */
function bosses(p: Part): void {
  const cap = ([x, y, r]: Vec3, bore: number) =>
    p.add(
      'diecast',
      Kit.at(Kit.lathe([[r, 0], [r, 0.11], [r - 0.03, 0.14], [r * 0.6, 0.15], [r * 0.55, 0.12], [0, 0.12]], 48, 'z'), x, y, caseZ, Math.PI), // prettier-ignore
      Kit.at(Kit.ring(bore, r, 0.17, 'z', 48), x, y, caseZ + 0.06),
    );
  cap([...idler, 0.34], 0.27);
  cap([0, 0, 0.31], 0.25);
  p.add('diecast', Kit.at(Kit.ring(0.251, 0.31, 0.62, 'z', 48), 0, 0, -2.17));
  const [x, y] = axle;
  p.add('diecast', Kit.at(Kit.ring(0.38, 0.47, 0.19, 'z', 56), x, y, caseZ + 0.06));
  p.add('diecast', Kit.at(Kit.ring(0.34, 0.46, 0.15, 'z', 56), x, y, caseZ - 0.1));
}

/** Ribs that spread from the shafts to the rim. */
function ribs(p: Part): void {
  const spread = [
    { center: axle, from: 0.45, to: 1.17, angles: [-2.0, -1.4, -0.9, -0.1, 0.35, 0.85, 1.35, 1.9] },
    { center: idler, from: 0.33, to: 0.7, angles: [-2.4, -1.9, 2.7, 3.2] },
  ];
  for (const {
    center: [x, y],
    from,
    to,
    angles,
  } of spread)
    // prettier-ignore
    for (const a of angles) {
      const rib = Kit.loft([
        { y: from, w: 0.045, d: 0.16, r: 0.014, z: -0.08 },
        { y: to, w: 0.035, d: 0.07, r: 0.014, z: -0.05 },
      ]);
      p.add('diecast', rib.rotateZ(a - Math.PI / 2).translate(x, y, caseZ));
    }
}

/** Bolts around the joint of the gearbox. */
export function casebolts(p: Part): void {
  for (const [x, y] of gearBolts) p.add('steel', Kit.at(Kit.cyl(0.026, 0.36, 'z', 10, 0), x, y, splitZ - 0.02));
  p.add('zinc', Kit.boltsOn(gearBolts, splitZ - 0.2, -1, 0.036));
  p.anchors.push([...gearBolts[0], splitZ - 0.2], [...gearBolts[12], splitZ - 0.2]);
}

/** Bead of sealing compound in the joint. */
export function gearseal(p: Part): void {
  p.add(
    'black',
    Kit.wall(Kit.hull(caseCircles, 0.02), Kit.hull(caseCircles, -0.03), splitZ - 0.007, splitZ + 0.007, 0),
  );
  p.anchors.push([1.4, 0.44, splitZ], [0.4, -1.65, splitZ]);
}

/** Filler and drain plugs. */
export function oilplugs(p: Part): void {
  for (const [x, y] of PLUGS) {
    p.add('zinc', Kit.at(Kit.cyl(0.095, 0.03, 'z', 28), x, y, caseZ - 0.105));
    p.add('zinc', Kit.at(Kit.hex(0.062, 0.06, 'z'), x, y, caseZ - 0.14));
    p.add('zinc', Kit.at(Kit.cyl(0.07, 0.12, 'z', 20), x, y, caseZ - 0.03));
    p.add('copper', Kit.at(Kit.ring(0.07, 0.1, 0.01, 'z', 28, 0), x, y, caseZ - 0.09));
    p.anchors.push([x, y, caseZ - 0.17]);
  }
}

/** Plastic trough under the roof. It catches oil that the gears throw up and lets it drip where it is needed. */
export function oilcollector(p: Part): void {
  const [z0, z1] = [-2.42, -1.42];
  const middle = (z0 + z1) / 2;
  // Floor that falls toward the input shaft, and rises over the large gear
  const floor: Vec2[] = [[1.28, 0.335], [0.72, 0.31], [0.34, 0.3], [0.34, 0.27], [0.74, 0.28], [1.28, 0.305]]; // prettier-ignore
  p.add('nylon', Kit.at(Kit.ext(Kit.poly(floor.toReversed()), z1 - z0, { bevel: 0 }), 0, 0, middle));
  for (const z of [z0, z1])
    p.add('nylon', Kit.at(Kit.ext(Kit.poly([[0.34, 0.27], [1.28, 0.305], [1.28, 0.37], [0.34, 0.5]]), 0.025, { bevel: 0 }), 0, 0, z)); // prettier-ignore
  p.add('nylon', Kit.at(Kit.box(0.025, 0.23, z1 - z0, 0.004), 0.34, 0.385, middle));
  for (let i = 0; i < 4; i++) p.add('nylon', Kit.at(Kit.box(0.02, 0.09, 0.94, 0.003), 0.55 + i * 0.22, 0.35, middle));
  // Spouts over the bearings
  for (const z of [z0 + 0.12, z1 - 0.12]) p.add('nylon', Kit.at(Kit.ring(0.02, 0.036, 0.09, 'y', 14), 0.42, 0.25, z));
  p.anchors.push([0.9, 0.36, z1], [0.9, 0.36, z0]);
}

/** Vent on top of the gearbox. */
export function vent(p: Part): void {
  const [x, z] = [0.62, -1.6];
  p.add('zinc', Kit.at(Kit.ring(0.02, 0.045, 0.14, 'y', 18), x, 0.66, z));
  p.add('plastic', Kit.at(Kit.lathe([[0, 0.02], [0.07, 0.02], [0.075, 0.03], [0.075, 0.13], [0.06, 0.15], [0, 0.155]], 24), x, 0.69, z)); // prettier-ignore
  for (const [dx, dz] of Kit.circle(8, 0.074)) p.add('plastic', Kit.at(Kit.cyl(0.01, 0.1, 'y', 6, 0), x + dx, 0.77, z + dz)); // prettier-ignore
  p.anchors.push([x, 0.84, z]);
}
