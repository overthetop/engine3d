import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { brick } from '../layout';

const { axle, gearZ, gears } = dims;
/** The shroud leaves a gap where the counter shaft's gear meets the final gear. */
const FROM = -2.95;
const TO = 1.55;
const INNER = gears.finalWheel.r + 0.045;

/** Plastic shroud around the final gear. It keeps the gear out of the oil and guides the oil that it throws. */
export function baffle(p: Part): void {
  const arc = (r0: number, r1: number, depth: number, z: number) => {
    const shape = new Shape();
    shape.absarc(0, 0, r1, FROM, TO, false);
    shape.absarc(0, 0, r0, TO, FROM, true);
    return Kit.at(Kit.ext(shape, depth, { bevel: 0.004, curve: 40 }), ...axle, z);
  };
  const [z0, z1] = [gearZ[1] - 0.235, gearZ[1] + 0.235];
  p.add('nylon', arc(INNER, INNER + 0.024, z1 - z0, gearZ[1]));
  p.add('nylon', arc(0.72, INNER + 0.024, 0.022, z0));
  p.add('nylon', arc(0.84, INNER + 0.024, 0.022, z1));
  // Ribs on both faces, slots that let oil drain, and a gutter that leads oil up to the bearings
  for (let a = FROM + 0.12; a < TO; a += 0.22) {
    p.add(
      'nylon',
      Kit.at(brick(0.24, 0.014, 0.03), 0.9, 0, z0 - 0.018)
        .rotateZ(a)
        .translate(...axle, 0),
    );
    p.add('nylon', Kit.at(brick(0.018, 0.014, 0.42), INNER + 0.03, 0, gearZ[1]).rotateZ(a).translate(...axle, 0)); // prettier-ignore
    p.add(
      'dark',
      Kit.at(brick(0.1, 0.03, 0.004), 0.97, 0, z0 - 0.0125)
        .rotateZ(a + 0.11)
        .translate(...axle, 0),
    );
  }
  const at = (r: number, a: number, z: number): Vec3 => [axle[0] + Math.cos(a) * r, axle[1] + Math.sin(a) * r, z];
  const gutter = [0, 0.08, 0.18].map((step) => ({ r: INNER + step / 4, a: TO + step }));
  const outward = (i: number): Vec3 => [Math.cos(gutter[i].a), Math.sin(gutter[i].a), 0];
  p.add('nylon', Kit.bar(gutter.map(({ r, a }) => at(r, a, gearZ[1])), 0.4, 0.018, outward)); // prettier-ignore
  for (const a of [-2.6, -1.2, 0.3]) {
    p.add('nylon', Kit.at(Kit.ring(0.02, 0.045, 0.05, 'z', 20), ...at(0.8, a, z0 - 0.01)));
    p.add('zinc', Kit.boltsOn([[at(0.8, a, 0)[0], at(0.8, a, 0)[1]]], z0 - 0.035, -1, 0.022));
  }
  p.anchors.push(at(INNER, -0.6, gearZ[1]), at(INNER, 1.2, gearZ[1]));
}
