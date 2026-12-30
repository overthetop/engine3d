import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { intakePiece, onIntake } from '../shapes';
import { THROTTLE_END } from './throttles';

const END = 1.62;

/** Six funnels that lead the air from the plenum into the throttle bodies, with their rubber sleeves. */
export function funnels(p: Part): void {
  const inside = p.addHidden();
  const foot = THROTTLE_END + 0.02;
  for (const z of dims.bores) {
    const put = (g: ReturnType<typeof Kit.cyl>, along = 0) => intakePiece(g, along, z);
    p.mesh('polish', [put(Kit.lathe([[0.25, foot], [0.285, foot], [0.285, 1.1], [0.265, 1.12], [0.262, 1.36], [0.275, 1.46], [0.31, 1.54], [0.375, 1.6], [0.4, 1.6], [0.408, END - 0.008], [0.398, END], [0.36, END - 0.004], [0.3, 1.565], [0.262, 1.49], [0.25, 1.36], [0.25, foot]], 36))], inside); // prettier-ignore
    p.add('rubber', put(Kit.lathe([[0.288, 0.74], [0.325, 0.74], [0.33, 0.78], [0.318, 0.83], [0.336, 0.87], [0.318, 0.91], [0.33, 0.96], [0.325, 1.0], [0.288, 1.0], [0.288, 0.74]], 28))); // prettier-ignore
    for (const along of [0.785, 0.955]) p.add('zinc', put(Kit.ring(0.328, 0.338, 0.036, 'y', 32, 0), along));
    p.anchors.push([...onIntake(1.3), z]);
  }
}
