import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims } from '../dims';
import type { BmwMoving } from '../moving';
import { camCenter, lobeOutline, rowOf, SIDES, type Side, valveFrame } from '../shapes';

/** z of the toothed wheels for the cam sensors, behind the last bearing. */
const SENSOR_Z = -2.83;

/** z of the bearings, front to rear. */
const BEARINGS = dims.mains.map((z) => z * 0.985);

/** Hollow camshaft with twelve lobes and seven bearings. */
function camshaft(p: Part, moving: BmwMoving, side: Side): void {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(side, i, z)), spin); // prettier-ignore
  p.mesh(
    'satin',
    [
      Kit.at(Kit.ring(0.062, 0.085, 5.78, 'z', 22), 0, 0, 0.07),
      ...BEARINGS.map((z) => Kit.at(Kit.cyl(0.11, 0.17, 'z', 22, 0), 0, 0, z)),
      // Collars of the thrust bearing at the front
      ...[-0.1, 0.1].map((dz) => Kit.at(Kit.ring(0.08, 0.15, 0.02, 'z', 20, 0), 0, 0, BEARINGS[0] + dz)),
      // Six flats for a wrench
      Kit.at(Kit.hex(0.11, 0.08, 'z'), 0, 0, 0.91 * 0.5),
    ],
    spin,
  );
  p.anchors.push([x, y, 1.82], [x, y, -1.82]);
}

export const intakecam = (p: Part, moving: BmwMoving): void => camshaft(p, moving, 1);
export const exhaustcam = (p: Part, moving: BmwMoving): void => camshaft(p, moving, -1);

/** Wheels at the rear ends that the camshaft sensors read, each held by one bolt. */
export function sensorwheels(p: Part, moving: BmwMoving): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    const spin = turning(moving, p.addGroup(x, y), 0.5);
    p.mesh('forged', [Kit.at(sensorWheel(side > 0 ? 6 : 7), 0, 0, SENSOR_Z + 0.01)], spin);
    p.mesh('bolt', [Kit.at(Kit.hex(0.075, 0.02, 'z'), 0, 0, SENSOR_Z - 0.022)], spin);
    p.anchors.push([x, y, SENSOR_Z]);
  }
}

/** Six caps for each camshaft, and at the front a forged bearing in two halves that holds it endways. */
export function camcaps(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    for (const z of BEARINGS.slice(1)) cap(p, 'alu', x, y, z, 0.13);
    cap(p, 'forged', x, y, BEARINGS[0], 0.17);
    p.anchors.push([x, y + 0.15, BEARINGS[1]], [x, y + 0.15, BEARINGS[5]]);
  }
}

const lobes = (side: Side, cylinder: number, z: number) => {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  const outline = Kit.poly(lobeOutline(side, cylinder, 38));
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

function cap(p: Part, finish: 'alu' | 'forged', x: number, y: number, z: number, width: number): void {
  const s = new Shape();
  s.moveTo(-0.185, 0.003);
  s.lineTo(-0.185, 0.05);
  s.lineTo(-0.14, 0.07);
  s.absarc(0, 0, 0.155, Math.PI - 0.47, 0.47, true);
  s.lineTo(0.185, 0.05);
  s.lineTo(0.185, 0.003);
  s.lineTo(0.112, 0.003);
  s.absarc(0, 0, 0.112, 0, Math.PI, false);
  p.add(finish, Kit.at(Kit.ext(s, width, { bevel: 0.006, curve: 5 }), x, y, z));
  for (const dx of [-0.155, 0.155]) p.add('bolt', Kit.boltAt(0.02, 0.05, x + dx, y + 0.055, z));
}
