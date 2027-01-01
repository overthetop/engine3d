import { Shape } from 'three';
import { RAD, wrap } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims, lower } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, boltsAround, onBothSides, slab } from '../shapes';

const { camX: X, camY: Y, camBase, lead } = dims;
const SHAFT = 0.042;

/** How far a lobe lifts its tappet, 0 to 1, a number of degrees from its tip. */
export function lobe(degrees: number): number {
  const d = Math.abs(wrap(degrees + 180, 360) - 180);
  return d < 38 ? Math.cos((d / 38) * (Math.PI / 2)) ** 2 : 0;
}

/** Angle of a camshaft from the tip of a cylinder's lobe pointing down, in degrees. */
export const camAngle = (phase: number, cylinder: number): number =>
  phase - lower.tdcOffset[cylinder] + dims.injectionDeg - lead / 2;

/** One camshaft on each side, in flanged sections, with a cam for the injection pump of every cylinder. */
export function camshafts(p: Part, moving: SubmarineMoving): void {
  onBothSides((side, bank) => {
    const g = turning(moving, p.addGroup(side * X, Y, 0, p.banks[bank]), 'upper', 1);
    const lobes = dims.cylinders.map((z, i) => {
      const outline = new Shape();
      // Steps are fine on the flanks, and coarse on the round back
      for (let a = 0; a < 360; a += a < 40 || a >= 320 ? 8 : 28) {
        const r = camBase + dims.camLift * lobe(a);
        // At phase 0 the shaft stands at -lead, and each lobe still has to turn to its own angle
        const at = (a - 90 + camAngle(0, i) + lead) * RAD;
        const point: Vec2 = [Math.cos(at) * r, Math.sin(at) * r];
        if (a) outline.lineTo(...point);
        else outline.moveTo(...point);
      }
      return Kit.at(Kit.ext(outline, 0.07, { bevel: 0, crease: 0.5 }), 0, 0, z);
    });
    p.mesh('lobe', lobes, g);
    p.mesh('steel', [Kit.at(Kit.cyl(SHAFT, 6.45, 'z', 18), 0, 0, 1.155)], g);
    p.mesh('satin', dims.mains.map((z) => Kit.at(Kit.cyl(0.062, 0.09, 'z', 14, 0), 0, 0, z)), g); // prettier-ignore
    // Flanges between the sections, matched by marks and held by fitted bolts
    for (const i of [2, 4, 6]) {
      const z = dims.cylinders[i] - 0.17;
      p.mesh('satin', [-0.012, 0.012].map((o) => Kit.at(Kit.cyl(0.085, 0.022, 'z', 20), 0, 0, z + o)), g); // prettier-ignore
      p.mesh('bolt', [...boltRing(6, 0.064, [0, 0, z + 0.023], 1, 0.011), ...boltRing(6, 0.064, [0, 0, z - 0.023], -1, 0.011)], g); // prettier-ignore
    }
    // Bearings in the bulkheads
    p.addBank(bank, 'alu', ...dims.mains.map((z) => Kit.at(Kit.ring(0.063, 0.108, 0.08, 'z', 12, 0), side * X, Y, z)));
    p.anchors.push([side * X, Y, dims.cylinders[1]], [side * X, Y, dims.cylinders[7]]);
  });
}

/** Tappet housings between the camshaft and the pumps, with their rollers and push rods. */
export function tappets(p: Part, moving: SubmarineMoving): void {
  onBothSides((s, bank) => {
    for (const z of dims.cylinders) {
      const at = (profile: Vec2[], seg = 12) => Kit.at(Kit.lathe(profile, seg), s * X, 0, z);
      p.addBank(bank, 'case', at([[0.05, 3.19], [0.05, 3.1], [0, 3.1]], 12), at([[0.095, 2.545], [0.095, 2.57], [0.064, 2.6], [0.055, 2.72], [0.055, 3.06], [0.074, 3.08], [0.074, 3.19], [0.05, 3.19]])); // prettier-ignore
      p.addBank(bank, 'zinc', ...boltsAround(4, 0.082, [s * X, 2.57, z], 1, 0.011));
      // Drain for the oil that leaks past the push rod
      p.addBank(bank, 'copper', Kit.tube([[s * (X - 0.05), 2.66, z], [s * (X - 0.1), 2.63, z], [s * (X - 0.11), 2.55, z]], 0.008, 4, 4)); // prettier-ignore
    }
    p.anchors.push([s * (X + 0.05), 2.9, dims.cylinders[1]], [s * (X + 0.05), 2.9, dims.cylinders[7]]);
  });
  // The origin is where the cam touches the roller
  moving.tappets = p.instanced(
    {
      steel: [
        Kit.at(Kit.cyl(0.034, 0.04, 'z', 10, 0), 0, -0.034, 0),
        Kit.at(Kit.cyl(0.02, 0.5, 'y', 6, 0), 0, -0.36, 0),
      ],
      satin: [
        Kit.at(Kit.cyl(0.048, 0.09, 'y', 10, 0), 0, -0.115, 0),
        ...[-1, 1].map((o) => Kit.at(slab(0.05, 0.06, 0.014, 0), 0, -0.05, o * 0.03)),
      ],
      bolt: [Kit.at(Kit.cyl(0.011, 0.08, 'z', 6, 0), 0, -0.034, 0)],
    },
    dims.cylinders.length * 2,
  );
}

