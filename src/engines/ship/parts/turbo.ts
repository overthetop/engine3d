import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TURBO } from '../dims';
import type { ShipMoving } from '../moving';
import { bar, nuts } from '../shapes';

const { x, y } = TURBO;
const at = (g: BufferGeometry, z = 0) => Kit.at(g, x, y, z);
/** Places of the two wheels along the shaft, and of the toothed ring that the speed pickup looks at. */
const WHEELS = { turbine: -0.3, compressor: 0.36, teeth: 0.2 };

/** Casings of the turbocharger, rear to front: gas inlet, gas outlet, bearings and compressor. */
export function turbo(p: Part): void {
  // Gas comes in from the side, through a stub that points to the receiver
  p.add('iron', at(Kit.lathe([[0, -0.99], [0.2, -0.97], [0.34, -0.9], [0.39, -0.78], [0.39, -0.54], [0.33, -0.42], [0.29, -0.4], [0.29, -0.37], [0.37, -0.37], [0.37, -0.33], [0.2, -0.33]], 40, 'z'))); // prettier-ignore
  const stub = Kit.at(Kit.ring(0.24, 0.27, 0.3, 'y', 32, 0), 0, 0.34, 0);
  const rim = Kit.at(Kit.ring(0.25, 0.34, 0.04, 'y', 32), 0, 0.455, 0);
  p.add('iron', Kit.aim(stub, [x, y, -0.66], [-0.857, 0.515, 0]));
  p.add('bolt', Kit.aim(rim, [x, y, -0.66], [-0.857, 0.515, 0]));
  p.add('iron', at(Kit.ring(0.22, 0.46, 0.035, 'z', 40), -0.35));
  // Gas outlet: a round casing that opens into a square duct, leaning outward
  const outlet = new Shape();
  outlet.moveTo(0.36, 0.72);
  outlet.lineTo(-0.36, 0.72);
  outlet.lineTo(-0.44, 0);
  outlet.absarc(0, 0, 0.44, Math.PI, Math.PI * 2, false);
  Kit.hole(outlet, 0, 0, 0.27);
  const lean = (g: BufferGeometry) => at(g.rotateZ(-0.26));
  p.add('iron', lean(Kit.at(Kit.ext(outlet, 0.4, { bevel: 0.025, curve: 24, round: 2 }), 0, 0, -0.12)));
  const flange = Kit.rect(0.84, 0.54, 0.03);
  flange.holes.push(Kit.rectPath(0.64, 0.36, 0.03));
  p.add('iron', lean(Kit.at(Kit.plan(flange, 0.715, 0.755, { bevel: 0.005 }), 0, 0, -0.12)));
  p.add('dark', lean(Kit.at(bar(0.63, 0.004, 0.35), 0, 0.74, -0.12)));
  p.add('bolt', Kit.along([[-0.37, -0.22], [0.37, -0.22], [0.37, 0.22], [-0.37, 0.22]], 0.14).map(([a, b]) => lean(Kit.at(Kit.hex(0.016, 0.03), a, 0.768, b - 0.12)))); // prettier-ignore
  for (const s of [-1, 1]) p.add('iron', lean(Kit.at(Kit.box(0.03, 0.5, 0.42, 0.006), s * 0.41, 0.34, -0.12)));
  // Bearing casing between the two sides, with oil in above and out below
  p.add('enamel', at(Kit.lathe([[0.27, 0.07], [0.45, 0.07], [0.45, 0.1], [0.31, 0.13], [0.28, 0.2], [0.31, 0.26], [0.43, 0.28], [0.43, 0.31], [0.27, 0.31]], 40, 'z'))); // prettier-ignore
  p.add('satin', Kit.at(Kit.cyl(0.018, 0.21, 'x', 8, 0), x - 0.19, y, WHEELS.teeth)); // tip of the speed pickup, inside
  p.add('copper', Kit.tube([[x - 0.06, y + 0.28, 0.2], [x - 0.1, y + 0.5, 0.2], [x - 0.42, y + 0.44, 0.24], [x - 0.58, y + 0.1, 0.24], [x - 0.6, y - 0.5, 0.2]], 0.02, 24, 8)); // prettier-ignore
  p.add('copper', Kit.tube([[x, y - 0.28, 0.2], [x, y - 0.5, 0.2], [x - 0.12, y - 0.6, 0.18], [x - 0.5, y - 0.62, 0.1]], 0.036, 16, 10)); // prettier-ignore
  // Compressor scroll, with its outlet down into the cooler
  p.add('alu', at(Kit.volute(0.28, 0.07, 0.17, 0.34, 44, 14).rotateY(Math.PI / 2).rotateZ(-Math.PI / 2), 0.47)); // prettier-ignore
  p.add('alu', at(Kit.lathe([[0.3, 0.31], [0.4, 0.33], [0.36, 0.42], [0.34, 0.54], [0.31, 0.6], [0.31, 0.72], [0.44, 0.73], [0.44, 0.76], [0.25, 0.76]], 40, 'z'))); // prettier-ignore
  const down = x + 0.28 + 0.17 * 0.85;
  p.add('alu', Kit.at(Kit.ring(0.16, 0.235, 0.035, 'y', 28), down, y - 0.35, 0.47));
  p.add('enamel', Kit.tube([[down, y - 0.36, 0.47], [down, y - 0.62, 0.48], [down - 0.16, y - 0.84, 0.54], [2.25, 3.3, 0.61], [2.215, 3.15, 0.62], [2.215, 3.06, 0.62]], 0.17, 24, 20)); // prettier-ignore
  for (let i = 0; i < 4; i++) p.add('rubber', Kit.at(Kit.torus(0.178, 0.02, 'y', 28, 6), down - 0.004 * i, y - 0.43 - i * 0.04, 0.472)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.014,
      Kit.circle(14, 0.405).map(([a, b]) => [x + a, y + b, 0.3] as const),
      [0, 0, 1],
    ),
  );
  p.add(
    'bolt',
    nuts(
      0.016,
      Kit.circle(16, 0.43).map(([a, b]) => [x + a, y + b, -0.367] as const),
      [0, 0, -1],
    ),
  );
  // Feet on the console
  for (const z of [-0.3, 0.28]) p.add('enamel', Kit.at(Kit.box(0.5, 0.36, 0.06, 0.008), x, y - 0.5, z), Kit.at(Kit.box(0.62, 0.035, 0.18, 0.006), x, y - 0.655, z)); // prettier-ignore
  p.add('bolt', nuts(0.022, [-0.3, 0.28].flatMap((z) => [-0.27, 0.27].map((a) => [x + a, y - 0.64, z + 0.05] as const)))); // prettier-ignore
  p.anchors.push([x, y + 0.3, -0.7], [x, y + 0.7, -0.12]);
}

