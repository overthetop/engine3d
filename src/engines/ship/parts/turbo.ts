import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { nuts } from '../shapes';

export const TURBO = { x: 1.98, y: 4.95 };
const { x, y } = TURBO;
const at = (g: BufferGeometry, z = 0) => Kit.at(g, x, y, z);

/** Casings of the turbocharger, rear to front: gas inlet, gas outlet, bearings, compressor scroll and silencer. */
export function turbo(p: Part): void {
  p.add('iron', at(Kit.lathe([[0.17, -0.88], [0.27, -0.88], [0.27, -0.85], [0.21, -0.82], [0.3, -0.62], [0.36, -0.58], [0.38, -0.55], [0.38, -0.5], [0.33, -0.5]], 40, 'z'))); // prettier-ignore
  // Gas outlet: a round casing that opens into a square duct on top
  const outlet = new Shape();
  outlet.moveTo(0.33, 0.78);
  outlet.lineTo(-0.33, 0.78);
  outlet.lineTo(-0.4, 0);
  outlet.absarc(0, 0, 0.4, Math.PI, Math.PI * 2, false);
  Kit.hole(outlet, 0, 0, 0.32);
  p.add('iron', at(Kit.ext(outlet, 0.46, { bevel: 0.03, curve: 24, round: 2 }), -0.26));
  p.add('iron', at(Kit.box(0.78, 0.045, 0.6, 0.01), -0.26).translate(0, 0.8, 0));
  p.add('dark', Kit.at(Kit.box(0.58, 0.006, 0.4, 0), x, y + 0.824, -0.26));
  const rim = Kit.along([[-0.35, -0.26], [0.35, -0.26], [0.35, 0.26], [-0.35, 0.26]], 0.12); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.015,
      rim.map(([a, b]) => [x + a, y + 0.822, b - 0.26] as const),
    ),
  );
  for (const s of [-1, 1]) p.add('iron', at(Kit.box(0.035, 0.6, 0.48, 0.01), -0.26).translate(s * 0.39, 0.34, 0));
  // Bearing casing with its oil tank and gravity feed
  p.add('enamel', at(Kit.lathe([[0.3, -0.04], [0.42, -0.04], [0.42, 0.0], [0.3, 0.03], [0.27, 0.1], [0.3, 0.17], [0.44, 0.2], [0.44, 0.24], [0.3, 0.24]], 40, 'z'))); // prettier-ignore
  p.add('enamel', Kit.at(Kit.box(0.3, 0.16, 0.14, 0.02), x, y + 0.42, 0.1), Kit.at(Kit.cyl(0.03, 0.2, 'y', 12), x, y + 0.32, 0.1)); // prettier-ignore
  p.add('copper', Kit.tube([[x + 0.12, y + 0.44, 0.17], [x + 0.35, y + 0.4, 0.2], [x + 0.48, y + 0.1, 0.14], [x + 0.4, y - 0.4, 0.1], [x + 0.2, y - 0.6, 0.1]], 0.018, 28, 8)); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.018, 0.19, 'x', 8, 0), x - 0.18, y, 0.1)); // tip of the speed pickup, inside
  // Compressor scroll, with its outlet down into the cooler
  p.add(
    'alu',
    at(
      Kit.volute(0.28, 0.06, 0.15, 0.36, 44, 14)
        .rotateY(-Math.PI / 2)
        .rotateZ(Math.PI / 2),
      0.4,
    ),
  );
  p.add('alu', at(Kit.lathe([[0.3, 0.24], [0.4, 0.26], [0.36, 0.36], [0.34, 0.46], [0.3, 0.52], [0.3, 0.6], [0.26, 0.6]], 40, 'z'))); // prettier-ignore
  p.add('alu', Kit.at(Kit.ring(0.13, 0.21, 0.035, 'y', 28), x - 0.4075, y - 0.4, 0.4));
  p.add(
    'bolt',
    nuts(
      0.014,
      Kit.circle(12, 0.415).map(([a, b]) => [x + a, y + b, 0.24] as const),
      [0, 0, 1],
    ),
  );
  p.add(
    'bolt',
    nuts(
      0.016,
      Kit.circle(16, 0.355).map(([a, b]) => [x + a, y + b, -0.55] as const),
      [0, 0, -1],
    ),
  );
  // Silencer: felt-lined plates between which the air is drawn in
  for (let i = 0; i < 8; i++)
    p.add(i % 2 ? 'filter' : 'case', at(Kit.ring(0.22, 0.42, 0.022, 'z', 40, 0.004), 0.63 + i * 0.05));
  p.add('case', at(Kit.cyl(0.43, 0.035, 'z', 44), 1.03));
  p.add(
    'satin',
    Kit.circle(8, 0.34).map(([a, b]) => Kit.at(Kit.cyl(0.012, 0.46, 'z', 8), x + a, y + b, 0.82)),
  );
  p.add(
    'bolt',
    nuts(
      0.018,
      Kit.circle(8, 0.34).map(([a, b]) => [x + a, y + b, 1.045] as const),
      [0, 0, 1],
    ),
  );
  // Feet on the cooler
  for (const z of [-0.3, 0.12]) p.add('enamel', Kit.at(Kit.box(0.42, 0.36, 0.1, 0.015), x + 0.05, y - 0.55, z));
  p.add('enamel', Kit.at(Kit.box(0.6, 0.05, 0.62, 0.012), x + 0.02, y - 0.7, -0.06));
  p.label('TURBOCHARGER', 0.5, 0.08, [x, y + 0.16, 1.0485, 0, 0, 0], {
    color: '#1c2a30',
    metalness: 0.2,
    roughness: 0.5,
  });
  p.label('n max 15 000 / min', 0.36, 0.05, [x, y - 0.12, 1.0485, 0, 0, 0], { color: '#1c2a30', metalness: 0.2, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, y, 1.05], [x, y + 0.8, -0.26]);
}
