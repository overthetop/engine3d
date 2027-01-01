/* What sits in the chamber of the bearing shield: position sensor, temperature sensor, terminals and their wires. */
import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { PROBE, SHIELD, TERMINAL_Z, TERMINALS } from '../layout';
import { type ElectricMoving, turning } from '../moving';

const Z = 1.44;
const WALL = SHIELD.chamberZ[0];
const COILS = 16;

/** Sender wheel: a wavy disc on the end of the shaft. */
export function senderwheel(p: Part, moving: ElectricMoving): void {
  // One wave for each pair of poles, so that the signal repeats together with the current
  const wave = Kit.poly(
    Array.from({ length: 96 }, (_, i): Vec2 => {
      const a = (i / 96) * Math.PI * 2;
      const r = 0.25 + 0.016 * Math.cos(dims.polePairs * a);
      return [Math.cos(a) * r, Math.sin(a) * r];
    }),
  );
  Kit.hole(wave, 0, 0, 0.141);
  const group = turning(moving, 'rotor', p.addGroup());
  p.mesh('satin', [Kit.at(Kit.ext(wave, 0.06, { bevel: 0.003 }), 0, 0, Z)], group);
  for (const [x, y] of Kit.circle(6, 0.19)) p.mesh('dark', [Kit.at(Kit.cyl(0.01, 0.062, 'z', 10, 0), x, y, Z)], group);
  p.anchors.push([0.2, 0, Z + 0.03]);
}

/** Rotor position sensor G713: a ring of small coils with its electronics. */
export function resolver(p: Part): void {
  p.add('plastic', Kit.at(Kit.ring(0.36, 0.44, 0.1, 'z', 64, 0.01), 0, 0, Z));
  for (let i = 0; i < COILS; i++) {
    const around = (g: BufferGeometry) => g.rotateZ((i / COILS) * Math.PI * 2);
    p.add('satin', around(Kit.at(Kit.box(0.085, 0.045, 0.05, 0.003), 0.322, 0, Z)));
    p.add('copperwire', around(Kit.at(Kit.box(0.055, 0.075, 0.085, 0.008), 0.335, 0, Z)));
  }
  // Housing of the electronics, with the contacts of its plug
  p.add('plastic', Kit.at(Kit.box(0.3, 0.2, 0.1, 0.02), 0.2, 0.47, Z, 0, 0, -0.4));
  for (let i = 0; i < 6; i++)
    p.add('deck', Kit.at(Kit.box(0.016, 0.07, 0.012, 0.002), 0.13 + i * 0.033, 0.53 - i * 0.014, Z + 0.054, 0, 0, -0.4)); // prettier-ignore
  for (const [x, y] of Kit.circle(3, 0.47, 0.35)) {
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.03, 'z', 18), x, y, Z), Kit.at(Kit.cyl(0.03, Z - WALL, 'z', 14), x, y, (Z + WALL) / 2)); // prettier-ignore
    p.add('zinc', Kit.boltsOn([[x, y]], Z + 0.015, 1, 0.022));
  }
  p.anchors.push([0, 0.42, Z + 0.05], [0.2, 0.47, Z + 0.05]);
}

/** Winding temperature sensor G712: its probe lies between two bars of the winding. */
export function tempsensor(p: Part): void {
  const [x, y] = PROBE;
  p.add('plastic', Kit.at(Kit.box(0.24, 0.12, 0.06, 0.016), x, y, 1.4, 0, 0, 2.25));
  p.add('zinc', Kit.boltsOn([[x + 0.05, y - 0.06]], 1.43, 1, 0.02));
  p.add('satin', Kit.at(Kit.cyl(0.045, 0.06, 'z', 18), x, y, 1.345));
  p.add('black', Kit.tube([[x, y, 1.35], [x, y, 1.25], [x - 0.06, y - 0.04, 1.212], [-0.68, -0.5, 1.212], [-0.75, -0.55, 1.18]], 0.014, 28, 6)); // prettier-ignore
  p.add('bronze', Kit.at(Kit.cyl(0.02, 0.14, 'z', 12, 0.006), -0.75, -0.55, 1.12));
  p.anchors.push([x, y, 1.43], [-0.75, -0.55, 1.1]);
}

/** Black block with the three screws that join inverter and windings. */
export function terminals(p: Part): void {
  const outline = Kit.hull(
    TERMINALS.map(([x, y]): Vec3 => [x, y, 0.1]),
    0,
    24,
  );
  const base = TERMINAL_Z - 0.05;
  p.add('black', Kit.at(Kit.ext(Kit.poly(outline), 0.035, { bevel: 0.006 }), 0, 0, WALL + 0.018));
  for (const [x, y] of TERMINALS) {
    p.add('black', Kit.at(Kit.cyl(0.085, base - WALL, 'z', 24), x, y, (base + WALL) / 2));
    p.add('brass', Kit.at(Kit.ring(0.03, 0.055, 0.03, 'z', 18), x, y, base + 0.015));
  }
  p.add('zinc', Kit.boltsOn(TERMINALS, TERMINAL_Z + 0.072, 1, 0.05));
  p.anchors.push([...TERMINALS[1], TERMINAL_Z + 0.13]);
}

/** Small wires of both sensors, and the plug through which they leave. */
export function sensorloom(p: Part): void {
  const plug: Vec3 = [0.28, 0.89, 1.55];
  p.add('black', Kit.at(Kit.box(0.2, 0.2, 0.17, 0.016), ...plug), Kit.at(Kit.box(0.21, 0.04, 0.2, 0.01), plug[0], plug[1] - 0.07, plug[2])); // prettier-ignore
  p.add('red', Kit.at(Kit.box(0.07, 0.08, 0.02, 0.004), plug[0], plug[1] + 0.01, plug[2] + 0.09));
  p.add('black', Kit.at(Kit.cyl(0.075, 0.1, 'y', 20), plug[0], 1.07, plug[2]));
  const colors = ['yellow', 'red', 'wireGreen', 'filter', 'wireBrown', 'wireGray'] as const;
  colors.forEach((color, i) => {
    const shift = i * 0.022;
    const start: Vec3 = [0.14 + i * 0.033, 0.56 - i * 0.014, Z + 0.07];
    p.add(color, Kit.tube([start, [0.18 + shift, 0.68, 1.55], [0.21 + shift, 0.74, 1.58], [0.23 + shift, 0.8, 1.56]], 0.009, 20, 6)); // prettier-ignore
  });
  // The two wires of the temperature sensor follow the ring of coils
  for (const r of [0.45, 0.47]) {
    const way = Array.from({ length: 9 }, (_, i): Vec3 => {
      const a = 3.75 - (i / 8) * 2.35;
      return [Math.cos(a) * r, Math.sin(a) * r, Z + 0.065];
    });
    p.add('wireBrown', Kit.tube([...way, [0.16, 0.62, 1.56], [0.28, 0.8, 1.57]], 0.009, 48, 6));
  }
  p.anchors.push([plug[0], plug[1], plug[2] + 0.1], [-0.3, 0.35, Z + 0.07]);
}