const NECK = 2.47;
/** Injection pumps under the deck: one for each nozzle, twenty in all. */
export function pumps(p: Part): void {
  onBothSides((s, bank) => {
    const add = (...args: Parameters<Part['add']>) => p.addBank(bank, ...args);
    for (const z of dims.cylinders) {
      const at = (profile: Vec2[], seg = 12) => Kit.at(Kit.lathe(profile, seg), s * X, 0, z);
      add('satin', at([[0, 2.19], [0.03, 2.19], [0.03, 2.23], [0.056, 2.24], [0.056, 2.33], [0.064, 2.345], [0.064, NECK], [0.1, 2.475], [0.1, 2.498], [0, 2.498]])); // prettier-ignore
      add('zinc', ...bolts([[-0.07, 0.055], [0.07, 0.055], [-0.07, -0.055], [0.07, -0.055]].map(([a, b]): Vec3 => [s * X + a, 2.474, z + b]), [0, -1, 0], 0.013)); // prettier-ignore
      // Window on the plunger spring, and the toothed rack with its collar
      add('dark', Kit.at(slab(0.012, 0.08, 0.06, 0), s * (X + 0.06), 2.41, z));
      add('steel', Kit.at(Kit.cyl(0.011, 0.2, 'x', 6, 0), s * (X - 0.06), 2.285, z + 0.03));
      add('brass', Kit.at(Kit.cyl(0.018, 0.025, 'x', 8, 0), s * (X - 0.125), 2.285, z + 0.03));
      add('zinc', Kit.at(Kit.hex(0.028, 0.035), s * X, 2.18, z));
      // Inlet from the supply pipe
      add('brass', Kit.at(Kit.cyl(0.018, 0.07, 'x', 7, 0), s * (X + 0.08), 2.3, z));
    }
    // Shims that set the height of each pump
    add('brass', ...dims.cylinders.map((z) => Kit.at(Kit.ring(0.066, 0.097, 0.006, 'y', 10, 0), s * X, 2.5, z)));
    p.anchors.push([s * (X + 0.06), 2.4, dims.cylinders[1]], [s * (X + 0.06), 2.4, dims.cylinders[7]]);
  });
}

/** Thick-walled pipes from the pumps to the nozzles, as short and as equal as possible. */
export function pipes(p: Part): void {
  onBothSides((s, bank) => {
    for (const z of dims.cylinders) {
      p.addBank(bank, 'steel', Kit.tube([[s * X, 2.17, z], [s * X, 2.1, z], [s * (X - 0.012), 2.055, z], [s * (X - 0.05), 2.04, z], [s * 0.47, 2.04, z]], 0.015, 10, 6)); // prettier-ignore
      p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.024, 0.035), s * X, 2.145, z), Kit.at(Kit.hex(0.024, 0.035, 'x'), s * 0.478, 2.04, z)); // prettier-ignore
    }
    p.anchors.push([s * X, 2.06, dims.cylinders[1]], [s * X, 2.06, dims.cylinders[7]]);
  });
}

