import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { bar, nuts } from '../shapes';

const [X, Y, R] = [1.13, 3.42, 0.38];
/** The cooler stands below the turbocharger's compressor. */
const COOLER = { x: 1.9, y: 3.72, z: 0.55, w: 0.72, h: 1.02, d: 1.06 };

/** Scavenge air receiver, charge air cooler and the electric blowers that help at low load. */
export function scavenge(p: Part): void {
  p.add('enamel', Kit.at(Kit.lathe([[0, -2.22], [0.2, -2.19], [0.33, -2.1], [R, -1.96], [R, 1.96], [0.33, 2.1], [0.2, 2.19], [0, 2.22]], 40, 'z'), X, Y, 0)); // prettier-ignore
  for (const z of [-1.96, -0.68, 0.68, 1.96])
    p.add('enamel', Kit.at(Kit.ring(R - 0.01, R + 0.02, 0.05, 'z', 40), X, Y, z));
  for (const z of dims.bores) {
    p.add('enamel', Kit.at(Kit.box(0.3, 0.46, 0.38, 0.03), 0.76, Y, z));
    p.add('bolt', nuts(0.013, [-1, 1].flatMap((a) => [-1, 0, 1].map((b) => [0.645, Y + 0.255 * a, z + b * 0.14] as const)))); // prettier-ignore
  }
  // Manhole, relief valves and drain
  p.add('enamel', Kit.at(Kit.cyl(0.17, 0.05, 'z', 32), X, Y, 2.21));
  p.add(
    'bolt',
    nuts(
      0.016,
      Kit.circle(10, 0.14).map(([a, b]) => [X + a, Y + b, 2.233] as const),
      [0, 0, 1],
    ),
  );
  for (const z of [1.5, -1.85]) {
    p.add('satin', Kit.at(Kit.cyl(0.07, 0.08, 'y', 20), X, Y + R + 0.02, z));
    p.add('red', Kit.at(Kit.cyl(0.085, 0.03, 'y', 20), X, Y + R + 0.075, z));
  }
  p.add('satin', Kit.tube([[X, Y - R + 0.02, 1.2], [X, 2.92, 1.2], [X + 0.03, 2.8, 1.2], [X + 0.03, 2.5, 1.2]], 0.024, 14, 8)); // prettier-ignore
  cooler(p);
  for (const z of [-0.75, -1.55]) blower(p, z);
  p.anchors.push([X, Y + R, 1], [X, Y + R, -1]);
}

function cooler(p: Part): void {
  const { x, y, z, w, h, d } = COOLER;
  p.add('enamel', Kit.at(Kit.loft([
    { y: y - h / 2 - 0.22, w: 0.4, d: 0.8, r: 0.1, x: -0.12 },
    { y: y - h / 2, w, d, r: 0.03 },
    { y: y + h / 2, w, d, r: 0.03 },
    { y: y + h / 2 + 0.12, w: 0.34, d: 0.44, r: 0.15, x: -0.27, z: -0.1 },
  ], { seg: 4 }), x, 0, z)); // prettier-ignore
  p.add('enamel', Kit.at(Kit.box(0.4, 0.36, 0.7, 0.04), 1.5, 3.3, z)); // air into the receiver
  for (const dy of [-0.34, 0, 0.34]) p.add('enamel', Kit.at(Kit.box(w + 0.05, 0.035, d + 0.05, 0.008), x, y + dy, z));
  for (const dz of [-0.33, 0, 0.33]) p.add('enamel', Kit.at(Kit.box(w + 0.045, h - 0.02, 0.035, 0.008), x, y, z + dz));
  // Water box on the front with inlet and outlet for sea water
  p.add('bronze', Kit.at(Kit.box(w - 0.06, h - 0.12, 0.1, 0.03), x, y, z + d / 2 + 0.05));
  const edge = Kit.along([[-0.3, -0.42], [0.3, -0.42], [0.3, 0.42], [-0.3, 0.42]], 0.12); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.014,
      edge.map(([a, b]) => [x + a, y + b, z + d / 2 + 0.1] as const),
      [0, 0, 1],
    ),
  );
  for (const dy of [-0.25, 0.25]) {
    p.add('satin', Kit.tube([[x, y + dy, z + d / 2 + 0.08], [x, y + dy, z + d / 2 + 0.24], [x + 0.06, y + dy, z + d / 2 + 0.36], [x + 0.22, y + dy, z + d / 2 + 0.4]], 0.065, 16, 14)); // prettier-ignore
    p.add('bolt', Kit.at(Kit.ring(0.05, 0.11, 0.03, 'x', 20), x + 0.23, y + dy, z + d / 2 + 0.4));
  }
  // Bracket to the frame
  for (const dz of [-0.4, 0.4]) {
    const bracket = Kit.poly([[0.98, 2.62], [1.98, 3.1], [1.98, 3.16], [0.92, 3.0]].map(([a, b]) => [a, b] as const)); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(bracket, 0.05, { bevel: 0.008 }), 0, 0, z + dz));
  }
  p.label('SEA WATER', 0.44, 0.09, [x, y, z + d / 2 + 0.103, 0, 0, 0], {
    color: '#20323a',
    metalness: 0,
    roughness: 0.6,
  });
}

/** Auxiliary blower: fan casing on the receiver, electric motor outside. */
function blower(p: Part, z: number): void {
  p.add('enamel', Kit.at(Kit.lathe([[0, 0], [0.2, 0], [0.24, 0.02], [0.24, 0.15], [0.2, 0.17], [0, 0.17]], 32), 1.46, Y, z, 0, 0, -Math.PI / 2)); // prettier-ignore
  p.add('anod', Kit.at(Kit.cyl(0.125, 0.34, 'x', 28), 1.8, Y, z));
  p.add('anod', Kit.circle(16, 0.132).map(([a, b], i) => Kit.at(bar(0.27, 0.022, 0.008, 0, 0, 0), 1.79, Y + b, z + a, -(i / 16) * Math.PI * 2 + Math.PI / 2))); // prettier-ignore
  p.add(
    'black',
    Kit.at(Kit.cyl(0.115, 0.05, 'x', 28), 1.99, Y, z),
    Kit.at(Kit.box(0.12, 0.07, 0.1, 0.01), 1.78, Y + 0.17, z),
  );
  p.add('rubber', Kit.tube([[1.8, Y + 0.18, z + 0.04], [1.8, Y + 0.19, z + 0.14], [1.7, Y + 0.05, z + 0.24], [1.45, Y - 0.24, z + 0.26], [1.35, 3.02, z + 0.26]], 0.014, 24, 6)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.013,
      Kit.circle(8, 0.2).map(([a, b]) => [1.63, Y + a, z + b] as const),
      [1, 0, 0],
    ),
  );
}
