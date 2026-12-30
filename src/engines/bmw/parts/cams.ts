import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { camCenter, lobeOutline, rowOf, SIDES, type Side, valveFrame } from '../shapes';

/** z of the toothed wheels for the cam sensors, behind the last bearing. */
export const SENSOR_Z = -2.83;

/** Two hollow camshafts with twelve lobes each, their bearing caps, and the wheels that the sensors read. */
export function cams(p: Part, moving: BmwMoving): void {
  moving.cams = SIDES.map((side) => {
    const [x, y] = camCenter(side);
    const spin = p.addGroup(x, y);
    p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(side, i, z)), spin); // prettier-ignore
    p.mesh(
      'satin',
      [
        Kit.at(Kit.ring(0.045, 0.085, 5.9, 'z', 22), 0, 0, 0.05),
        ...dims.mains.map((z) => Kit.at(Kit.cyl(0.11, 0.17, 'z', 26), 0, 0, z * 0.985)),
        // Collars of the thrust bearing at the front
        ...[-0.1, 0.1].map((dz) => Kit.at(Kit.ring(0.08, 0.15, 0.02, 'z', 24), 0, 0, 2.69 + dz)),
      ],
      spin,
    );
    p.mesh('forged', [Kit.at(sensorWheel(side > 0 ? 6 : 7), 0, 0, SENSOR_Z)], spin);
    for (const z of dims.mains) cap(p, x, y, z * 0.985);
    p.anchors.push([x, y, 1.82], [x, y, -1.82]);
    return spin;
  });
}

const lobes = (side: Side, cylinder: number, z: number) => {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  const outline = Kit.poly(lobeOutline(side, cylinder, 46));
  return [-1, 1].map((s) =>
    Kit.at(Kit.ext(outline, 0.12, { bevel: 0.005 }).applyMatrix4(turned), 0, 0, z + s * rowOf(side).z),
  );
};

/** The intake wheel has six lugs and the exhaust wheel seven, one of them out of step. */
function sensorWheel(lugs: number) {
  const s = new Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    s.absarc(0, 0, 0.17, a, a + 0.25, false);
    s.absarc(0, 0, 0.125, a + 0.27, lugs > 6 && i === 5 ? a + 0.5 : a + 1.03, false);
    if (lugs > 6 && i === 5) {
      s.absarc(0, 0, 0.17, a + 0.52, a + 0.72, false);
      s.absarc(0, 0, 0.125, a + 0.74, a + 1.03, false);
    }
  }
  return Kit.ext(s, 0.05, { bevel: 0.004, curve: 3 });
}

function cap(p: Part, x: number, y: number, z: number): void {
  const s = new Shape();
  s.moveTo(-0.185, 0.003);
  s.lineTo(-0.185, 0.05);
  s.lineTo(-0.14, 0.07);
  s.absarc(0, 0, 0.155, Math.PI - 0.47, 0.47, true);
  s.lineTo(0.185, 0.05);
  s.lineTo(0.185, 0.003);
  s.lineTo(0.112, 0.003);
  s.absarc(0, 0, 0.112, 0, Math.PI, false);
  p.add('alu', Kit.at(Kit.ext(s, 0.13, { bevel: 0.006, curve: 8 }), x, y, z));
  for (const dx of [-0.155, 0.155]) p.add('bolt', Kit.boltAt(0.02, 0.05, x + dx, y + 0.055, z));
}
