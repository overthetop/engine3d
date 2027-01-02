import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims } from '../dims';
import type { AudiMoving } from '../moving';
import { CAM_BEARINGS, camCenter, lobeOutline, rowOf, type Side, valveFrame } from '../shapes';

/** z of the toothed rings for the cam sensors. */
export const SENSOR_Z = 1.7;
/** z of the cam that drives the high-pressure pump, and of the grooves from the middle of each bore. */
export const PUMP_CAM_Z = -2.04;
export const GROOVES = [0.3, -0.3];
/** The low lobe of each exhaust valve lies this far beside the high one, with this share of its lift. */
const LOW = { shift: 0.058, share: 0.6 };

export const intakecam = (p: Part, moving: AudiMoving): void => camshaft(p, moving, 1);
/** A sliding piece for each cylinder holds two lobes per valve. */
export const exhaustcam = (p: Part, moving: AudiMoving): void => camshaft(p, moving, -1);

/** Hollow shaft with lobes, bearings and the toothed ring for its sensor. */
function camshaft(p: Part, moving: AudiMoving, side: Side): void {
  const [x, y] = camCenter(side);
  const spin = turning(moving, p.addGroup(x, y), 0.5);
  // The one on the exhaust side reaches out of the head, to the two pumps at the rear
  const rear = side < 0 ? PUMP_CAM_Z - 0.1 : -1.855;
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(side, i, z)), spin); // prettier-ignore
  p.mesh('satin', [
    Kit.at(Kit.ring(0.06, 0.105, 2.095 - rear, 'z', 26), 0, 0, (2.095 + rear) / 2),
    ...CAM_BEARINGS.map((z) => Kit.at(Kit.cyl(0.12, 0.09, 'z', 26), 0, 0, z)),
    // Collars that hold the shaft endways
    ...[-0.055, 0.055].map((dz) => Kit.at(Kit.ring(0.1, 0.15, 0.014, 'z', 28), 0, 0, 1.78 + dz)),
  ], spin); // prettier-ignore
  p.mesh('forged', [Kit.at(sensorRing(side > 0 ? 0 : 0.35), 0, 0, SENSOR_Z)], spin);
  if (side < 0) {
    p.mesh('steel', dims.bores.flatMap((z) => GROOVES.map((dz) => Kit.at(grooved(Math.sign(dz)), 0, 0, z + dz))), spin); // prettier-ignore
    p.mesh('steel', [Kit.at(Kit.ext(pumpCam(), 0.13, { bevel: 0.006, curve: 1 }), 0, 0, PUMP_CAM_Z)], spin);
  }
  p.anchors.push([x, y, 0.88], [x, y, -0.88]);
}

function lobes(side: Side, cylinder: number, z: number): BufferGeometry[] {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  const lobe = (dz: number, width: number, share = 1) =>
    Kit.at(Kit.ext(Kit.poly(lobeOutline(side, cylinder, 46, share)), width, { bevel: 0.003 }).applyMatrix4(turned), 0, 0, z + dz); // prettier-ignore
  const apart = rowOf(side).z;
  if (side > 0) return [lobe(-apart, 0.08), lobe(apart, 0.08)];
  return [-apart, apart].flatMap((dz) => [lobe(dz, 0.054), lobe(dz + LOW.shift, 0.054, LOW.share)]);
}

/** Drum with a groove that runs a little to the side on one half of a turn. The pin of an actuator falls into it. */
function grooved(way: number): BufferGeometry {
  const w = 0.054;
  const drum = Kit.lathe([[0.1, -w], [0.185, -w], [0.185, -0.02], [0.15, -0.018], [0.15, 0.018], [0.185, 0.02], [0.185, w], [0.1, w], [0.1, -w]], 28, 'z'); // prettier-ignore
  const place = drum.getAttribute('position');
  for (let i = 0; i < place.count; i++) {
    const z = place.getZ(i);
    if (Math.abs(z) < 0.03) place.setZ(i, z + way * 0.022 * Math.sin(Math.atan2(place.getY(i), place.getX(i))));
  }
  return drum;
}

/** Four strokes of the pump for each turn of the camshaft. */
function pumpCam(): Shape {
  return Kit.poly(
    Array.from({ length: 64 }, (_, i) => {
      const a = (i / 64) * Math.PI * 2;
      const r = 0.175 + 0.022 * Math.cos(a * 4);
      return [Math.cos(a) * r, Math.sin(a) * r] as const;
    }),
  );
}

/** Two long and two short teeth, so that the control unit knows the position after a quarter of a turn. */
function sensorRing(turn: number): BufferGeometry {
  const s = new Shape();
  const widths = [1.1, 0.5, 1.1, 0.5];
  widths.forEach((width, i) => {
    const a = turn + (i * Math.PI) / 2;
    s.absarc(0, 0, 0.18, a, a + width, false);
    s.absarc(0, 0, 0.14, a + width + 0.03, a + Math.PI / 2 - 0.03, false);
  });
  return Kit.ext(s, 0.024, { bevel: 0, curve: 4 });
}
