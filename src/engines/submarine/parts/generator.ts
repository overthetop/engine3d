import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec3 } from '../../../types';
import { type SubmarineMoving, turning } from '../moving';
import { boltRing, bolts, onBothSides, plate, slab } from '../shapes';

const [FRONT, YOKE_END, BACK] = [-3.5, -4.72, -5.45];
const R = 0.82;
const POLES = 8;
const POLE_FACE = 0.525;
const COMMUTATOR = { z: -5.08, r: 0.32, length: 0.34 };
const pole = (i: number) => ((i + 0.5) / POLES) * Math.PI * 2;

/** Yoke with the poles and field coils, feet and end bells. */
export function generator(p: Part): void {
  const middle = (FRONT + YOKE_END) / 2;
  p.add('enamel', Kit.at(Kit.ring(R - 0.09, R, FRONT - YOKE_END, 'z', 64, 0.012), 0, 0, middle));
  for (const z of [FRONT - 0.03, YOKE_END + 0.03])
    p.add('enamel', Kit.at(Kit.ring(R - 0.05, R + 0.035, 0.06, 'z', 64), 0, 0, z));
  p.add('satin', Kit.at(Kit.ring(R - 0.002, R + 0.006, 0.05, 'z', 64, 0.002), 0, 0, middle));
  for (let i = 0; i < POLES; i++) {
    const a = pole(i);
    const turned = (g: BufferGeometry, r: number) => Kit.at(g, Math.cos(a) * r, Math.sin(a) * r, middle, 0, 0, a);
    const shoe = new Shape();
    shoe.absarc(-0.6, 0, POLE_FACE + 0.07, -0.28, 0.28, false);
    shoe.absarc(-0.6, 0, POLE_FACE, 0.28, -0.28, true);
    p.add(
      'satin',
      turned(slab(0.15, 0.16, 0.86, 0.01), 0.665),
      turned(Kit.ext(shoe, 0.9, { bevel: 0.004, curve: 8 }), 0.6),
    );
    p.add('copperwire', turned(slab(0.09, 0.27, 0.98, 0.02), 0.66));
    p.add('bolt', ...bolts([-0.25, 0, 0.25].map((z): Vec3 => [Math.cos(a) * R, Math.sin(a) * R, middle + z]), [Math.cos(a), Math.sin(a), 0], 0.024)); // prettier-ignore
  }
  // End bell on the engine side: a rim and six spokes around the bearing-free opening
  p.add('enamel', Kit.at(Kit.ring(0.62, R - 0.04, 0.05, 'z', 44), 0, 0, FRONT + 0.02));
  // Commutator end: rim, window bars, bearing bell
  p.add('enamel', Kit.at(Kit.ring(0.6, R - 0.02, 0.05, 'z', 44), 0, 0, BACK + 0.08));
  for (const [x, y] of Kit.circle(8, 0.755, Math.PI / 8)) {
    p.add(
      'enamel',
      Kit.at(slab(0.09, 0.17, YOKE_END - BACK - 0.1, 0.012), x, y, (YOKE_END + BACK) / 2, 0, 0, Math.atan2(y, x)),
    );
  }
  p.add(
    'aluDark',
    Kit.at(
      Kit.lathe(
        [
          [0.1, -0.05],
          [0.2, -0.05],
          [0.24, 0],
          [0.62, 0.09],
          [0.62, 0.13],
          [0.22, 0.05],
          [0.1, 0.05],
          [0.1, -0.05],
        ],
        56,
        'z',
      ),
      0,
      0,
      BACK - 0.02,
    ),
  );
  p.add('satin', Kit.at(Kit.cyl(0.13, 0.03, 'z', 36), 0, 0, BACK - 0.075));
  p.add(
    'bolt',
    ...boltRing(8, 0.165, [0, 0, BACK - 0.07], -1, 0.014),
    ...boltRing(20, R - 0.06, [0, 0, BACK + 0.055], -1, 0.02),
    ...boltRing(24, R - 0.005, [0, 0, FRONT], 1, 0.02),
  );
  // Feet with holding-down bolts, on a short bedplate
  onBothSides((s) => {
    p.add('enamel', Kit.at(slab(0.2, 0.36, 1.1, 0.014), s * 0.66, -0.68, middle), Kit.at(slab(0.42, 0.07, 1.26, 0.014), s * 0.76, -0.85, middle)); // prettier-ignore
    for (const z of [-0.5, 0, 0.5]) p.add('enamel', Kit.at(slab(0.2, 0.3, 0.05, 0.01), s * 0.83, -0.69, middle + z));
    p.add(
      'bolt',
      ...bolts(
        [-0.36, 0.36].map((z): Vec3 => [s * 0.88, -0.815, middle + z]),
        [0, 1, 0],
        0.036,
      ),
    );
  });
  plate(p, ['GENERATOR', '1100 kW  415 V'], [0.34, 0.15], [0.8465, 0.16, middle], Math.PI / 2);
  p.add('brass', Kit.at(slab(0.05, 0.2, 0.4, 0.008), 0.82, 0.16, middle));
  p.anchors.push([0.8, 0, middle], [-0.75, 0.35, middle]);
}

