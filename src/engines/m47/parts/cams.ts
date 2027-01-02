import { type BufferGeometry, type Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { CAM_GEAR, meshTurn } from '../chain';
import { dims } from '../dims';
import type { M47Moving } from '../moving';
import { CAM_BEARINGS, camCenter, lobeOutline, type Side, SIDES, valveFrame } from '../shapes';

/** z of the disc that the camshaft sensor looks at. */
export const SENSOR_Z = 1.06;

/** The chain turns the intake camshaft, and a pair of gears turns the exhaust one the other way. */
export function intakecam(p: Part, moving: M47Moving): void {
  const spin = camshaft(p, moving, 1);
  p.mesh('forged', [Kit.at(sensorDisc(), 0, 0, SENSOR_Z)], spin);
  // Boss that the chain wheel is bolted to
  p.mesh('steel', [Kit.at(Kit.cyl(0.13, 0.17, 'z', 28), 0, 0, 2.185)], spin);
}

/** Its front end takes the vacuum pump along with a claw. */
export function exhaustcam(p: Part, moving: M47Moving): void {
  const spin = camshaft(p, moving, -1);
  p.mesh('steel', [Kit.at(Kit.cyl(0.11, 0.24, 'z', 26), 0, 0, 2.22), Kit.at(Kit.box(0.17, 0.055, 0.1, 0.008), 0, 0, 2.38)], spin); // prettier-ignore
}

function camshaft(p: Part, moving: M47Moving, side: Side): Group {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), side / 2);
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(side, i, z)), spin); // prettier-ignore
  p.mesh('satin', [
    Kit.at(Kit.ring(0.05, 0.1, 4.0, 'z', 24), 0, 0, 0.03),
    ...CAM_BEARINGS.map((z) => Kit.at(Kit.cyl(0.12, 0.11, 'z', 20), 0, 0, z)),
    // Collars that hold the shaft endways
    ...[-0.07, 0.07].map((dz) => Kit.at(Kit.ring(0.09, 0.15, 0.014, 'z', 26), 0, 0, 1.84 + dz)),
  ], spin); // prettier-ignore
  const turn = side > 0 ? 0 : meshTurn(CAM_GEAR, CAM_GEAR, Math.PI);
  p.mesh('forged', [Kit.at(Kit.helicalGear(CAM_GEAR, 0.1, side * 15, 0.09), 0, 0, CAM_GEAR.z, 0, 0, turn)], spin);
  p.anchors.push([x, y, 0.91], [x, y, -0.91]);
  return spin;
}

/** Ten caps that hold the camshafts down, numbered for their places. */
export function camcaps(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    for (const z of CAM_BEARINGS) bearing(p, x, y, z);
    p.anchors.push([x, y + 0.14, 0.91], [x, y + 0.14, -0.91]);
  }
}

function lobes(side: Side, cylinder: number, z: number): BufferGeometry[] {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  return [-1, 1].map(
    (s) =>
    Kit.at(Kit.ext(Kit.poly(lobeOutline(side, cylinder, 48)), 0.09, { bevel: 0 }).applyMatrix4(turned), 0, 0, z + s * dims.valveZ), // prettier-ignore
  );
}

/** Cap above a bearing, with its two bolts. The saddle below is part of the head. */
function bearing(p: Part, x: number, y: number, z: number): void {
  const cap = new Shape();
  cap.moveTo(0.122, 0.002);
  for (const [dx, dy] of [[0.185, 0.002], [0.185, 0.05], [0.14, 0.06], [0.11, 0.14], [-0.11, 0.14], [-0.14, 0.06], [-0.185, 0.05], [-0.185, 0.002], [-0.122, 0.002]]) cap.lineTo(dx, dy); // prettier-ignore
  cap.absarc(0, 0, 0.122, Math.PI, 0, true);
  p.add('alu', Kit.at(Kit.ext(cap, 0.11, { bevel: 0.007, curve: 10 }), x, y, z)); // prettier-ignore
  for (const s of [-1, 1]) p.add('zinc', Kit.at(Kit.hex(0.028, 0.035), x + s * 0.155, y + 0.068, z));
}

/** One wide gap for each turn tells the control unit which cylinder comes next. */
function sensorDisc(): BufferGeometry {
  const s = new Shape();
  s.absarc(0, 0, 0.185, 0, Math.PI, false);
  s.absarc(0, 0, 0.14, Math.PI + 0.05, Math.PI * 2 - 0.05, false);
  return Kit.ext(s, 0.03, { bevel: 0, curve: 14 });
}
