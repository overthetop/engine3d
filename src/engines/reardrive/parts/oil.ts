import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { brick, FILL, FILTER, GROUND, PUMP } from '../layout';
import { BREATHER } from './gearcase';

const { motorZ } = dims;
const [X, Y, R] = PUMP;

/** Electric oil pump: a short body pushed into the housing, with ribs over its motor and electronics. */
export function oilpump(p: Part): void {
  const at = (g: BufferGeometry, dz: number) => Kit.at(g, X, Y, motorZ + dz);
  p.add('satin', at(Kit.cyl(0.11, 0.24, 'z', 36), 0.01));
  const flange = Kit.poly(Kit.hull([[0, 0, R + 0.03], [0.24, 0.1, 0.06], [-0.24, -0.1, 0.06]])); // prettier-ignore
  p.add('diecast', at(Kit.ext(flange, 0.06, { bevel: 0.01 }), 0.15));
  for (const side of [-1, 1]) p.add('zinc', Kit.boltsOn([[X + side * 0.24, Y + side * 0.1]], motorZ + 0.18, 1, 0.03));
  p.add('aluDark', at(Kit.lathe([[0, 0.18], [0.215, 0.18], [0.215, 0.42], [0.2, 0.44], [0, 0.44]], 56, 'z'), 0)); // prettier-ignore
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.034;
    p.add('aluDark', at(brick(0.012, 2 * Math.sqrt(0.19 ** 2 - x ** 2), 0.05).translate(x, 0, 0), 0.46));
  }
  for (const [x, y] of Kit.circle(28, 0.214)) p.add('aluDark', at(Kit.cyl(0.009, 0.2, 'z', 6, 0), 0.31).translate(x, y, 0)); // prettier-ignore
  p.add('black', at(Kit.box(0.14, 0.15, 0.12, 0.012), 0.34).translate(-0.26, -0.03, 0));
  p.anchors.push([X, Y - 0.15, motorZ + 0.35], [X, Y, motorZ + 0.49]);
}

/** Three rings that seal the pump and keep its two oil ports apart. */
export function pumpseals(p: Part): void {
  for (const z of [-0.07, -0.01, 0.1]) p.add('rubber', Kit.at(Kit.torus(0.112, 0.009, 'z', 40, 8), X, Y, motorZ + z));
  p.anchors.push([X, Y - 0.11, motorZ + 0.1]);
}

/** Spin-on oil filter, screwed to the gear housing. */
export function oilfilter(p: Part): void {
  const [x, y, r] = FILTER;
  const at = (g: BufferGeometry) => Kit.at(g, x, y, motorZ);
  p.add('rubber', at(Kit.ring(r - 0.05, r - 0.012, 0.02, 'z', 48)).translate(0, 0, 0.168));
  const can: Vec2[] = [[0, 0.176], [r - 0.012, 0.176], [r, 0.186], [r, 0.215], [r - 0.012, 0.23], [r - 0.012, 0.74], [r - 0.03, 0.79], [r - 0.07, 0.81], [0, 0.81]]; // prettier-ignore
  p.add('gloss', at(Kit.lathe(can, 56, 'z')));
  // 14 flats for the filter socket
  p.add('gloss', at(Kit.cyl(r - 0.004, 0.13, 'z', 14)).translate(0, 0, 0.7));
  p.label('OIL FILTER', 0.34, 0.08, [x, y - r + 0.0105, motorZ + 0.44, Math.PI / 2, 0, Math.PI / 2], {
    color: '#e6e9ec',
    metalness: 0.1,
  });
  p.anchors.push([x, y - r, motorZ + 0.5]);
}

/** Plug of the oil filler, with its ring. */
export function fillplug(p: Part): void {
  const at = (g: BufferGeometry, dz: number) => Kit.at(g, FILL[0], FILL[1], motorZ + dz);
  p.add('zinc', at(Kit.cyl(0.048, 0.18, 'z', 24), 0.02), at(Kit.cyl(0.075, 0.03, 'z', 32), 0.1));
  for (let i = 0; i < 5; i++) p.add('zinc', at(Kit.torus(0.046, 0.007, 'z', 24, 5), -0.055 + i * 0.022));
  p.add('zinc', at(Kit.hex(0.045, 0.06, 'z'), 0.14));
  p.add('rubber', at(Kit.torus(0.054, 0.009, 'z', 32, 8), 0.078));
  p.anchors.push([FILL[0], FILL[1], motorZ + 0.17]);
}

/** Breather: lets air in and out of the gear housing, but no water. */
export function breather(p: Part): void {
  const [x, y, z] = BREATHER;
  const at = (g: BufferGeometry, dy: number) => Kit.at(g, x, y + dy, z);
  p.add('black', at(Kit.cyl(0.04, 0.16, 'y', 24), 0.04), at(Kit.hex(0.082, 0.045, 'y'), 0.112));
  for (let i = 0; i < 4; i++) p.add('black', at(Kit.torus(0.041, 0.006, 'y', 24, 5), 0.0 + i * 0.024));
  const cap: Vec2[] = [[0, 0.135], [0.072, 0.135], [0.075, 0.18], [0.066, 0.21], [0.04, 0.222], [0, 0.224]]; // prettier-ignore
  p.add('black', at(Kit.lathe(cap, 32), 0));
  for (const [dx, dz] of Kit.circle(8, 0.074)) p.add('dark', at(brick(0.02, 0.03, 0.02), 0.15).translate(dx, 0, dz));
  p.anchors.push([x, y + 0.2, z]);
}

/** Braided cable that ties the metal of the drive to the body of the car. */
export function groundstrap(p: Part): void {
  const [x, y] = GROUND;
  const z = motorZ + 0.07;
  p.add('copper', Kit.at(Kit.ring(0.03, 0.06, 0.016, 'z', 28), x, y, z), Kit.at(Kit.ring(0.03, 0.06, 0.016, 'y', 28), x - 1.12, y - 0.12, z + 0.5)); // prettier-ignore
  p.add('zinc', Kit.boltsOn([[x, y]], z + 0.008, 1, 0.034));
  p.add(
    'bronze',
    Kit.bar([[x - 0.04, y, z], [x - 0.2, y - 0.03, z + 0.01], [x - 0.5, y - 0.2, z + 0.14], [x - 0.84, y - 0.2, z + 0.4], [x - 1.07, y - 0.12, z + 0.5]], 0.09, 0.022, (i) => (i < 2 ? [0, 0, 1] : [0.3, 1, 0.3])), // prettier-ignore
  );
  p.anchors.push([x - 0.5, y - 0.18, z + 0.16]);
}