/** Terminal box with the heavy cables, the shunt that measures the current, and the lugs. */
export function leads(p: Part): void {
  const middle = (FRONT + YOKE_END) / 2;
  // Cables leave through a terminal box and end in lugs
  p.add('gloss', Kit.at(slab(0.2, 0.44, 0.5, 0.02), -0.93, 0.16, middle));
  p.add('bolt', ...bolts([-0.19, 0.19].flatMap((z) => [-0.03, 0.34].map((y): Vec3 => [-1.03, y, middle + z])), [-1, 0, 0], 0.016)); // prettier-ignore
  for (const z of [-0.15, 0, 0.15]) {
    p.add('rubber', Kit.tube([[-0.96, -0.05, middle + z], [-0.97, -0.3, middle + z], [-1.02, -0.5, middle + z], [-1.12, -0.68, middle + z]], 0.042, 14, 10)); // prettier-ignore
    p.add('brass', Kit.at(Kit.cyl(0.05, 0.05, 'y', 14), -0.96, -0.085, middle + z));
    // The first cable leads through a shunt: two brass blocks joined by strips with an exactly known resistance
    const lug = z === 0.15 ? 0.27 : 0;
    const along = (g: BufferGeometry, y: number) => Kit.aim(g.translate(0, y, 0), [-1.15, -0.74, middle + z], [-0.4, -0.7, 0]); // prettier-ignore
    p.add('copper', along(slab(0.05, 0.16, 0.014, 0), lug));
    if (!lug) continue;
    for (const y of [0, 0.17]) p.add('brass', along(slab(0.11, 0.07, 0.07, 0), y));
    for (const o of [-0.024, -0.008, 0.008, 0.024]) p.add('satin', along(slab(0.09, 0.12, 0.006, 0).translate(0, 0, o), 0.085)); // prettier-ignore
  }
  p.anchors.push([-1.03, 0.16, middle]);
}

/** Brush holders around the commutator, on a ring that is fixed to the end bell. */
export function brushes(p: Part): void {
  const { z, r, length } = COMMUTATOR;
  p.add('satin', Kit.at(Kit.ring(0.5, 0.58, 0.04, 'z', 48), 0, 0, BACK + 0.15));
  for (let i = 0; i < POLES; i++) {
    const a = pole(i);
    const [c, s] = [Math.cos(a), Math.sin(a)];
    p.add('brass', Kit.at(Kit.cyl(0.018, length + 0.12, 'z', 8, 0), c * 0.5, s * 0.5, z - 0.03));
    for (const o of [-0.1, 0, 0.1]) {
      p.add('brass', Kit.at(slab(0.12, 0.07, 0.07, 0), c * (r + 0.11), s * (r + 0.11), z + o, 0, 0, a));
      p.add('dark', Kit.at(slab(0.06, 0.05, 0.05, 0), c * (r + 0.031), s * (r + 0.031), z + o, 0, 0, a));
      p.add('copperwire', Kit.at(Kit.torus(0.035, 0.007, 'z', 10, 5), c * (r + 0.17), s * (r + 0.17), z + o));
    }
  }
  p.anchors.push([0, 0.55, z]);
}