/** Nozzles in their adapters, each with the nut that sets the stop of its needle. */
export function injectors(p: Part): void {
  onBothSides((s, bank) => {
    for (const z of dims.cylinders) {
      const outward = (profile: Vec2[], seg: number) => Kit.aim(Kit.lathe(profile, seg), [s * 0.204, dims.injectorY, z], [s, 0, 0]); // prettier-ignore
      p.addBank(
        bank,
        'steel',
        outward(
          [
            [0, 0],
            [0.006, 0.002],
            [0.012, 0.012],
            [0.017, 0.02],
            [0.017, 0.16],
          ],
          10,
        ),
      );
      p.addBank(bank, 'satin', outward([[0.02, 0.172], [0.052, 0.173], [0.052, 0.19], [0.034, 0.194], [0.034, 0.23], [0.02, 0.236], [0.02, 0.262], [0, 0.262]], 10)); // prettier-ignore
      p.addBank(bank, 'brass', Kit.at(Kit.hex(0.036, 0.024, 'x'), s * 0.412, dims.injectorY, z));
      p.addBank(bank, 'copper', Kit.tube([[s * 0.42, 2.01, z], [s * 0.425, 1.97, z + 0.01], [s * 0.44, 1.95, z + 0.05]], 0.006, 5, 5)); // prettier-ignore
    }
    p.addBank(bank, 'copper', Kit.at(Kit.cyl(0.011, 5.6, 'z', 8, 0), s * 0.44, 1.945, 1.03));
    p.anchors.push([s * 0.44, 2.04, dims.cylinders[1]], [s * 0.44, 2.04, dims.cylinders[7]]);
  });
}

/** Control rods along both rows of pumps, and the shaft across that ties them together. */
export function racks(p: Part): void {
  const y = 2.285;
  const [front, rear] = [4.34, dims.cylinders[9] - 0.1];
  onBothSides((s) => {
    const x = s * (X - 0.145);
    p.add('steel', Kit.at(Kit.cyl(0.013, front - rear, 'z', 8, 0), x, y + 0.035, (front + rear) / 2));
    for (const z of dims.cylinders) {
      p.add('forged', Kit.at(slab(0.022, 0.075, 0.022, 0), x, y + 0.01, z + 0.03));
      p.add('satin', Kit.at(Kit.cyl(0.021, 0.03, 'z', 8, 0), x, y + 0.035, z + 0.06));
    }
    for (const z of [3.44, 0.4, -1.43]) p.add('satin', Kit.at(slab(0.05, 0.04, 0.03, 0), x, y + 0.035, z));
    p.add('forged', Kit.at(slab(0.02, 0.22, 0.05, 0.006), x, y - 0.06, front - 0.02));
  });
  p.add('steel', Kit.at(Kit.cyl(0.022, 1.0, 'x', 8, 0), 0, y - 0.15, front - 0.02));
  for (const x of [-0.25, 0.25]) p.add('forged', Kit.at(slab(0.05, 0.1, 0.2, 0.008), x, y - 0.15, front - 0.1));
  p.add('forged', Kit.at(slab(0.03, 0.05, 0.3, 0.006), 0.1, y - 0.15, front + 0.13));
  p.anchors.push([X - 0.145, y + 0.04, dims.cylinders[1]], [0.145 - X, y + 0.04, dims.cylinders[7]]);
}

/** Supply pipes that bring filtered fuel to every pump. */
export function fuelrail(p: Part): void {
  const x = X + 0.14;
  onBothSides((s) => {
    p.add('copper', Kit.at(Kit.cyl(0.022, 6.1, 'z', 8, 0), s * x, 2.3, 1.28));
    for (const z of dims.cylinders) p.add('brass', Kit.at(Kit.cyl(0.032, 0.04, 'z', 10, 0), s * x, 2.3, z), Kit.at(Kit.hex(0.02, 0.03, 'x'), s * (x + 0.04), 2.3, z)); // prettier-ignore
    for (const z of dims.mains.slice(1, 11)) p.add('satin', Kit.at(slab(0.14, 0.03, 0.016, 0), s * (x + 0.055), 2.27, z)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.03, 0.04, 'z'), s * x, 2.3, -1.78));
  });
  p.add('copper', Kit.tube([[-x, 2.3, 4.32], [-x + 0.03, 2.3, 4.39], [-x + 0.1, 2.3, 4.42], [0, 2.3, 4.43], [x - 0.1, 2.3, 4.42], [x - 0.03, 2.3, 4.39], [x, 2.3, 4.32]], 0.02, 30, 10)); // prettier-ignore
  p.anchors.push([x, 2.3, dims.mains[2]], [-x, 2.3, dims.mains[7]]);
}
