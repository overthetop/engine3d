/* Fuel and ignition: pump, line, rail, injectors, plugs, coils, and the line for the fuel vapor. */
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims } from '../dims';
import { HP_PUMP, INJECTOR_AXIS, onInjector, PLENUM, PLUG_X, RAIL_X, RAIL_Y } from '../shapes';
import { BREATHER } from './cams';

type Geometry = ReturnType<typeof Kit.cyl>;
/** Tip of the spark plug, just under the roof of the chamber. */
export const PLUG_Y = 2.215;
/** Lower edge of a coil's head. */
export const COIL_Y = 3.66;
/** Valve for the fuel vapor, on the plenum. */
export const PURGE: Vec3 = [1.2, 3.5, 0.62];

export function plugs(p: Part): void {
  const y = PLUG_Y;
  for (const z of dims.bores) {
    const put = (g: Geometry) => Kit.at(g, PLUG_X, y, z);
    p.add('satin', put(Kit.lathe([[0, 0.02], [0.012, 0.02], [0.013, 0.045], [0.034, 0.05], [0.05, 0.055], [0.05, 0.27], [0, 0.27]], 18)), put(Kit.at(Kit.box(0.014, 0.055, 0.03, 0.003), 0.038, 0.026, 0)), put(Kit.at(Kit.box(0.046, 0.012, 0.03, 0.002), 0.022, 0.003, 0))); // prettier-ignore
    for (let i = 0; i < 7; i++) p.add('steel', put(Kit.at(Kit.ring(0.044, 0.055, 0.014, 'y', 14, 0.004), 0, 0.07 + i * 0.028, 0))); // prettier-ignore
    p.add(
      'zinc',
      put(Kit.at(Kit.hex(0.075, 0.11), 0, 0.35, 0)),
      put(Kit.at(Kit.cyl(0.068, 0.03, 'y', 18), 0, 0.28, 0)),
    );
    p.add('porcelain', put(Kit.lathe([[0, 0.4], [0.046, 0.4], [0.042, 0.47], [0.046, 0.49], [0.038, 0.51], [0.042, 0.53], [0.036, 0.55], [0.031, 0.68], [0, 0.68]], 16))); // prettier-ignore
    p.add('brass', put(Kit.at(Kit.cyl(0.02, 0.06, 'y', 10), 0, 0.7, 0)));
    p.anchors.push([PLUG_X, y + 0.4, z]);
  }
}

/** One coil for each plug, pushed down into its tube. */
export function coils(p: Part): void {
  for (const z of dims.bores) {
    const put = (g: Geometry) => Kit.at(g, PLUG_X, 0, z);
    p.add(
      'rubber',
      put(
        Kit.lathe(
          [
            [0.036, 2.74],
            [0.066, 2.74],
            [0.062, 2.86],
            [0.068, 3.0],
            [0.05, 3.02],
          ],
          18,
        ),
      ),
    );
    p.add(
      'black',
      put(
        Kit.lathe(
          [
            [0.05, 3.0],
            [0.074, 3.0],
            [0.074, COIL_Y - 0.06],
            [0.05, COIL_Y - 0.06],
          ],
          22,
        ),
      ),
    );
    p.add(
      'rubber',
      put(
        Kit.lathe(
          [
            [0.07, COIL_Y - 0.05],
            [0.13, COIL_Y - 0.03],
            [0.14, COIL_Y],
            [0, COIL_Y],
          ],
          26,
        ),
      ),
    );
    p.add('black', put(Kit.at(Kit.box(0.26, 0.13, 0.3, 0.02), 0, COIL_Y + 0.07, 0)), put(Kit.at(Kit.box(0.19, 0.03, 0.22, 0.008), 0, COIL_Y + 0.145, 0))); // prettier-ignore
    p.add('black', put(Kit.at(Kit.box(0.14, 0.1, 0.13, 0.012), 0, COIL_Y + 0.06, -0.2)));
    p.add('black', put(Kit.at(Kit.cyl(0.05, 0.07, 'y', 14), 0, COIL_Y + 0.035, 0.24)), put(Kit.at(Kit.box(0.07, 0.05, 0.14, 0.01), 0, COIL_Y + 0.045, 0.18))); // prettier-ignore
    p.add('zinc', Kit.boltAt(0.026, 0.035, PLUG_X, COIL_Y + 0.07, z + 0.24));
    p.anchors.push([PLUG_X, COIL_Y + 0.1, z]);
  }
}

