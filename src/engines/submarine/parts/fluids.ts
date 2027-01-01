import { type BufferGeometry, Matrix4, Vector3 } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Finish } from '../../../modeling/finishes';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { dims, shafts } from '../dims';
import { type SubmarineMoving, turning } from '../moving';
import { boltsFacing, boltRing, bolts, boltsAround, edge, slab } from '../shapes';
import { pumpPinion } from './accessory';

const BODY_Z = 5.24;
const RATIO = dims.driveGear.teeth / dims.pumpGear.teeth;

/** The scroll of a pump, with its shaft along Z and its outlet pointing up on the outer side. */
function scroll(side: 1 | -1): BufferGeometry {
  const upright = new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(1, 0, 0), new Vector3(0, 1, 0));
  const g = Kit.volute(0.12, 0.05, 0.095, 0.16, 28, 11).applyMatrix4(upright);
  return side === 1 ? g : g.rotateY(Math.PI);
}

/** Centrifugal pump on the accessory drive, with its gear, suction bend and outlet flange. */
function pump(p: Part, moving: SubmarineMoving, side: 1 | -1, body: Finish): void {
  const [x, y] = side === 1 ? shafts.fresh : shafts.sea;
  const at = (g: BufferGeometry, z: number, dx = 0, dy = 0) => Kit.at(g, x + dx, y + dy, z);
  p.add(body, at(scroll(side), BODY_Z));
  p.add(body, at(Kit.lathe([[0, -0.08], [0.19, -0.08], [0.21, -0.06], [0.21, 0.06], [0.18, 0.085], [0.11, 0.095], [0.09, 0.13], [0.09, 0.2], [0, 0.2]], 32, 'z'), BODY_Z)); // prettier-ignore
  p.add('case', at(Kit.lathe([[0.06, 0], [0.145, 0], [0.145, 0.025], [0.1, 0.04], [0.09, 0.1], [0.15, 0.13], [0.06, 0.13], [0.06, 0]], 28, 'z'), 5.036)); // prettier-ignore
  p.add('bolt', ...boltRing(6, 0.125, [x, y, 5.06], 1, 0.013), ...boltRing(10, 0.19, [x, y, BODY_Z + 0.066], 1, 0.013));
  // Suction bend from below
  const bend: Vec3[] = [[x, y, BODY_Z + 0.19], [x, y, BODY_Z + 0.27], [x, y - 0.06, BODY_Z + 0.35], [x, y - 0.18, BODY_Z + 0.37], [x, y - 0.32, BODY_Z + 0.37]]; // prettier-ignore
  p.add(body, Kit.tube(bend, 0.078, 14, 13));
  p.add('satin', at(Kit.ring(0.06, 0.135, 0.025, 'z', 26), BODY_Z + 0.205), at(Kit.ring(0.055, 0.13, 0.03, 'y', 26), BODY_Z + 0.37, 0, -0.32)); // prettier-ignore
  p.add('bolt', ...boltRing(6, 0.108, [x, y, BODY_Z + 0.217], 1, 0.012));
  const outlet = 0.12 + 0.095 * 0.85;
  p.add('satin', at(Kit.ring(0.06, 0.14, 0.03, 'y', 26), BODY_Z, side * outlet, 0.17));
  p.add('bolt', ...boltsAround(6, 0.118, [x + side * outlet, y + 0.185, BODY_Z], 1, 0.012));
  // Drain cock
  p.add('brass', at(Kit.cyl(0.016, 0.06, 'y', 8, 0), BODY_Z, 0, -0.225), at(slab(0.07, 0.014, 0.014, 0), BODY_Z, 0, -0.26)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), 'lower', RATIO);
  p.mesh('satin', [pumpPinion([x, y])], spin);
  p.mesh('steel', [Kit.at(Kit.cyl(0.04, 0.46, 'z', 18), 0, 0, 4.92)], spin);
  p.anchors.push([x, y, BODY_Z + 0.1]);
}

/** Outlet pipe of a pump, from its flange to where it leaves. */
const outletOf = (side: 1 | -1): Vec3 => [side * (0.4546 + 0.2008), -0.3183 + 0.19, BODY_Z];

/** Fresh water pump on +X. Its pipe leads to the cooled elbow of the exhaust manifold. */
export function freshpump(p: Part, moving: SubmarineMoving): void {
  pump(p, moving, 1, 'enamel');
  const [x, y, z] = outletOf(1);
  p.add('enamel', Kit.tube([[x, y, z], [x, y + 0.2, z], [x + 0.06, y + 0.42, z - 0.01], [x + 0.28, y + 0.56, z - 0.1], [x + 0.46, y + 0.66, z - 0.36], [x + 0.53, y + 0.8, z - 0.72], [x + 0.545, y + 1.0, z - 0.86], [x + 0.545, y + 1.28, z - 0.87]], 0.07, 30, 13)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.055, 0.12, 0.03, 'y', 26), x + 0.545, y + 1.265, z - 0.87));
  p.add('bolt', ...boltsAround(6, 0.1, [x + 0.545, y + 1.25, z - 0.87], -1, 0.012));
}

