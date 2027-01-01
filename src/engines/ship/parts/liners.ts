import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, LEVEL, MAINS } from '../dims';
import { bar, flange, nuts, pipe } from '../shapes';

const R = dims.boreR;
const OUTER = 0.2375;
const PORTS = 20;
const { portsY, portsH, jointY: TOP } = dims;
const SHOULDER = LEVEL.cylinders;

/** Cylinder liners: long tubes of cast iron with a ring of scavenge ports, resting on the cylinder frame. */
export function liners(p: Part): void {
  const lower: Vec2[] = [
    [R + 0.006, 2.989],
    [OUTER - 0.006, 2.989],
    [OUTER, 2.996],
    [OUTER, portsY],
    [R, portsY],
    [R, 3.01],
    [R + 0.006, 2.989],
  ];
  const upper: Vec2[] = [
    [R, portsY + portsH],
    [OUTER, portsY + portsH],
    [OUTER, SHOULDER + 0.001],
    [0.269, SHOULDER + 0.003],
    [0.269, 4.1],
    [0.262, 4.12],
    [0.246, 4.62],
    [0.256, 4.64],
    [0.256, TOP],
    [0.232, TOP],
    [0.232, TOP - 0.035], // seat of the piston cleaning ring
    [R, TOP - 0.035],
    [R, portsY + portsH],
  ];
  const between = bridges();
  for (const z of dims.bores) {
    p.add('liner', Kit.at(Kit.lathe(lower, 24), 0, 0, z), Kit.at(Kit.lathe(upper, 30), 0, 0, z));
    p.add(
      'liner',
      between.map((g) => Kit.at(g.clone(), 0, portsY + portsH / 2, z)),
    );
    for (const y of [3.79, 3.74]) p.add('rubber', Kit.at(Kit.torus(OUTER, 0.005, 'y', 14, 3), 0, y, z));
    p.anchors.push([0.25, 3.95, z]);
  }
}

/** The metal left between the ports. It leans, which makes the incoming air swirl. */
function bridges(): BufferGeometry[] {
  return Kit.circle(PORTS, 1).map((_, i) => {
    const lean = 0.35;
    const bridge = Kit.poly([
      [R, -0.011],
      [OUTER, -0.011 + 0.037 * lean],
      [OUTER, 0.011 + 0.037 * lean],
      [R, 0.011],
    ]);
    return Kit.ext(bridge, portsH + 0.004, { bevel: 0 })
      .rotateX(-Math.PI / 2)
      .rotateY((i / PORTS) * Math.PI * 2);
  });
}

/** Cooling jackets around the hot upper end of the liners, with pipes that lead the water on into the covers. */
export function cooljackets(p: Part): void {
  const profile = [[0.272, 4.075], [0.3, 4.075], [0.306, 4.085], [0.306, 4.13], [0.296, 4.14], [0.296, 4.66], [0.306, 4.67], [0.306, 4.7], [0.3, 4.71], [0.262, 4.71], [0.262, 4.69], [0.284, 4.66], [0.284, 4.14], [0.272, 4.075]] as const; // prettier-ignore
  for (const z of dims.bores) {
    p.add('enamel', Kit.at(Kit.lathe(profile, 28), 0, 0, z));
    for (const y of [4.1, 4.69]) p.add('rubber', Kit.at(Kit.torus(0.272, 0.006, 'y', 14, 3), 0, y, z));
    for (const a of [0, 1, 2, 3]) {
      const t = (a * Math.PI) / 2; // between the studs of the cover
      const [x, dz] = [Math.cos(t) * 0.312, Math.sin(t) * 0.312];
      p.add('satin', pipe(0.014, [x, 4.6, z + dz], [x, 4.86, z + dz], 10));
      p.add('zinc', Kit.at(Kit.hex(0.021, 0.026), x, 4.615, z + dz), Kit.at(Kit.hex(0.021, 0.026), x, 4.84, z + dz));
    }
    p.anchors.push([0.3, 4.4, z]);
  }
}