/** Injectors with a tip of 6 mm that end in the chamber. */
export function injectors(p: Part): void {
  for (const z of dims.bores) {
    const put = (g: Geometry) => Kit.aim(g, onInjector(0, z), INJECTOR_AXIS);
    p.add(
      'steel',
      put(
        Kit.lathe(
          [
            [0, 0],
            [0.024, 0],
            [0.03, 0.01],
            [0.03, 0.27],
            [0.055, 0.29],
            [0.055, 0.33],
            [0, 0.33],
          ],
          18,
        ),
      ),
    );
    p.add('nylon', put(Kit.at(Kit.ring(0.029, 0.036, 0.04, 'y', 18), 0, 0.12, 0)), put(Kit.at(Kit.ring(0.05, 0.066, 0.02, 'y', 18), 0, 0.33, 0))); // prettier-ignore
    p.add('satin', put(Kit.lathe([[0, 0.33], [0.08, 0.33], [0.086, 0.35], [0.086, 0.47], [0.056, 0.49], [0.05, 0.56], [0, 0.56]], 22))); // prettier-ignore
    p.add('black', put(Kit.ring(0.05, 0.075, 0.09, 'y', 20).translate(0, 0.53, 0)));
    // The plug points down, away from the manifold
    const [x, y] = onInjector(0.5, z);
    p.add('black', Kit.aim(Kit.box(0.11, 0.15, 0.1, 0.012), [x + 0.02, y - 0.12, z], [0.3, -0.95, 0]));
    p.add('rubber', put(Kit.at(Kit.torus(0.05, 0.012, 'y', 20, 6), 0, 0.63, 0)));
    p.add('steel', put(Kit.at(Kit.cyl(0.042, 0.14, 'y', 16), 0, 0.62, 0)));
    p.anchors.push(onInjector(0.4, z));
  }
}

/** Forged tube of stainless steel with a cup for each injector. */
export function rail(p: Part): void {
  p.add('polish', Kit.at(Kit.cyl(0.082, 3.02, 'z', 28, 0.02), RAIL_X, RAIL_Y, 0));
  for (const z of dims.bores) {
    p.add('polish', Kit.aim(Kit.lathe([[0.052, 0.58], [0.078, 0.58], [0.078, 0.7], [0.052, 0.7], [0.052, 0.58]], 22), onInjector(0, z), INJECTOR_AXIS)); // prettier-ignore
    // Arm and screw that press the rail onto the head
    p.add('polish', Kit.at(Kit.box(0.34, 0.07, 0.1, 0.014), RAIL_X - 0.13, RAIL_Y + 0.06, z + 0.24, 0, 0, 0.1));
    p.add('polish', Kit.at(Kit.cyl(0.05, 0.12, 'x', 14), RAIL_X - 0.28, RAIL_Y + 0.03, z + 0.24));
    p.add('zinc', Kit.boltAt(0.036, 0.05, RAIL_X - 0.22, RAIL_Y + 0.03, z + 0.24, 0, 0, -Math.PI / 2));
  }
  p.add('zinc', Kit.at(Kit.hex(0.07, 0.06, 'z'), RAIL_X, RAIL_Y, 1.53), Kit.at(Kit.hex(0.06, 0.09, 'z'), RAIL_X, RAIL_Y, -1.54)); // prettier-ignore
  p.anchors.push([RAIL_X, RAIL_Y, 0.8], [RAIL_X, RAIL_Y, -0.8]);
}

/** Pump with one plunger. Four lobes of the exhaust camshaft drive it through a tappet with a roller. */
export function hppump(p: Part): void {
  const [x, y, z] = HP_PUMP;
  const put = (g: Geometry) => Kit.at(g, x, y, z);
  p.add('satin', put(Kit.lathe([[0, -0.14], [0.15, -0.14], [0.155, -0.08], [0.19, -0.06], [0.195, 0.12], [0.18, 0.14], [0, 0.14]], 40))); // prettier-ignore
  p.add(
    'steel',
    put(
      Kit.lathe(
        [
          [0, 0.14],
          [0.185, 0.13],
          [0.19, 0.17],
          [0.175, 0.22],
          [0.12, 0.25],
          [0, 0.255],
        ],
        40,
      ),
    ),
  );
  p.add('forged', put(Kit.at(Kit.box(0.56, 0.05, 0.16, 0.012), 0, -0.15, 0)), put(Kit.at(Kit.cyl(0.2, 0.05, 'y', 32), 0, -0.15, 0))); // prettier-ignore
  for (const s of [-1, 1]) p.add('zinc', Kit.boltAt(0.036, 0.055, x + s * 0.235, y - 0.125, z));
  // Plunger, spring and tappet, down to the cam
  p.add('satin', put(Kit.at(Kit.coil(0.09, 0.013, 0.16, 4, 38, 6), 0, -0.36, 0)), put(Kit.at(Kit.cyl(0.03, 0.2, 'y', 14), 0, -0.25, 0))); // prettier-ignore
  p.add('steel', put(Kit.at(Kit.cyl(0.036, 0.09, 'z', 18), 0, -0.383, 0)));
  // Metering valve with its plug, the inlet, and the fitting for the high-pressure line
  p.add('zinc', put(Kit.at(Kit.cyl(0.085, 0.2, 'x', 24), -0.26, 0.03, 0)));
  p.add('black', put(Kit.at(Kit.cyl(0.08, 0.06, 'x', 22), -0.38, 0.03, 0)));
  p.add('zinc', put(Kit.at(Kit.hex(0.05, 0.1, 'z'), 0, 0.04, -0.23)), put(Kit.at(Kit.cyl(0.034, 0.12, 'z', 14), 0, 0.04, -0.32)), put(Kit.at(Kit.hex(0.058, 0.1, 'x'), 0.23, 0, 0))); // prettier-ignore
  p.anchors.push([x, y + 0.2, z]);
}