/** Sea water pump on -X, in bronze. It feeds the coolers, which stand apart from the engine. */
export function seapump(p: Part, moving: SubmarineMoving): void {
  pump(p, moving, -1, 'bronze');
  const [x, y, z] = outletOf(-1);
  p.add('bronze', Kit.tube([[x, y, z], [x, y + 0.08, z], [x - 0.04, y + 0.17, z], [x - 0.14, y + 0.22, z], [x - 0.3, y + 0.22, z]], 0.07, 20, 16)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.055, 0.13, 0.03, 'x', 26), x - 0.3, y + 0.22, z));
}

/** Gear pump for the lubricating oil, on top of the accessory drive. */
export function oilpump(p: Part, moving: SubmarineMoving): void {
  const [x, y] = shafts.oil;
  const body = (w: number, h: number, depth: number, z: number) => Kit.at(Kit.ext(Kit.rect(w, h, 0.15), depth, { bevel: 0.01, curve: 8 }), x, y + 0.02, z); // prettier-ignore
  p.add('case', Kit.at(Kit.ring(0.06, 0.15, 0.05, 'z', 32), x, y, 5.06));
  p.add('bolt', ...boltRing(8, 0.155, [x, y, 5.04], 1, 0.013));
  p.add('enamel', body(0.44, 0.34, 0.05, 5.11), body(0.38, 0.29, 0.26, 5.25), body(0.44, 0.34, 0.05, 5.4));
  p.add('bolt', ...bolts(edge(0.39, 0.29, 0.12, 0.13, x, y + 0.02).map(([a, b]): Vec3 => [a, b, 5.425]), [0, 0, 1], 0.014)); // prettier-ignore
  p.add('enamel', Kit.at(Kit.lathe([[0, 0], [0.09, 0], [0.09, 0.03], [0.06, 0.05], [0, 0.055]], 26, 'z'), x - 0.07, y + 0.02, 5.42)); // prettier-ignore
  // Suction from below, pressure on the left, and the relief valve on the right
  p.add('satin', Kit.at(Kit.ring(0.06, 0.13, 0.03, 'y', 26), 0.06, 0.331, 5.32), Kit.at(Kit.ring(0.05, 0.11, 0.03, 'x', 26), x - 0.215, y + 0.03, 5.26)); // prettier-ignore
  p.add('enamel', Kit.at(Kit.cyl(0.075, 0.1, 'y', 20, 0), 0.06, 0.39, 5.32));
  p.add('brass', Kit.at(Kit.cyl(0.04, 0.12, 'x', 20), x + 0.24, y + 0.06, 5.26), Kit.at(Kit.hex(0.036, 0.035, 'x'), x + 0.31, y + 0.06, 5.26)); // prettier-ignore
  const spin = turning(moving, p.addGroup(x, y), 'lower', RATIO);
  p.mesh(
    'steel',
    [Kit.at(Kit.cyl(0.036, 0.3, 'z', 12, 0), 0, 0, 5.05), Kit.at(Kit.cyl(0.058, 0.06, 'z', 18), 0, 0, 4.97)],
    spin,
  );
  p.anchors.push([x, y + 0.15, 5.42]);
}

/** Strainer between the oil pump and the engine, with the pipes on both sides of it. */
export function strainer(p: Part): void {
  const [x, z] = [-1.1, 5.04];
  p.add('enamel', Kit.at(Kit.lathe([[0, -0.3], [0.1, -0.3], [0.13, -0.27], [0.13, 0.42], [0.17, 0.43], [0.17, 0.46], [0, 0.46]], 32), x, 0, z)); // prettier-ignore
  p.add(
    'enamel',
    Kit.at(
      Kit.lathe(
        [
          [0, 0.462],
          [0.17, 0.462],
          [0.17, 0.49],
          [0.1, 0.53],
          [0, 0.54],
        ],
        32,
      ),
      x,
      0,
      z,
    ),
  );
  p.add('bolt', ...boltsAround(8, 0.15, [x, 0.488, z], 1, 0.014));
  p.add('zinc', Kit.at(Kit.hex(0.032, 0.05), x, 0.555, z), Kit.at(Kit.hex(0.028, 0.04), x, -0.31, z));
  p.add('enamel', Kit.tube([[-0.23, 0.585, 5.26], [-0.32, 0.585, 5.27], [-0.5, 0.66, 5.36], [-0.72, 0.6, 5.38], [-0.9, 0.4, 5.28], [-0.97, 0.3, 5.14], [-0.99, 0.27, 5.1]], 0.052, 34, 14)); // prettier-ignore
  p.add('enamel', Kit.tube([[x, 0.1, z - 0.1], [x, 0.12, z - 0.22], [x + 0.01, 0.3, z - 0.44], [x + 0.03, 0.5, z - 0.6], [x + 0.08, 0.6, z - 0.64], [-0.93, 0.6, z - 0.64]], 0.052, 26, 14)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.04, 0.1, 0.03, 'x', 24), -0.935, 0.6, z - 0.64, 0, 0, -0.16));
  p.add('enamel', Kit.at(slab(0.24, 0.05, 0.16, 0.01), x + 0.2, -0.2, z - 0.06), Kit.at(slab(0.04, 0.2, 0.16, 0.01), x + 0.31, -0.2, z - 0.06)); // prettier-ignore
  p.label('LUBE OIL', 0.17, 0.05, [x, 0.22, z + 0.1315, 0, 0, 0], { color: '#1b1e22', background: '#d8c44a', metalness: 0 }); // prettier-ignore
  p.anchors.push([x, 0.1, z + 0.13]);
}

