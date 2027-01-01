import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, boltsAround, plate, slab } from '../shapes';

/** Front face of the cover at the control end. */
const FACE = 4.672;
/** Plate of the alarm panel, and the horn on it. */
const PLATE = [-0.29, 2.84] as const;
const HORN = [0.05, 2.92] as const;

/** Governor on the accessory drive: flyweights sense the speed, and an oil piston moves the control rods. */
export function governor(p: Part): void {
  const z = 4.87;
  p.add('case', Kit.at(slab(0.38, 0.04, 0.3, 0.008), 0, 1.02, z), Kit.at(slab(0.3, 0.24, 0.24, 0.024), 0, 1.16, z)); // prettier-ignore
  p.add('pan', Kit.at(Kit.lathe([[0, 0], [0.13, 0], [0.13, 0.03], [0.112, 0.045], [0.112, 0.24], [0.095, 0.29], [0.045, 0.32], [0, 0.325]], 32), 0, 1.28, z)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.033, 0.05, 'y', 12, 0), 0, 1.62, z), Kit.at(Kit.cyl(0.045, 0.03, 'z', 20), 0.06, 1.17, z + 0.13)); // prettier-ignore
  p.add('brass', Kit.at(Kit.cyl(0.026, 0.012, 'z', 12, 0), -0.08, 1.17, z + 0.125));
  p.add('bolt', ...bolts([-0.16, 0.16].flatMap((x) => [-0.12, 0.12].map((o): Vec3 => [x, 1.04, z + o])), [0, 1, 0], 0.015)); // prettier-ignore
  p.add('bolt', ...boltsAround(6, 0.12, [0, 1.31, z], 1, 0.01));
  // Output shaft, and the rod up to the lever of the control shaft
  p.add('steel', Kit.at(Kit.cyl(0.016, 0.12, 'x', 8, 0), 0.19, 1.21, z), Kit.at(Kit.cyl(0.012, 0.83, 'y', 8, 0), 0.24, 1.66, z + 0.09)); // prettier-ignore
  p.add('forged', Kit.at(slab(0.025, 0.04, 0.15, 0.005), 0.24, 1.225, z + 0.04), Kit.at(slab(0.18, 0.04, 0.03, 0.005), 0.17, 2.08, z + 0.09), Kit.at(slab(0.04, 0.045, 0.3, 0.005), 0.1, 2.08, z - 0.05)); // prettier-ignore
  p.anchors.push([0, 1.45, z + 0.11]);
}

/** Overspeed governor on the end of the right camshaft. It cuts the fuel if the engine runs away. */
export function overspeed(p: Part, moving: SubmarineMoving): void {
  const [x, y] = [dims.camX, dims.camY];
  p.add('case', Kit.at(Kit.lathe([[0.05, 0], [0.16, 0], [0.16, 0.03], [0.135, 0.04], [0.135, 0.13], [0.11, 0.16], [0, 0.17]], 30, 'z'), x, y, FACE + 0.036)); // prettier-ignore
  p.add('bolt', ...boltRing(6, 0.147, [x, y, FACE + 0.066], 1, 0.011));
  p.add('red', Kit.at(Kit.cyl(0.022, 0.035, 'z', 8, 0), x, y, FACE + 0.22));
  p.add('steel', Kit.at(Kit.cyl(0.012, 0.1, 'x', 8, 0), x - 0.16, y - 0.06, FACE + 0.1));
  p.add('forged', Kit.at(slab(0.03, 0.19, 0.02, 0.004), x - 0.2, y - 0.13, FACE + 0.1));
  const spin = turning(moving, p.addGroup(x, y), 'upper', 1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.03, 0.36, 'z', 12, 0), 0, 0, 4.56)], spin);
  // Weights on springs, hidden in the case
  p.mesh(
    'satin',
    [-1, 1].map((s) => Kit.at(slab(0.05, 0.08, 0.05, 0), s * 0.065, 0, FACE + 0.1)),
    spin,
  );
  p.anchors.push([x, y, FACE + 0.2]);
}

/** Starting lever with its quadrant, and the hand control of the fuel. */
export function controls(p: Part): void {
  const [x, y] = [0.36, 2.62];
  const sector = Kit.poly([[0, -0.05], ...Array.from({ length: 11 }, (_, i): Vec2 => [Math.cos(0.5 + i * 0.214) * 0.2, Math.sin(0.5 + i * 0.214) * 0.2])]); // prettier-ignore
  p.add('satin', Kit.at(Kit.ext(sector, 0.02, { bevel: 0.004 }), x, y, FACE + 0.045));
  p.add('case', Kit.at(Kit.cyl(0.06, 0.07, 'z', 22), x, y, FACE + 0.03));
  p.add('steel', Kit.at(Kit.cyl(0.02, 0.1, 'z', 8, 0), x, y, FACE + 0.1));
  p.add('forged', Kit.at(slab(0.03, 0.34, 0.016, 0.004), x + 0.04, y + 0.14, FACE + 0.1, 0, 0, -0.26));
  p.add('gloss', Kit.at(Kit.cyl(0.022, 0.1, 'y', 8, 0), x + 0.096, y + 0.35, FACE + 0.1, 0, 0, -0.26));
  p.add('zinc', Kit.at(Kit.hex(0.022, 0.02, 'z'), x, y, FACE + 0.155));
  for (let i = 0; i < 3; i++) p.add('dark', Kit.at(slab(0.004, 0.03, 0.002, 0), x + Math.cos(0.9 + i * 0.67) * 0.178, y + Math.sin(0.9 + i * 0.67) * 0.178, FACE + 0.056, 0, 0, 0.9 + i * 0.67 - Math.PI / 2)); // prettier-ignore
  plate(p, ['STOP   RUN   START'], [0.24, 0.035], [x, y - 0.1, FACE + 0.006], 0);
  p.anchors.push([x + 0.04, y + 0.15, FACE + 0.11]);
}

