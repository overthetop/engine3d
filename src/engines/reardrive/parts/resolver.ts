import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { brick } from '../layout';
import { type RearDriveMoving, turnWith } from '../moving';

const Z = 1.4;
const TEETH = 12;
/** x and y of the plug on the lid. */
const RESOLVER_PLUG: Vec2 = [-0.1, 0.12];

/** Disc with three waves on the end of the shaft. Its angle is what the sensor reads. */
export function senderwheel(p: Part, moving: RearDriveMoving): void {
  const group = turnWith(moving, 'rotor', p.addGroup());
  // One wave for each pair of poles, so that the signal repeats together with the current
  const wave = Kit.poly(
    Array.from({ length: 96 }, (_, i): Vec2 => {
      const a = (i / 96) * Math.PI * 2;
      const r = 0.18 + 0.02 * Math.cos(dims.polePairs * a);
      return [Math.cos(a) * r, Math.sin(a) * r];
    }),
  );
  Kit.hole(wave, 0, 0, 0.121);
  p.mesh('satin', [Kit.at(Kit.ext(wave, 0.07, { bevel: 0.003 }), 0, 0, Z)], group);
  p.anchors.push([0, 0.19, Z + 0.04]);
}

/** Position sensor: a ring of small coils around the disc. */
export function resolver(p: Part): void {
  p.add('satin', Kit.at(Kit.ring(0.32, 0.38, 0.06, 'z', 56), 0, 0, Z));
  for (let i = 0; i < TEETH; i++) {
    const place = (g: ReturnType<typeof Kit.box>, r: number) => Kit.at(g, r, 0, Z).rotateZ((i / TEETH) * Math.PI * 2);
    p.add('satin', place(brick(0.12, 0.028, 0.05), 0.27), place(brick(0.014, 0.066, 0.05), 0.213));
    p.add('black', place(brick(0.008, 0.074, 0.085), 0.226), place(brick(0.008, 0.074, 0.085), 0.312)); // prettier-ignore
    for (const r of [0.242, 0.26, 0.278, 0.296]) p.add('copperwire', place(brick(0.015, 0.058, 0.078), r));
  }
  // Plastic frame with fixing ears, and the lead to the inverter
  for (const [x, y] of Kit.circle(3, 0.4, Math.PI / 2)) {
    p.add('black', Kit.at(Kit.cyl(0.042, 0.04, 'z', 20), x, y, Z));
    p.add('zinc', Kit.boltsOn([[x, y]], Z + 0.02, 1, 0.02));
  }
  p.add('black', Kit.at(Kit.box(0.14, 0.09, 0.08, 0.01), -0.27, 0.27, Z + 0.02, 0, 0, -Math.PI / 4));
  for (let i = 0; i < 6; i++) {
    const s = (i - 2.5) * 0.016;
    p.add('black', Kit.tube([[-0.29 - s, 0.29 - s, Z + 0.03], [-0.34 - s, 0.34 - s, Z + 0.05], [-0.4 - s * 0.5, 0.4 - s * 0.5, Z - 0.01]], 0.007, 8, 5)); // prettier-ignore
  }
  p.anchors.push([0, 0.35, Z + 0.03], [-0.2, 0, Z + 0.03]);
}

/** Plug of the position sensor, which carries its wires through the lid. */
export function resolverplug(p: Part): void {
  const [x, y] = RESOLVER_PLUG;
  const flange = Kit.poly(Kit.hull([[-0.1, 0, 0.045], [0.1, 0, 0.045], [0, 0, 0.085]])); // prettier-ignore
  p.add('black', Kit.at(Kit.ext(flange, 0.03, { bevel: 0.005 }), x, y, 1.632));
  p.add('black', Kit.at(Kit.box(0.15, 0.11, 0.1, 0.01), x, y, 1.69));
  p.add('zinc', Kit.boltsOn([[x - 0.105, y], [x + 0.105, y]], 1.647, 1, 0.018)); // prettier-ignore
  p.add('rubber', Kit.at(Kit.torus(0.06, 0.008, 'z', 28, 6), x, y, 1.617));
  p.anchors.push([x, y, 1.72]);
}
