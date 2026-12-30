import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { ShipMoving } from '../moving';
import { TURBO } from './turbo';

const TURBINE_BLADES = 36;
const COMPRESSOR_BLADES = 14;
const SPEED_TEETH = 6;

/** Rotor of the turbocharger: an axial turbine wheel and a radial compressor wheel on one shaft. */
export function rotor(p: Part, moving: ShipMoving): void {
  const spin = (moving.rotor = p.addGroup(TURBO.x, TURBO.y));
  const shaft = Kit.lathe([[0, -0.6], [0.05, -0.6], [0.06, -0.5], [0.06, -0.1], [0.045, -0.08], [0.045, 0.3], [0.03, 0.32], [0.03, 0.66], [0.02, 0.68], [0, 0.68]], 24, 'z'); // prettier-ignore
  const disc = Kit.at(Kit.lathe([[0.05, -0.05], [0.1, -0.04], [0.2, -0.028], [0.215, -0.028], [0.215, 0.028], [0.2, 0.028], [0.1, 0.04], [0.05, 0.05]], 40, 'z'), 0, 0, -0.5); // prettier-ignore
  const turbineBlades = Array.from({ length: TURBINE_BLADES }, (_, i) =>
    Kit.at(turbineBlade(), 0, 0, -0.5).rotateZ((i / TURBINE_BLADES) * Math.PI * 2),
  );
  const hub = Kit.lathe([[0.03, 0.3], [0.255, 0.3], [0.255, 0.312], [0.16, 0.34], [0.1, 0.4], [0.075, 0.48], [0.06, 0.6], [0.03, 0.62]], 40, 'z'); // prettier-ignore
  const vanes = Array.from({ length: COMPRESSOR_BLADES }, (_, i) =>
    compressorBlade().rotateZ((i / COMPRESSOR_BLADES) * Math.PI * 2),
  );
  // The speed pickup in the bearing casing looks at these teeth
  const ring = Kit.at(Kit.gear(0.075, SPEED_TEETH, 0.05, { depth: 0.02, bevel: 0 }), 0, 0, 0.1);
  p.mesh('steel', [shaft, ring], spin);
  p.mesh('blued', [disc, ...turbineBlades], spin);
  p.mesh('polish', [hub, ...vanes], spin);
  p.mesh('bolt', [Kit.at(Kit.hex(0.036, 0.04, 'z'), 0, 0, 0.64)], spin);
  p.anchors.push([TURBO.x, TURBO.y, 0.5], [TURBO.x, TURBO.y, -0.5]);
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
      0.1,
      { bevel: 0 },
    ).rotateY(Math.PI / 2),
    (x) => 0.5 + (x / 0.05) * 0.18,
  ).translate(0.262, 0, 0);
}

/** Turn every point about the X axis by an angle that depends on its x. */
function twist(g: BufferGeometry, angle: (x: number) => number): BufferGeometry {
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
  const at = ([r, z]: [number, number], i: number, side: number) => {
    const a = -0.75 * (1 - i / (steps - 1)) ** 2 + (side * 0.003) / r;
    return [Math.cos(a) * r, Math.sin(a) * r, z];
  };
  const quad = (a: number[], b: number[], c: number[], d: number[]) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < steps - 1; i++) {
    for (const side of [1, -1]) {
      const corners = [
        at(inner[i], i, side),
        at(inner[i + 1], i + 1, side),
        at(outer[i + 1], i + 1, side),
        at(outer[i], i, side),
      ];
      const [a, b, c, d] = side > 0 ? corners.toReversed() : corners;
      quad(a, b, c, d);
    }
    quad(at(outer[i], i, 1), at(outer[i + 1], i + 1, 1), at(outer[i + 1], i + 1, -1), at(outer[i], i, -1));
  }
  quad(at(inner[0], 0, 1), at(outer[0], 0, 1), at(outer[0], 0, -1), at(inner[0], 0, -1));
  return Kit.crease(Kit.geo(pos, new Float32Array(pos.length)), 0.7);
}