/** Board with the gauges for oil, water, air and exhaust, and the panel of the alarms beside it. */
export function gauges(p: Part): void {
  const [cx, cy] = [-0.16, 2.36];
  const z = 4.78;
  p.add('gloss', Kit.at(Kit.ext(Kit.rect(0.66, 0.46, 0.05), 0.03, { bevel: 0.006 }), cx, cy, z));
  for (const x of [-0.25, 0.25]) p.add('aluDark', Kit.at(slab(0.03, 0.05, 0.1, 0), cx + x, cy, z - 0.06));
  const places = [-0.21, 0, 0.21].flatMap((x) => [0.095, -0.105].map((y): Vec2 => [cx + x, cy + y]));
  places.forEach(([x, y], i) => {
    p.add('brass', Kit.at(Kit.lathe([[0.068, 0], [0.09, 0], [0.09, 0.03], [0.078, 0.036], [0.068, 0.03], [0.068, 0]], 28, 'z'), x, y, z + 0.013)); // prettier-ignore
    p.add('porcelain', Kit.at(Kit.cyl(0.07, 0.006, 'z', 24, 0), x, y, z + 0.024));
    p.add('dark', Kit.at(slab(0.006, 0.055, 0.003, 0).translate(0, 0.018, 0), x, y, z + 0.029, 0, 0, 0.7 - i * 0.35)); // prettier-ignore
    for (let k = 0; k < 7; k++) {
      const a = (k - 3) * 0.7 + Math.PI / 2;
      p.add('dark', Kit.at(slab(0.012, 0.004, 0.002, 0), x + Math.cos(a) * 0.058, y + Math.sin(a) * 0.058, z + 0.028, 0, 0, a)); // prettier-ignore
    }
    p.add('copper', Kit.tube([[x, y, z - 0.015], [x, y - 0.03, z - 0.06], [x * 0.9, 2.06, z - 0.06], [x * 0.5 - 0.08, 1.95, z - 0.07], [x * 0.5 - 0.08, 1.9, 4.66]], 0.007, 12, 5)); // prettier-ignore
  });
  plate(p, ['OIL     WATER     AIR'], [0.46, 0.032], [cx, cy + 0.207, z + 0.0165], 0);
  // Plate of the alarm panel with the plug to the boat and the horn
  p.add('gloss', Kit.at(Kit.ext(Kit.rect(0.92, 0.45, 0.04, ...PLATE), 0.02, { bevel: 0.004 }), 0, 0, z));
  p.add('aluDark', ...[-0.6, 0.02].map((x) => Kit.at(slab(0.03, 0.06, 0.1, 0), x, PLATE[1], z - 0.06)));
  p.add('red', Kit.at(Kit.lathe([[0, 0], [0.055, 0], [0.055, 0.05], [0.022, 0.06], [0.02, 0.085], [0.032, 0.115], [0.07, 0.15], [0.074, 0.148], [0.034, 0.108], [0, 0.1]], 22, 'z'), HORN[0], HORN[1], z + 0.01)); // prettier-ignore
  p.anchors.push([cx, cy, z + 0.03]);
}

/** Turning gear: a worm on a swinging bracket that meshes with the teeth of the coupling. */
export function barring(p: Part): void {
  const [y, z] = [0.1, -3.14];
  const x = 0.7;
  const worm = Kit.coil(0.075, 0.016, 0.24, 7, 84, 5);
  p.add('satin', Kit.at(worm, x, y - 0.12, z), Kit.at(Kit.cyl(0.062, 0.26, 'y', 20), x, y, z));
  p.add('steel', Kit.at(Kit.cyl(0.026, 0.6, 'y', 12, 0), x, y + 0.04, z), Kit.at(Kit.hex(0.04, 0.09), x, y + 0.38, z));
  // Bracket with its two bearings, the pivot and the locking bolt
  for (const o of [-0.17, 0.17]) p.add('case', Kit.at(Kit.ring(0.027, 0.06, 0.05, 'y', 20), x, y + o, z), Kit.at(slab(0.17, 0.045, 0.07, 0.008), x + 0.1, y + o, z)); // prettier-ignore
  p.add('case', Kit.at(slab(0.045, 0.42, 0.1, 0.01), x + 0.17, y, z), Kit.at(slab(0.06, 0.12, 0.2, 0.01), x + 0.17, y - 0.16, z + 0.083)); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.024, 0.3, 'z', 8, 0), x + 0.17, y - 0.19, z + 0.1));
  p.add('zinc', Kit.at(Kit.hex(0.032, 0.04, 'x'), x + 0.215, y + 0.1, z), Kit.at(Kit.hex(0.026, 0.05, 'z'), x + 0.17, y - 0.19, z - 0.07)); // prettier-ignore
  p.add('red', Kit.at(slab(0.014, 0.05, 0.13, 0), x + 0.2, y + 0.19, z));
  p.anchors.push([x, y + 0.1, z - 0.07]);
}