/** Steel line from the pump to the rail. It is bent once and used once. */
export function hpline(p: Part): void {
  const [x, y, z] = HP_PUMP;
  const way: Vec3[] = [[x + 0.27, y, z], [x + 0.36, y + 0.01, z], [-0.2, y + 0.02, z - 0.02], [0.02, 4.1, z - 0.02], [0.3, 4.13, z + 0.02], [0.74, 4.12, z + 0.1], [0.98, 4.02, z + 0.1], [1.12, 3.72, -0.7], [1.15, 3.36, -0.78], [1.1, 3.05, -0.82], [1.05, 2.6, -0.82], [RAIL_X, RAIL_Y + 0.14, -0.82], [RAIL_X, RAIL_Y + 0.06, -0.82]]; // prettier-ignore
  p.add('satin', Kit.tube(way, 0.03, 120, 10));
  p.add('zinc', Kit.at(Kit.hex(0.062, 0.09, 'x'), x + 0.28, y, z), Kit.at(Kit.hex(0.062, 0.09), RAIL_X, RAIL_Y + 0.13, -0.82)); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.09, 0.06, 0.06, 0.01), 0.3, 4.1, z + 0.02), Kit.at(Kit.box(0.04, 0.14, 0.04, 0.006), 0.3, BREATHER.y + 0.27, z + 0.02)); // prettier-ignore
  p.anchors.push([0.5, 4.12, z]);
}

/** Valve and lines that lead fuel vapor from the charcoal canister to the plenum, or in front of the turbocharger. */
export function purge(p: Part): void {
  const [x, y, z] = PURGE;
  p.add('black', Kit.at(Kit.cyl(0.1, 0.24, 'z', 24), x, y, z), Kit.at(Kit.box(0.13, 0.12, 0.12, 0.012), x, y + 0.12, z)); // prettier-ignore
  for (const dz of [-0.17, 0.17]) p.add('black', Kit.at(Kit.cyl(0.036, 0.12, 'z', 14), x, y, z + dz));
  p.add('forged', Kit.at(Kit.box(0.03, 0.2, 0.1, 0.006), x + 0.04, y - 0.14, z));
  p.add('plastic', Kit.tube([[x, y, z - 0.2], [x, y, z - 0.32], [x + 0.08, y - 0.02, z - 0.44], [PLENUM.x - 0.22, PLENUM.y + 0.3, z - 0.46]], 0.034, 18, 10)); // prettier-ignore
  p.add('plastic', Kit.tube([[x, y, z + 0.2], [x, y, z + 0.5], [x + 0.03, y + 0.02, z + 0.86], [x + 0.06, y + 0.14, z + 1.0], [x - 0.02, y + 0.3, z + 1.16]], 0.034, 24, 10)); // prettier-ignore
  p.add('yellow', Kit.at(Kit.ring(0.034, 0.05, 0.05, 'z', 16), x, y, z + 0.3));
  // Over the engine to the intake pipe with its nozzle
  p.add('plastic', Kit.tube([[x, y, z - 0.24], [x - 0.02, y + 0.2, z - 0.32], [1.0, 3.96, 0.2], [0.7, 4.0, 0.15], [0.2, 4.02, 0.2], [-0.5, 4.02, 0.14], [-1.02, 4.08, -0.2], [-1.22, 4.12, -0.74], [-1.34, 4.1, -1.36], [-1.42, 4.08, -1.5]], 0.03, 90, 9)); // prettier-ignore
  p.anchors.push([x, y, z]);
}
