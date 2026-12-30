import { type BufferGeometry, Group } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { SubmarineMoving } from '../moving';
import { bevel, bolts, mesh } from '../shapes';

const Z = dims.driveZ;
const SPRINGS = 6;
const { bevelTeeth: TEETH, bevelR, top } = dims;

/** One half of the coupling: a hub, a flange with the pockets of the springs, and driving lugs between them. */
function half(y: number, up: 1 | -1): { satin: BufferGeometry[]; bolt: BufferGeometry[] } {
  const flange = Kit.at(Kit.ring(0.07, 0.29, 0.05, 'y', 44), 0, y, 0);
  const hub = Kit.at(Kit.ring(0.07, 0.13, 0.16, 'y', 28), 0, y - up * 0.09, 0);
  const lugs = Kit.circle(SPRINGS, 0.215, up === 1 ? 0 : Math.PI / SPRINGS).map(([x, z]) =>
    Kit.at(Kit.box(0.1, 0.2, 0.05, 0.008), x, y + up * 0.12, z, 0, -Math.atan2(z, x), 0),
  );
  const heads = Kit.circle(12, 0.262, 0.2).map(([x, z]): [number, number, number] => [x, y - up * 0.025, z]);
  return { satin: [flange, hub, ...lugs], bolt: bolts(heads, [0, -up, 0], 0.013) };
}

/** Coil springs lying on a circle between the lugs of both halves. */
function springs(): BufferGeometry[] {
  const reach = 0.215;
  return Array.from({ length: SPRINGS * 2 }, (_, i) => {
    const a = ((i + 0.5) / (SPRINGS * 2)) * Math.PI * 2;
    const [x, z] = [Math.cos(a) * reach, Math.sin(a) * reach];
    const along: [number, number, number] = [-Math.sin(a), 0, Math.cos(a)];
    const length = 0.066;
    const foot: [number, number, number] = [x - (along[0] * length) / 2, 1.595, z - (along[2] * length) / 2];
    return Kit.aim(Kit.coil(0.032, 0.007, length, 3, 30, 5), foot, along);
  });
}

/** Vertical shaft that joins the two crankshafts through bevel gears and a spring coupling. */
export function verticaldrive(p: Part, moving: SubmarineMoving): void {
  const group = () => {
    const g = new Group();
    g.position.z = Z;
    p.content.add(g);
    return g;
  };
  const [below, above] = [group(), group()];
  moving.shafts = [below, above];
  // Each bevel gear is turned from the z axis to face its crankshaft
  const gear = (facing: 1 | -1, y: number, turn: number) =>
    bevel(bevelR, TEETH, 0.07).map((g) => Kit.at(g.rotateZ(turn), 0, y, 0, (-facing * Math.PI) / 2));
  const [lowerHalf, upperHalf] = [half(1.47, 1), half(1.72, -1)];
  // The upper shaft turns behind the lower one; its half of the coupling is set forward to stay between the springs
  for (const g of [...upperHalf.satin, ...upperHalf.bolt]) g.rotateY(dims.lead * RAD);
  p.mesh('satin', [...gear(1, 0, mesh(TEETH, 90, TEETH, -90)), ...lowerHalf.satin], below);
  p.mesh('satin', [...gear(-1, top, mesh(TEETH, -90, TEETH, 90)), ...upperHalf.satin], above);
  p.mesh('steel', [Kit.at(Kit.cyl(0.072, 1.15, 'y', 28), 0, 0.92, 0)], below);
  p.mesh('steel', [Kit.at(Kit.cyl(0.072, 1.15, 'y', 28), 0, 2.27, 0)], above);
  p.mesh('zinc', springs(), below);
  p.mesh('bolt', lowerHalf.bolt, below);
  p.mesh('bolt', upperHalf.bolt, above);
  // Roller bearings in their housings, each on a bracket that bolts to the rear wall
  for (const y of [0.62, 1.12, 2.07, 2.57]) {
    p.add('aluDark', Kit.at(Kit.ring(0.115, 0.175, 0.13, 'y', 36), 0, y, Z));
    p.add('steel', Kit.at(Kit.ring(0.073, 0.114, 0.1, 'y', 28), 0, y, Z));
    p.add('aluDark', Kit.at(Kit.box(0.44, 0.07, 0.22, 0.012), 0, y, Z - 0.27));
    p.add('aluDark', Kit.at(Kit.box(0.44, 0.24, 0.04, 0.01), 0, y, Z - 0.37));
    p.add(
      'bolt',
      ...bolts(
        [-0.17, 0.17].flatMap((x) => [-0.08, 0.08].map((dy): [number, number, number] => [x, y + dy, Z - 0.35])),
        [0, 0, 1],
        0.017,
      ),
    );
  }
  p.anchors.push([0, 1.6, Z], [0, 0.4, Z], [0, top - 0.4, Z]);
}