/** Silencer in front of the compressor: felt-lined plates between which the air is drawn in. */
export function silencer(p: Part): void {
  const r = 0.69;
  for (let i = 0; i < 5; i++) p.add(i % 2 ? 'filter' : 'case', at(Kit.ring(0.3, r - 0.03, 0.018, 'z', 30, 0), 0.82 + i * 0.116)); // prettier-ignore
  p.add('case', at(Kit.ring(0.24, r, 0.04, 'z', 44), 0.785), at(Kit.cyl(r, 0.04, 'z', 48), 1.345));
  p.add(
    'satin',
    Kit.circle(10, r - 0.06).map(([a, b]) => Kit.at(Kit.cyl(0.013, 0.56, 'z', 8, 0), x + a, y + b, 1.065)),
  );
  p.add('zinc', at(Kit.ring(r - 0.03, r - 0.026, 0.5, 'z', 48, 0), 1.065)); // wire cloth
  p.add(
    'bolt',
    nuts(
      0.018,
      Kit.circle(10, r - 0.06).map(([a, b]) => [x + a, y + b, 1.365] as const),
      [0, 0, 1],
    ),
  );
  p.label('TURBOCHARGER', 0.62, 0.1, [x, y + 0.2, 1.3665, 0, 0, 0], { color: '#1c2a30', metalness: 0.2, roughness: 0.5 }); // prettier-ignore
  p.anchors.push([x, y, 1.36]);
}

const TURBINE_BLADES = 34;
const COMPRESSOR_BLADES = 14;
const SPEED_TEETH = 6;

