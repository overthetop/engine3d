import { Path, Vector2 } from 'three';
import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, LEVEL } from '../dims';
import { bar, nuts, pipe } from '../shapes';

const { jointY: BOTTOM } = dims;
export const COVER_TOP = 5.064;
const STUDS = Kit.circle(8, 0.316, Math.PI / 8);
/** Places of the valves in every cover, as x and z from its center: fuel at the ends, starting air and indicator at the exhaust side. */
export const SEATS = {
  fuel: [
    [0, 0.24],
    [0, -0.24],
  ],
  start: [0.175, 0.175],
  indicator: [0.175, -0.175],
} as const;

/** Cylinder covers: thick discs of forged steel. The combustion chamber is turned into their lower side. */
export function covers(p: Part): void {
  const flat = Kit.circle(32, 0.364).map(([x, y]): Vec2 => [x, Math.max(-0.332, Math.min(0.332, y))]); // flat to the neighbours
  const disc = Kit.poly(flat);
  disc.holes.push(new Path(Kit.circle(28, 0.142).map(([x, y]) => new Vector2(x, y))));
  for (const [x, z] of STUDS) Kit.hole(disc, x, z, 0.021);
  const neck = Kit.lathe([[0.233, BOTTOM], [0.284, BOTTOM], [0.29, BOTTOM + 0.008], [0.29, 4.9], [0.15, 4.9], [0.118, 4.952], [0.15, 4.93], [0.186, 4.895], [0.2, 4.86], [0.201, BOTTOM + 0.008], [0.233, BOTTOM]], 28); // prettier-ignore
  const lining = Kit.lathe(
    [
      [0.142, COVER_TOP],
      [0.142, 4.985],
      [0.118, 4.952],
    ],
    28,
  );
  for (const z of dims.bores) {
    p.add('satin', Kit.at(Kit.plan(disc, 4.9, COVER_TOP, { bevel: 0.008, curve: 4, crease: 0.4 }), 0, 0, z));
    p.add('satin', Kit.at(neck.clone(), 0, 0, z), Kit.at(lining.clone(), 0, 0, z));
    p.add('copper', Kit.at(Kit.ring(0.235, 0.255, 0.006, 'y', 20, 0), 0, BOTTOM + 0.001, z)); // sealing ring
    // Cooling jacket around the neck, which takes the water from below
    p.add('enamel', Kit.at(Kit.ring(0.29, 0.306, 0.1, 'y', 24, 0), 0, 4.82, z));
    p.anchors.push([0.36, 5.0, z]);
  }
}

/** Studs of the covers, which stand in the cylinder frame, with nuts under protective caps. */
export function coverstuds(p: Part): void {
  const low = LEVEL.cylinders;
  for (const z of dims.bores)
    for (const [x, dz] of STUDS) {
      p.add('satin', pipe(0.0165, [x, low - 0.1, z + dz], [x, COVER_TOP + 0.1, z + dz], 8));
      p.add('bolt', nuts(0.03, [[x, COVER_TOP, z + dz]], [0, 1, 0], 0.045));
      p.add('red', Kit.at(Kit.lathe([[0.027, 0], [0.028, 0.008], [0.023, 0.06], [0.014, 0.072], [0, 0.073]], 8), x, COVER_TOP + 0.052, z + dz)); // prettier-ignore
    }
  for (const z of dims.bores) p.anchors.push([STUDS[0][0], COVER_TOP, z + STUDS[0][1]]);
}

/** Two fuel valves in every cover: one slide valve at either end, held by spring packs. */
export function injectors(p: Part): void {
  const body = Kit.lathe([[0, 4.872], [0.012, 4.876], [0.013, 4.9], [0.024, 4.915], [0.03, 4.96], [0.03, 5.075], [0.04, 5.08], [0.04, 5.15], [0.032, 5.16], [0.032, 5.21], [0.018, 5.225], [0, 5.225]], 11); // prettier-ignore
  for (const z of dims.bores)
    for (const [x, dz] of SEATS.fuel) {
      const at = z + dz;
      p.add('satin', Kit.at(body.clone(), x, 0, at));
      p.add('forged', Kit.at(bar(0.17, 0.024, 0.056), x, 5.165, at));
      for (const s of [-0.065, 0.065]) {
        p.add('steel', Kit.at(Kit.lathe([[0.009, 0], [0.019, 0.003], [0.013, 0.008], [0.019, 0.013], [0.013, 0.018], [0.019, 0.023], [0.009, 0.028]], 9), x + s, 5.18, at)); // prettier-ignore
        p.add('zinc', Kit.at(Kit.hex(0.016, 0.02), x + s, 5.217, at));
        p.add('satin', pipe(0.008, [x + s, 5.05, at], [x + s, 5.245, at], 8));
      }
      p.add('brass', Kit.at(Kit.hex(0.018, 0.03, 'x'), x + 0.045, 5.115, at));
      p.anchors.push([x, 5.15, at]);
    }
}

/** Starting valves: pilot air opens them, and compressed air pushes the piston down. */
export function startvalves(p: Part): void {
  const [x, dz] = SEATS.start;
  const body = Kit.lathe([[0, 4.915], [0.026, 4.92], [0.03, 4.95], [0.03, 5.066], [0.048, 5.07], [0.05, 5.076], [0.05, 5.1], [0.036, 5.106], [0.036, 5.18], [0.044, 5.185], [0.044, 5.21], [0.02, 5.225], [0, 5.225]], 14); // prettier-ignore
  for (const z of dims.bores) {
    p.add('enamel', Kit.at(body.clone(), x, 0, z + dz));
    p.add(
      'bolt',
      nuts(
        0.01,
        Kit.circle(4, 0.044, 0.4).map(([a, b]) => [x + a, 5.1, z + dz + b] as const),
      ),
    );
    p.add('satin', Kit.at(Kit.cyl(0.009, 0.05, 'y', 8, 0), x, 5.245, z + dz)); // spindle, which shows that the valve turns
    p.anchors.push([x, 5.2, z + dz]);
  }
}

/** Indicator cocks, through which the pressure in the cylinder is measured. */
export function indicators(p: Part): void {
  const [x, dz] = SEATS.indicator;
  for (const z of dims.bores) {
    const at = z + dz;
    p.add('satin', pipe(0.011, [x, 5.05, at], [x, 5.14, at], 8), Kit.at(Kit.hex(0.022, 0.025), x, 5.076, at));
    p.add('brass', Kit.at(Kit.cyl(0.02, 0.05, 'y', 12, 0), x, 5.155, at), Kit.at(Kit.cyl(0.014, 0.07, 'x', 10, 0), x + 0.04, 5.155, at)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.02, 0.02, 'x'), x + 0.075, 5.155, at));
    p.add('steel', Kit.at(Kit.cyl(0.006, 0.05, 'y', 8, 0), x, 5.2, at));
    p.add('red', Kit.at(Kit.torus(0.024, 0.005, 'y', 16, 5), x, 5.222, at), Kit.at(bar(0.044, 0.005, 0.007), x, 5.222, at)); // prettier-ignore
    p.add('black', Kit.at(Kit.ring(0.018, 0.026, 0.02, 'x', 12, 0), x + 0.088, 5.155, at));
    p.anchors.push([x + 0.05, 5.16, at]);
  }
}
