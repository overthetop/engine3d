import type { Vec3 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { collect, type ShipMoving } from '../moving';
import { bar, flange, nuts } from '../shapes';

/** Levels of the exhaust valve, read from the cross section: gas outlet, air cylinder, oil cylinder. */
const [OUTLET, AIR, OIL, TOP] = [5.329, 5.467, 5.688, 5.877];
const COUNT = dims.bores.length;

/** Exhaust valve spindles (drawn closed). Vanes on the stem let the gas turn them. */
export function valves(p: Part, moving: ShipMoving): void {
  const y = dims.headY;
  const head = Kit.lathe([[0, y], [0.108, y], [0.116, y + 0.005], [0.117, y + 0.014], [0.098, y + 0.03], [0.05, y + 0.06], [0.03, y + 0.12], [0.0235, y + 0.2]], 24); // prettier-ignore
  const stem = Kit.lathe([[0.0235, y + 0.2], [0.0235, AIR + 0.15], [0.02, AIR + 0.16], [0.02, 5.745], [0.014, 5.752], [0, 5.752]], 12); // prettier-ignore
  const vanes = Kit.circle(6, 1).map((_, i) => Kit.at(bar(0.032, 0.05, 0.006, 0, 0, 0), 0.036, 5.17, 0, 0.5).rotateY((i / 6) * Math.PI * 2)); // prettier-ignore
  collect(moving, 'onValve', p.instanced({ exvalve: [head], steel: [stem], satin: vanes }, COUNT));
  dims.bores.forEach((z) => p.anchors.push([0, 5.0, z]));
}

/** Bottom pieces: water-cooled steel rings with the seat of the valve. */
export function seats(p: Part): void {
  const ring = Kit.lathe([[0.1, 4.962], [0.118, 4.954], [0.1385, 4.99], [0.1385, 5.04], [0.146, 5.046], [0.146, 5.07], [0.1, 5.072], [0.09, 5.05], [0.092, 4.975], [0.1, 4.962]], 26); // prettier-ignore
  for (const z of dims.bores) {
    p.add('satin', Kit.at(ring.clone(), 0, 0, z));
    p.add('rubber', Kit.at(Kit.torus(0.139, 0.004, 'y', 18, 3), 0, 5.0, z), Kit.at(Kit.torus(0.139, 0.004, 'y', 18, 3), 0, 5.03, z)); // prettier-ignore
    p.anchors.push([0.13, 5.02, z]);
  }
}

/** Housings of the exhaust valves: cast iron with water around the gas passage, which turns toward the receiver. */
export function cages(p: Part): void {
  const body = Kit.lathe([[0.104, 5.073], [0.2, 5.073], [0.204, 5.08], [0.204, 5.115], [0.198, 5.122], [0.155, 5.135], [0.149, 5.16], [0.149, 5.4], [0.14, 5.45], [0.125, AIR - 0.004], [0.03, AIR - 0.004], [0.03, 5.38], [0.09, 5.3], [0.1, 5.15], [0.104, 5.073]], 24); // prettier-ignore
  for (const z of dims.bores) {
    p.add('iron', Kit.at(body.clone(), 0, 0, z));
    p.add(
      'iron',
      Kit.tube(
        [
          [0.07, 5.26, z],
          [0.12, 5.31, z],
          [0.17, OUTLET, z],
          [0.222, OUTLET, z],
        ],
        0.112,
        5,
        18,
      ),
    );
    p.add('dark', Kit.at(Kit.cyl(0.09, 0.008, 'x', 20, 0), 0.226, OUTLET, z));
    flange(p, [0.222, OUTLET, z], [1, 0, 0], 0.1, 8, 0.15);
    p.add('bolt', nuts(0.022, Kit.circle(4, 0.178, Math.PI / 4).map(([x, dz]) => [x, 5.12, z + dz] as const), [0, 1, 0], 0.045)); // prettier-ignore
    // Cleaning cover of the water space
    p.add('iron', Kit.at(Kit.cyl(0.06, 0.03, 'x', 20), -0.15, 5.33, z));
    p.add(
      'bolt',
      Kit.circle(4, 0.044, 0.4).map(([a, b]) => Kit.at(Kit.hex(0.009, 0.014, 'x'), -0.17, 5.33 + a, z + b)),
    );
    p.anchors.push([-0.1, 5.35, z]);
  }
}

/** Air cylinders on the housings. Air below the piston closes the valve, in place of steel springs. */
export function airsprings(p: Part, moving: ShipMoving): void {
  const shell = Kit.lathe([[0.03, AIR], [0.128, AIR], [0.13, AIR + 0.006], [0.13, AIR + 0.024], [0.112, AIR + 0.03], [0.112, OIL - 0.04], [0.09, OIL - 0.012], [0.064, OIL - 0.002], [0.03, OIL - 0.002]], 22); // prettier-ignore
  for (const z of dims.bores) {
    p.add('enamel', Kit.at(shell.clone(), 0, 0, z));
    p.add(
      'bolt',
      nuts(
        0.011,
        Kit.circle(8, 0.121).map(([x, dz]) => [x, AIR + 0.026, z + dz] as const),
      ),
    );
    p.add('satin', Kit.at(Kit.hex(0.02, 0.05, 'x'), -0.13, AIR + 0.09, z)); // safety valve
    p.add('copper', Kit.tube([[-0.11, AIR + 0.14, z + 0.03], [-0.3, AIR + 0.14, z + 0.03], [-0.42, 5.52, z + 0.03], [-0.5, 5.3, z + 0.02], [-0.5, 4.3, z + 0.02], [-0.52, 4.1, z - 0.02]], 0.009, 20, 5)); // prettier-ignore
    p.anchors.push([-0.11, AIR + 0.1, z]);
  }
  // Pipe that feeds all air cylinders, over non-return valves
  p.add('copper', Kit.at(Kit.cyl(0.014, 3.9, 'z', 8, 0), -0.52, 4.1, 0));
  const piston = Kit.lathe([[0.024, AIR + 0.118], [0.09, AIR + 0.118], [0.098, AIR + 0.124], [0.098, AIR + 0.15], [0.06, AIR + 0.156], [0.024, AIR + 0.17]], 16); // prettier-ignore
  const seal = Kit.at(Kit.ring(0.09, 0.1005, 0.01, 'y', 16, 0), 0, AIR + 0.136, 0);
  collect(moving, 'onValve', p.instanced({ alu: [piston], rubber: [seal] }, COUNT));
}

/** Oil cylinders on top: the pressure from the camshaft pushes the valve open here. */
export function hydcyls(p: Part): void {
  const body = Kit.lathe([[0.0215, OIL], [0.084, OIL], [0.087, OIL + 0.005], [0.087, OIL + 0.022], [0.066, OIL + 0.028], [0.066, TOP - 0.02], [0.058, TOP], [0, TOP]], 18); // prettier-ignore
  for (const z of dims.bores) {
    p.add('forged', Kit.at(body.clone(), 0, 0, z));
    p.add(
      'bolt',
      nuts(
        0.012,
        Kit.circle(6, 0.076).map(([x, dz]) => [x, OIL + 0.024, z + dz] as const),
      ),
    );
    p.add('satin', Kit.at(Kit.cyl(0.036, 0.016, 'y', 18, 0), 0, TOP + 0.006, z), Kit.at(Kit.cyl(0.012, 0.04, 'y', 10, 0), 0, TOP + 0.03, z)); // prettier-ignore
    p.add('satin', Kit.at(Kit.torus(0.034, 0.008, 'z', 14, 5), 0, TOP + 0.075, z)); // eye for lifting
    p.add('forged', Kit.at(Kit.cyl(0.028, 0.06, 'x', 16, 0), -0.085, 5.806, z));
    p.anchors.push([0, TOP, z]);
  }
}

/** High-pressure pipes that carry the oil from the actuators on the camshaft up to the valves. */
export function hppipes(p: Part): void {
  for (const z of dims.bores) {
    const from = z + dims.exhaustCam.z;
    const path: Vec3[] = [[-0.1, 5.806, z], [-0.3, 5.806, z], [-0.46, 5.76, z - 0.03], [-0.56, 5.62, z - 0.07], [-0.64, 5.36, from + 0.01], [dims.camX, 5.1, from], [dims.camX, 4.36, from]]; // prettier-ignore
    p.add('steel', Kit.tube(path, 0.022, 24, 7));
    p.add('zinc', Kit.at(Kit.hex(0.036, 0.04, 'x'), -0.13, 5.806, z), Kit.at(Kit.hex(0.036, 0.05), dims.camX, 4.36, from)); // prettier-ignore
    p.add('black', Kit.at(Kit.ring(0.02, 0.032, 0.04, 'y', 12, 0), dims.camX, 4.86, from));
    p.anchors.push([dims.camX, 5, from]);
  }
  p.add('satin', Kit.at(bar(0.016, 0.04, 3.9), dims.camX + 0.04, 4.86, 0)); // rail that holds the pipes
  for (const z of [2.04, 0.68, -0.68, -2.04]) p.add('satin', Kit.tube([[dims.camX + 0.04, 4.86, z], [dims.camX + 0.07, 4.7, z], [-0.53, 4.3, z], [-0.52, 3.86, z]], 0.014, 12, 7)); // prettier-ignore
}