/** Air cooler on top: the generator breathes its own air, cooled by water. */
export function cooler(p: Part): void {
  const z = (FRONT + YOKE_END) / 2;
  p.add('enamel', Kit.at(slab(0.9, 0.3, 1, 0.016), 0, 0.86, z), Kit.at(slab(0.98, 0.05, 1.08, 0.012), 0, 1.02, z));
  p.add('gloss', Kit.at(slab(0.82, 0.24, 0.9, 0.016), 0, 1.16, z));
  p.add('dark', Kit.at(slab(0.834, 0.15, 0.72, 0), 0, 1.16, z));
  for (let i = 0; i < 18; i++) p.add('copper', Kit.at(slab(0.85, 0.15, 0.007, 0), 0, 1.16, z - 0.345 + i * 0.0406));
  onBothSides((s) => {
    p.add('bronze', Kit.at(slab(0.5, 0.2, 0.07, 0.016), 0, 1.16, z + s * 0.48));
    p.add('bolt', ...bolts([-0.2, 0, 0.2].flatMap((x) => [1.09, 1.23].map((y): Vec3 => [x, y, z + s * 0.515])), [0, 0, s], 0.014)); // prettier-ignore
  });
  for (const x of [-0.13, 0.13]) {
    p.add('satin', Kit.tube([[x, 1.16, z - 0.5], [x, 1.16, z - 0.62], [x * 1.4, 1.2, z - 0.7], [x * 1.5, 1.36, z - 0.72]], 0.045, 18, 14)); // prettier-ignore
    p.add('satin', Kit.at(Kit.ring(0.03, 0.08, 0.025, 'y', 20), x * 1.5, 1.37, z - 0.72));
  }
  p.add('bolt', ...bolts([-0.45, 0.45].flatMap((x) => [-0.45, -0.15, 0.15, 0.45].map((o): Vec3 => [x, 1.045, z + o])), [0, 1, 0], 0.016)); // prettier-ignore
  p.anchors.push([0, 1.25, z]);
}

/** Rotor of the generator: slotted core with windings, commutator, fan and shaft. */
export function armature(p: Part, moving: SubmarineMoving): void {
  const spin = turning(moving, p.addGroup(), 'lower', -1);
  const z = (FRONT + YOKE_END) / 2;
  p.mesh('satin', [Kit.at(Kit.gear(0.51, 56, 0.86, { bore: 0.3, depth: 0.04, bevel: 0 }), 0, 0, z)], spin);
  const bars: BufferGeometry[] = [];
  const ends: BufferGeometry[] = [];
  for (let i = 0; i < 56; i++) {
    const a = ((i + 0.86) / 56) * Math.PI * 2;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    bars.push(Kit.at(slab(0.03, 0.022, 0.9, 0), c * 0.49, s * 0.49, z, 0, 0, a));
    // Each coil leaves its slot aslant and reaches a bar of the commutator
    const from: Vec3 = [c * 0.487, s * 0.487, z - 0.45];
    const b = a + 0.22;
    ends.push(Kit.tube([from, [Math.cos(b) * 0.46, Math.sin(b) * 0.46, z - 0.6], [Math.cos(a) * 0.34, Math.sin(a) * 0.34, -4.9]], 0.013, 4, 3)); // prettier-ignore
    ends.push(Kit.tube([[c * 0.487, s * 0.487, z + 0.45], [Math.cos(b) * 0.47, Math.sin(b) * 0.47, z + 0.53], [Math.cos(b + 0.1) * 0.42, Math.sin(b + 0.1) * 0.42, z + 0.57]], 0.013, 3, 3)); // prettier-ignore
  }
  p.mesh('copperwire', [...bars, ...ends], spin);
  p.mesh(
    'ringB',
    [z - 0.3, z + 0.3, z - 0.56].map((at) => Kit.at(Kit.ring(0.485, 0.505, 0.03, 'z', 44), 0, 0, at)),
    spin,
  );
  p.mesh('forged', [Kit.at(Kit.ring(0.1, 0.32, 1, 'z', 32), 0, 0, z), Kit.at(Kit.ring(0.1, 0.27, 0.42, 'z', 32), 0, 0, COMMUTATOR.z)], spin); // prettier-ignore
  p.mesh('copper', [Kit.at(Kit.gear(COMMUTATOR.r, 84, COMMUTATOR.length, { bore: 0.27, depth: 0.007, bevel: 0 }), 0, 0, COMMUTATOR.z)], spin); // prettier-ignore
  p.mesh(
    'steel',
    [Kit.at(Kit.cyl(0.11, 2.1, 'z', 32), 0, 0, -4.46), Kit.at(Kit.cyl(0.085, 0.16, 'z', 28), 0, 0, -5.5)],
    spin,
  );
  // Fan on the engine side
  const blades = Kit.circle(18, 0.56).map(([x, y]) =>
    Kit.at(slab(0.16, 0.012, 0.09, 0), x, y, FRONT - 0.03, 0, 0, Math.atan2(y, x) + 0.4),
  );
  p.mesh('alu', [Kit.at(Kit.ring(0.1, 0.61, 0.014, 'z', 48), 0, 0, FRONT + 0.025), ...blades], spin);
  p.mesh('forged', [Kit.at(Kit.ring(0.1, 0.24, 0.03, 'z', 32), 0, 0, FRONT + 0.04)], spin);
  p.mesh('bolt', boltRing(10, 0.19, [0, 0, FRONT + 0.055], 1, 0.018), spin);
  p.anchors.push([0, 0, z], [0, 0, -5.1]);
}
