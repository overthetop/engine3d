import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import type { ElectricMoving } from '../moving';
import { boltsOn, spinner } from '../shapes';

const Z = 1.4;
const TEETH = 12;

/** Position sensor: a wavy iron disc on the shaft, inside a ring of small coils. */
export function resolver(p: Part, moving: ElectricMoving): void {
  moving.sensor = spinner(p);
  // One wave for each pair of poles, so that the signal repeats together with the current
  const wave = Kit.poly(
    Array.from({ length: 96 }, (_, i): Vec2 => {
      const a = (i / 96) * Math.PI * 2;
      const r = 0.185 + 0.014 * Math.cos(dims.polePairs * a);
      return [Math.cos(a) * r, Math.sin(a) * r];
    }),
  );
  Kit.hole(wave, 0, 0, 0.121);
  p.mesh('satin', [Kit.at(Kit.ext(wave, 0.07, { bevel: 0.003 }), 0, 0, Z)], moving.sensor);

  p.add('satin', Kit.at(Kit.ring(0.32, 0.37, 0.06, 'z', 56), 0, 0, Z));
  for (let i = 0; i < TEETH; i++) {
    const a = (i / TEETH) * Math.PI * 2;
    const around = (g: ReturnType<typeof Kit.box>) => g.rotateZ(a);
    p.add('satin', around(Kit.at(Kit.box(0.12, 0.028, 0.05, 0.003), 0.27, 0, Z)));
    p.add('satin', around(Kit.at(Kit.box(0.014, 0.066, 0.05, 0.003), 0.213, 0, Z)));
    p.add('plastic', around(Kit.at(Kit.box(0.008, 0.074, 0.085, 0.003), 0.226, 0, Z)));
    p.add('plastic', around(Kit.at(Kit.box(0.008, 0.074, 0.085, 0.003), 0.312, 0, Z)));
    const turns = [0.242, 0.26, 0.278, 0.296].map((r) => around(Kit.at(Kit.box(0.015, 0.058, 0.078, 0.006), r, 0, Z)));
    p.add('copperwire', turns);
  }
  // Fixing ears, and the lead to the inverter
  for (const [x, y] of Kit.circle(3, 0.4, Math.PI / 2)) {
    const ear = new Shape();
    ear.absarc(x, y, 0.045, 0, Math.PI * 2, false);
    p.add('satin', Kit.at(Kit.ext(ear, 0.03, { bevel: 0.004 }), 0, 0, Z));
    p.add('zinc', boltsOn([[x, y]], Z + 0.015, 1, 0.022));
  }
  p.add('plastic', Kit.at(Kit.box(0.12, 0.08, 0.07, 0.01), 0.27, 0.27, Z + 0.02, 0, 0, Math.PI / 4));
  for (let i = 0; i < 4; i++) {
    const shift = (i - 1.5) * 0.02;
    p.add('black', Kit.tube([[0.3 - shift, 0.3 + shift, Z + 0.03], [0.38 - shift, 0.38 + shift, Z + 0.03], [0.46 - shift, 0.46 + shift, Z - 0.02]], 0.008, 10, 6)); // prettier-ignore
  }
  p.anchors.push([0, 0.35, Z + 0.03], [0.2, 0, Z + 0.03]);
}
