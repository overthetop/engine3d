import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';

const X = -1.66;

/** Four oil filters side by side on one bracket, with the oil cooler behind them. */
export function filters(p: Part): void {
  p.add('alu', Kit.at(Kit.box(0.4, 0.2, 2.1, 0.03), X, 0.36, 0), Kit.at(Kit.box(0.34, 0.16, 1.6, 0.02), X + 0.28, 0.2, 0)); // prettier-ignore
  for (const z of [-0.78, -0.26, 0.26, 0.78]) {
    p.add('satin', Kit.at(Kit.cyl(0.2, 0.05, 'y', 32), X, 0.25, z));
    p.add('filter', Kit.at(Kit.lathe([[0, -0.5], [0.16, -0.49], [0.2, -0.45], [0.2, 0.2], [0.19, 0.23], [0, 0.23]], 32), X, 0, z)); // prettier-ignore
    p.add('olive', Kit.at(Kit.ring(0.19, 0.2035, 0.14, 'y', 32, 0.002), X, 0, z));
    for (const [x, dz] of Kit.circle(12, 0.19)) p.add('filter', Kit.at(Kit.cyl(0.012, 0.1, 'y', 6, 0), X + x, -0.4, z + dz)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.05, 0.05), X, 0.48, z));
    p.anchors.push([X, 0, z]);
  }
  p.label('OIL', 0.2, 0.09, [X - 0.2045, 0.09, 0.26, 0, -Math.PI / 2, 0], { color: '#5c6142', metalness: 0, roughness: 0.5 }); // prettier-ignore
  // Pipes to the oil gallery and the pressure sender
  for (const z of [-1.2, 1.2]) {
    const s = Math.sign(z);
    p.add('satin', Kit.tube([[X, 0.36, s * 1.03], [X, 0.36, z], [X + 0.06, 0.32, z + s * 0.12], [X + 0.2, 0.24, z + s * 0.2], [-1.26, 0.17, z + s * 0.2]], 0.062, 26, 14)); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.085, 0.06, 'z'), X, 0.36, s * 1.08));
  }
  p.add('brass', Kit.at(Kit.hex(0.045, 0.05), X, 0.49, 0));
  p.add('plastic', Kit.at(Kit.cyl(0.045, 0.12, 'y', 18), X, 0.57, 0));
}
