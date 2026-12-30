import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { PUMP } from '../layout';

const [X, Y, R] = PUMP;

/** Electric oil pump: a small motor, the pump gears in front of it, and its own electronics behind. */
export function oilpump(p: Part): void {
  const z = dims.motorZ;
  const at = (g: BufferGeometry, dz: number) => Kit.at(g, X, Y, z + dz);
  p.add('diecast', at(Kit.cyl(R + 0.045, 0.1, 'z', 48), 0.05), at(Kit.cyl(R, 0.12, 'z', 48), 0.15));
  for (const [x, y] of Kit.circle(3, R + 0.035, 0.5)) {
    p.add('diecast', Kit.at(Kit.cyl(0.05, 0.12, 'z', 20), X + x, Y + y, z + 0.06));
    p.add('zinc', Kit.boltsOn([[X + x, Y + y]], z + 0.12, 1, 0.028));
  }
  p.add('satin', at(Kit.cyl(0.168, 0.42, 'z', 48), 0.41));
  p.add('polish', at(Kit.ring(0.166, 0.18, 0.03, 'z', 48), 0.22), at(Kit.ring(0.166, 0.18, 0.03, 'z', 48), 0.61));
  p.add('black', at(Kit.cyl(0.185, 0.14, 'z', 48), 0.7));
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    p.add('black', at(Kit.at(Kit.box(0.02, 0.016, 0.12, 0.003), 0.188, 0, 0).rotateZ(a), 0.7));
  }
  p.add('plastic', at(Kit.at(Kit.box(0.16, 0.13, 0.13, 0.012), 0.12, -0.13, 0), 0.72));
  p.add('dark', at(Kit.at(Kit.box(0.12, 0.09, 0.02, 0.004), 0.12, -0.13, 0.065), 0.72));
  p.label('OIL PUMP 12 V', 0.34, 0.075, [X - 0.1695, Y, z + 0.41, 0, -Math.PI / 2, 0], { color: '#23272c' });
  p.anchors.push([X, Y - 0.15, z + 0.4], [X, Y, z + 0.76]);
}