/** Piston cleaning rings in the top of the liners: a little narrower than the bore, they scrape the topland clean. */
export function pcrings(p: Part): void {
  const ring = Kit.lathe([[0.2, TOP - 0.034], [0.2315, TOP - 0.034], [0.2315, TOP - 0.001], [0.1988, TOP - 0.001], [0.1985, TOP - 0.028], [0.2, TOP - 0.034]], 40); // prettier-ignore
  for (const z of dims.bores) {
    p.add('steel', Kit.at(ring.clone(), 0, 0, z));
    p.anchors.push([0.21, TOP, z]);
  }
}

/** Cooling water to the cylinders: a main pipe, and a branch with a valve to every cooling jacket. */
export function waterin(p: Part): void {
  const { x, y, r } = MAINS.waterIn;
  const low = y - 0.23;
  p.add('enamel', pipe(r, [x, y, 2.3], [x, y, -2.08], 18), pipe(r * 0.7, [x, low, 1.95], [x, low, -2.02], 14));
  flange(p, [x, y, 2.3], [0, 0, 1], r);
  flange(p, [x, y, -2.08], [0, 0, 1], r);
  p.add('enamel', Kit.at(Kit.cyl(r * 1.5, 0.03, 'z', 18), x, y, -2.105));
  for (const z of dims.bores) {
    p.add('enamel', pipe(0.026, [x, y, z], [0.3, y, z], 12));
    flange(p, [0.325, y, z], [1, 0, 0], 0.026, 4, 0.05);
    p.add('bolt', Kit.at(Kit.ring(0.025, 0.052, 0.05, 'x', 16, 0), 0.42, y, z)); // butterfly valve
    p.add('satin', Kit.at(Kit.cyl(0.01, 0.1, 'y', 8, 0), 0.42, y + 0.09, z), Kit.at(bar(0.02, 0.014, 0.14), 0.42, y + 0.142, z + 0.05)); // prettier-ignore
    // Drain
    p.add('copper', Kit.tube([[0.38, y - 0.02, z + 0.02], [0.4, y - 0.1, z + 0.06], [0.47, low + 0.02, z + 0.08], [x, low, z + 0.08]], 0.01, 12, 6)); // prettier-ignore
    p.anchors.push([0.45, y, z]);
  }
}

/** Cooling water from the exhaust valves: bellows, a valve and a thermometer for every cylinder, then a common pipe. */
export function waterout(p: Part): void {
  const { x, y, r } = MAINS.waterOut;
  p.add('enamel', pipe(r, [x, y, 2.05], [x, y, -2.3], 18));
  flange(p, [x, y, -2.3], [0, 0, 1], r);
  p.add('enamel', Kit.at(Kit.cyl(r * 1.5, 0.03, 'z', 18), x, y, 2.06));
  for (const z of dims.bores) {
    p.add('enamel', Kit.tube([[0.1, 5.5, z + 0.09], [0.13, 5.62, z + 0.1], [0.19, 5.72, z + 0.06], [0.3, y, z], [0.38, y, z]], 0.024, 16, 10)); // prettier-ignore
    for (let i = 0; i < 4; i++) p.add('satin', Kit.at(Kit.torus(0.026, 0.008, 'x', 10, 3), 0.4 + i * 0.017, y, z));
    p.add('enamel', pipe(0.024, [0.45, y, z], [x, y, z], 10));
    flange(p, [0.37, y, z], [1, 0, 0], 0.024, 4, 0.048);
    p.add('bolt', Kit.at(Kit.ring(0.024, 0.05, 0.05, 'x', 16, 0), 0.53, y, z));
    p.add('satin', Kit.at(Kit.cyl(0.009, 0.1, 'y', 8, 0), 0.53, y + 0.08, z), Kit.at(bar(0.014, 0.014, 0.12), 0.53, y + 0.13, z + 0.04)); // prettier-ignore
    p.add('brass', Kit.at(Kit.cyl(0.01, 0.16, 'y', 8, 0), 0.6, y + 0.08, z)); // thermometer
    p.anchors.push([0.45, y, z]);
  }
  // Brackets on the exhaust receiver
  for (const z of [1.36, 0, -1.36]) p.add('enamel', Kit.at(Kit.box(0.12, 0.12, 0.05, 0.006), x + 0.06, y - 0.08, z, 0, 0, -0.55)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.012,
      [1.36, 0, -1.36].map((z) => [x + 0.1, y - 0.01, z] as const),
      [0.5, 0.85, 0],
    ),
  );
}