/** Lower oil header with a pipe to every main bearing, and the riser that feeds the upper one. */
export function lowerheader(p: Part): void {
  const [x, y] = [-0.6, 0.87];
  const length = 4.42 + 2.12;
  p.add('copper', Kit.at(Kit.cyl(0.05, length, 'z', 16), x, y, 4.42 - length / 2));
  for (const z of [...dims.mains, dims.rearMain + 0.02]) {
    const o = z + 0.055;
    const from = z > -2.1 ? z : -2.12;
    p.add('copper', Kit.tube([[x, y - 0.04, from + 0.055], [x + 0.03, y - (z < -2.1 ? 0.24 : 0.14), z < -2.1 ? -2.2 : o], [x + 0.18, y - 0.25, o], [-0.16, 0.5, o], [-0.03, 0.42, o], [0, 0.33, o], [0, 0.24, o]], 0.018, 16, 6)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.03, 0.04), 0, 0.25, o));
  }
  p.add('copper', Kit.tube([[x, y, 4.36], [x - 0.06, y - 0.04, 4.4], [x - 0.2, 0.62, 4.4], [x - 0.3, 0.6, 4.4]], 0.045, 14, 12)); // prettier-ignore
  p.add('copper', Kit.tube([[x, y, -2.1], [x, y + 0.1, -2.12], [x, 1.4, -2.125], [x, 2.6, -2.125], [x, 3.7, -2.125], [x - 0.01, 3.84, -2.11], [x - 0.03, 3.9, -2.0]], 0.036, 30, 10)); // prettier-ignore
  p.anchors.push([x, y, dims.cylinders[1]], [x, y, dims.cylinders[7]], [x, 2.2, -2.12]);
}

/** Upper oil header beside the bearing caps, with pipes over each cap and to the camshaft bearings. */
export function upperheader(p: Part): void {
  const [x, y] = [-0.63, 3.9];
  p.add('copper', Kit.at(Kit.cyl(0.042, 6.3, 'z', 14), x, y, 1.12));
  for (const z of dims.mains) {
    p.add('copper', Kit.tube([[x, y + 0.03, z], [x + 0.03, y + 0.2, z], [x + 0.14, 4.25, z], [-0.2, 4.3, z], [-0.04, 4.28, z], [0, 4.22, z]], 0.016, 14, 6)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.028, 0.035), 0, 4.245, z), Kit.at(Kit.hex(0.026, 0.03), x, y + 0.05, z));
    p.add(
      'copper',
      Kit.tube(
        [
          [x, y - 0.03, z + 0.05],
          [x + 0.005, y - 0.2, z + 0.05],
          [-dims.camX, 3.42, z + 0.05],
        ],
        0.01,
        8,
        5,
      ),
    );
  }
  p.anchors.push([x, y + 0.05, dims.cylinders[1]], [x, y + 0.05, dims.cylinders[7]]);
}

/** Header that gathers the warm water from the jackets, with the jumper of every cylinder. */
export function waterheader(p: Part): void {
  const [x, y] = [-0.645, 1.775];
  p.add(
    'enamel',
    Kit.at(Kit.cyl(0.055, 6.5, 'z', 18), x, y, 1.25),
    Kit.tube(
      [
        [x, y, 4.44],
        [x, y, 4.68],
        [x - 0.03, y, 4.8],
        [x - 0.14, y, 4.84],
        [x - 0.34, y, 4.84],
      ],
      0.055,
      20,
      16,
    ),
  );
  for (const z of dims.cylinders) {
    p.add(
      'copper',
      Kit.tube(
        [
          [-0.25, y, z + 0.1],
          [-0.4, y, z + 0.1],
          [x + 0.03, y, z + 0.1],
        ],
        0.026,
        6,
        10,
      ),
    );
    p.add('satin', Kit.at(Kit.ring(0.024, 0.05, 0.02, 'x', 12, 0), -0.285, y, z + 0.1), Kit.at(Kit.ring(0.026, 0.042, 0.04, 'x', 10, 0), -0.5, y, z + 0.1)); // prettier-ignore
  }
  p.add(
    'satin',
    Kit.at(Kit.ring(0.05, 0.11, 0.03, 'x', 26), x - 0.34, y, 4.84),
    Kit.at(Kit.cyl(0.03, 0.03, 'y', 12, 0), x - 0.22, y + 0.055, 4.84),
  );
  p.add('bolt', ...boltsFacing(6, 0.088, [x - 0.355, y, 4.84], -1, 0.012));
  p.anchors.push([x, y, dims.cylinders[1]], [x, y, dims.cylinders[7]]);
}
