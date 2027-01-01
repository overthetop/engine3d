import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { COOLANT_PORTS, COOLER, OIL_PORTS, onCooler } from '../layout';

const PLATES = 13;
const PITCH = 0.024;
const { w, h, back, lean } = COOLER;
/** Outer face of the stack of plates. */
export const COOLER_FRONT = back + PLATES * PITCH + 0.02;

/** Stack of plates where the oil passes its heat to the coolant. */
export function heatexchanger(p: Part): void {
  const place = (g: ReturnType<typeof Kit.box>, z: number) => Kit.at(g, COOLER.x, COOLER.y, z, 0, 0, lean);
  for (let i = 0; i < PLATES; i++) {
    const z = back + 0.014 + (i + 0.5) * PITCH;
    p.add('polish', place(Kit.ext(Kit.rect(w, h, 0.1), PITCH - 0.006, { bevel: 0.005, curve: 5 }), z));
    p.add('alu', place(Kit.ext(Kit.rect(w - 0.03, h - 0.03, 0.09), 0.008, { bevel: 0, curve: 4 }), z - PITCH / 2));
  }
  p.add('polish', place(Kit.ext(Kit.rect(w - 0.02, h - 0.02, 0.09), 0.02, { bevel: 0.005, curve: 6 }), COOLER_FRONT - 0.01)); // prettier-ignore
  // Base plate with three ears for the bolts
  const base = Kit.poly(Kit.hull([[-0.3, 0.2, 0.1], [0.3, 0.2, 0.1], [-0.3, -0.2, 0.1], [0.3, -0.2, 0.1]])); // prettier-ignore
  p.add('alu', place(Kit.ext(base, 0.02, { bevel: 0.004 }), back + 0.01));
  for (const [u, v, a] of [
    [-0.47, 0.17, Math.PI],
    [-0.47, -0.12, Math.PI],
    [0.47, 0.2, 0],
  ] as const) {
    const ear = Kit.hole(Kit.poly(Kit.hull([[0, 0, 0.05], [-0.12, 0, 0.07]])), 0, 0, 0.028); // prettier-ignore
    p.add('alu', Kit.at(Kit.ext(ear, 0.03, { bevel: 0.005 }), ...onCooler(u, v), back + 0.02, 0, 0, lean + a));
    p.add('zinc', Kit.boltsOn([onCooler(u, v)], back + 0.035, 1, 0.03));
  }
  for (const [x, y] of COOLANT_PORTS) {
    p.add('alu', Kit.at(Kit.ring(0.05, 0.1, 0.03, 'z', 32), x, y, COOLER_FRONT + 0.015));
    p.add('polish', Kit.at(Kit.ring(0.05, 0.066, 0.2, 'z', 32), x, y, COOLER_FRONT + 0.1));
    p.add('polish', Kit.at(Kit.torus(0.066, 0.01, 'z', 32, 8), x, y, COOLER_FRONT + 0.15));
  }
  // Closed ends of the oil ports
  for (const [x, y] of OIL_PORTS) {
    p.add('alu', Kit.at(Kit.cyl(0.07, 0.03, 'z', 28), x, y, COOLER_FRONT + 0.012));
    p.add('dark', Kit.at(Kit.cyl(0.028, 0.004, 'z', 16, 0), x, y, COOLER_FRONT + 0.029));
  }
  p.anchors.push([...onCooler(0, 0.1), COOLER_FRONT]);
}

/** Rings that seal both oil ports against the gear housing. */
export function coolerseals(p: Part): void {
  for (const [x, y] of OIL_PORTS) p.add('rubber', Kit.at(Kit.torus(0.068, 0.011, 'z', 36, 8), x, y, back - 0.002));
  p.anchors.push([...OIL_PORTS[1], back]);
}