/** Rotor of the turbocharger: an axial turbine wheel and a radial compressor wheel on one shaft. */
export function rotor(p: Part, moving: ShipMoving): void {
  const spin = (moving.rotor = p.addGroup(x, y));
  const { turbine, compressor, teeth } = WHEELS;
  const shaft = Kit.lathe([[0, -0.37], [0.045, -0.37], [0.055, -0.27], [0.055, 0.02], [0.045, 0.04], [0.045, 0.34], [0.03, 0.36], [0.03, 0.64], [0.02, 0.66], [0, 0.66]], 24, 'z'); // prettier-ignore
  const disc = Kit.at(Kit.lathe([[0.05, -0.045], [0.08, -0.036], [0.15, -0.026], [0.162, -0.026], [0.162, 0.026], [0.15, 0.026], [0.08, 0.036], [0.05, 0.045]], 36, 'z'), 0, 0, turbine); // prettier-ignore
  const turbineBlades = Array.from({ length: TURBINE_BLADES }, (_, i) =>
    Kit.at(turbineBlade(), 0, 0, turbine).rotateZ((i / TURBINE_BLADES) * Math.PI * 2),
  );
  const hub = Kit.at(Kit.lathe([[0.03, 0], [0.25, 0], [0.25, 0.012], [0.16, 0.04], [0.1, 0.09], [0.075, 0.16], [0.06, 0.25], [0.03, 0.27]], 36, 'z'), 0, 0, compressor); // prettier-ignore
  const vanes = Array.from({ length: COMPRESSOR_BLADES }, (_, i) =>
    Kit.at(compressorBlade(), 0, 0, compressor - 0.3).rotateZ((i / COMPRESSOR_BLADES) * Math.PI * 2),
  );
  const ring = Kit.at(Kit.gear(0.075, SPEED_TEETH, 0.05, { depth: 0.02, bevel: 0 }), 0, 0, teeth);
  p.mesh('steel', [shaft, ring], spin);
  p.mesh('blued', [disc, ...turbineBlades], spin);
  p.mesh('polish', [hub, ...vanes], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.036, 0.04, 'z'), 0, 0, 0.645)], spin);
  p.anchors.push([x, y, 0.5], [x, y, turbine]);
}
/** Curved and twisted blade that points along +X. */
function turbineBlade(): BufferGeometry {
  return twist(
    Kit.ext(
      Kit.poly([
        [-0.026, 0.004],
        [0, -0.005],
        [0.026, 0.004],
        [0.024, 0.008],
        [0, 0.002],
        [-0.024, 0.008],
      ]),
      0.09,
      { bevel: 0 },
    ).rotateY(Math.PI / 2),
    (along) => 0.5 + (along / 0.045) * 0.18,
  ).translate(0.206, 0, 0);
}

/** Turn every point about the X axis by an angle that depends on its x. */
function twist(g: BufferGeometry, angle: (along: number) => number): BufferGeometry {
  const { position } = g.attributes;
  for (let i = 0; i < position.count; i++) {
    const a = angle(position.getX(i));
    const [v, w] = [position.getY(i), position.getZ(i)];
    position.setY(i, v * Math.cos(a) - w * Math.sin(a));
    position.setZ(i, v * Math.sin(a) + w * Math.cos(a));
  }
  return Kit.crease(g, 0.5);
}

/** Blade that takes the air in along the shaft and throws it outward. It leans as it nears the inlet. */
function compressorBlade(): BufferGeometry {
  const steps = 7;
  const inner: [number, number][] = [[0.062, 0.585], [0.07, 0.52], [0.08, 0.46], [0.1, 0.4], [0.13, 0.36], [0.18, 0.33], [0.25, 0.312]]; // prettier-ignore
  const outer: [number, number][] = [[0.17, 0.585], [0.172, 0.53], [0.178, 0.48], [0.19, 0.43], [0.205, 0.39], [0.226, 0.36], [0.25, 0.342]]; // prettier-ignore
  const pos: number[] = [];
  const corner = ([r, z]: [number, number], i: number, side: number) => {
    const a = -0.75 * (1 - i / (steps - 1)) ** 2 + (side * 0.003) / r;
    return [Math.cos(a) * r, Math.sin(a) * r, z];
  };
  const quad = (a: number[], b: number[], c: number[], d: number[]) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < steps - 1; i++) {
    for (const side of [1, -1]) {
      const corners = [
        corner(inner[i], i, side),
        corner(inner[i + 1], i + 1, side),
        corner(outer[i + 1], i + 1, side),
        corner(outer[i], i, side),
      ];
      const [a, b, c, d] = side > 0 ? corners.toReversed() : corners;
      quad(a, b, c, d);
    }
    quad(
      corner(outer[i], i, 1),
      corner(outer[i + 1], i + 1, 1),
      corner(outer[i + 1], i + 1, -1),
      corner(outer[i], i, -1),
    );
  }
  quad(corner(inner[0], 0, 1), corner(outer[0], 0, 1), corner(outer[0], 0, -1), corner(inner[0], 0, -1));
  return Kit.crease(Kit.geo(pos, new Float32Array(pos.length)), 0.7);
}
