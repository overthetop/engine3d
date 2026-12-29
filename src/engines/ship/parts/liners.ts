import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';

const R = dims.boreR;
const PORTS = 20;
const TOP = 5.095;
const { portsY, portsH } = dims;

/** Cylinder liners with a ring of scavenge ports, and the cooling jacket around their hot upper end. */
export function liners(p: Part): void {
  const lower: Vec2[] = [
    [R + 0.012, 3.1],
    [0.222, 3.1],
    [0.224, 3.12],
    [0.224, portsY],
    [R, portsY],
    [R, 3.13],
    [R + 0.012, 3.1],
  ];
  const upper: Vec2[] = [
    [R, portsY + portsH],
    [0.224, portsY + portsH],
    [0.224, 3.72],
    [0.248, 3.76],
    [0.248, 4.15],
    [0.268, 4.152],
    [0.268, 4.34],
    [0.252, 4.38],
    [0.252, TOP],
    [R, TOP],
    [R, portsY + portsH],
  ];
  for (const z of dims.bores) {
    p.add('liner', Kit.at(Kit.lathe(lower, 40), 0, 0, z), Kit.at(Kit.lathe(upper, 48), 0, 0, z));
    p.add(
      'liner',
      bridges().map((g) => Kit.at(g, 0, portsY + portsH / 2, z)),
    );
    p.add('enamel', Kit.at(coolingJacket(), 0, 0, z));
    p.add('rubber', Kit.at(Kit.torus(0.249, 0.007, 'y', 24, 5), 0, 3.9, z), Kit.at(Kit.torus(0.249, 0.007, 'y', 24, 5), 0, 4.0, z)); // prettier-ignore
    // Cylinder oil: quills through the wall, fed by thin pipes
    for (const a of [0.4, 1.35, 2.75, 3.7, 4.9, 5.7]) {
      const [x, dz] = [Math.cos(a), Math.sin(a)];
      p.add(
        'brass',
        Kit.aim(Kit.at(Kit.cyl(0.014, 0.05, 'y', 8), 0, 0.02, 0), [x * 0.25, 4.5, z + dz * 0.25], [x, 0, dz]),
      );
    }
    p.anchors.push([0.25, 4.6, z]);
  }
}

/** The metal left between the ports. It leans, which makes the incoming air swirl. */
function bridges(): BufferGeometry[] {
  return Kit.circle(PORTS, 1).map((_, i) => {
    const lean = 0.35;
    const bridge = Kit.poly([
      [R, -0.011],
      [0.224, -0.011 + 0.024 * lean],
      [0.224, 0.011 + 0.024 * lean],
      [R, 0.011],
    ]);
    return Kit.ext(bridge, portsH + 0.004, { bevel: 0 })
      .rotateX(-Math.PI / 2)
      .rotateY((i / PORTS) * Math.PI * 2);
  });
}

const coolingJacket = (): BufferGeometry =>
  Kit.lathe(
    [
      [0.253, 4.72],
      [0.272, 4.72],
      [0.276, 4.73],
      [0.276, 4.78],
      [0.27, 4.79],
      [0.27, 4.99],
      [0.276, 5.0],
      [0.276, 5.05],
      [0.272, 5.06],
      [0.253, 5.06],
    ],
    40,
  );
