import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import { dims } from '../dims';
import type { M264Moving } from '../moving';
import { CAM_BEARINGS, camCenter, HALF, lobeOutline, rowOf, type Side, SIDES, valveFrame, boltAt } from '../shapes';

/** z of the toothed rings for the cam sensors. */
export const SENSOR_Z = 1.7;
/** z of the cam that drives the high-pressure pump. */
export const PUMP_CAM_Z = -2.14;
/** z of the two drums with a groove, one on each sleeve. */
export const GROOVES = [0.09, -0.09];
/** The low lobe of each intake valve lies this far in front of the high one, with this share of its lift. */
const LOW = { shift: 0.07, share: 0.45 };
const LOBE = { intake: 0.052, exhaust: 0.08 };
/** Front bearing of each shaft, which also holds it endways. */
const [THRUST] = CAM_BEARINGS;

/** Solid shaft with a spline. The lobes sit on two sleeves that can slide on it. */
export function intakecam(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(...camCenter(1)), 0.5);
  shaft(p, spin, 0, -2.22);
  p.mesh('satin', [Kit.at(Kit.cyl(0.072, 3.5, 'z', 10), 0, 0, -0.08), Kit.at(Kit.cyl(0.11, 0.14, 'z', 14), 0, 0, -1.9)], spin); // prettier-ignore
  // Splines show between the two sleeves and at their ends
  for (const z of [0, 1.655, -1.66]) p.mesh('satin', [Kit.at(Kit.gear(0.08, 20, 0.07, { depth: 0.01, bevel: 0 }), 0, 0, z)], spin); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ext(pumpCam(), 0.13, { bevel: 0.006, curve: 1 }), 0, 0, PUMP_CAM_Z)], spin);
}

/** Two sleeves, each for two cylinders. For every valve they hold a low lobe and a high one. */
export function camsleeves(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(...camCenter(1)), 0.5);
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(1, i, z)), spin); // prettier-ignore
  p.mesh('satin', [
    ...[-1, 1].map((s) => Kit.at(Kit.ring(0.081, 0.108, 1.56, 'z', 18), 0, 0, s * 0.83 + 0.005)),
    ...dims.bores.map((z) => Kit.at(Kit.ring(0.1, 0.12, 0.15, 'z', 18), 0, 0, z)),
  ], spin); // prettier-ignore
  p.mesh('steel', GROOVES.map((z) => Kit.at(grooved(Math.sign(z)), 0, 0, z)), spin); // prettier-ignore
  p.anchors.push(...[0.09, -0.09, 0.9, -0.9].map((z) => [...camCenter(1), z] as const));
}

/** Hollow shaft with lobes of one height. Its rear end drives the vacuum pump. */
export function exhaustcam(p: Part, moving: M264Moving): void {
  const spin = turning(moving, p.addGroup(...camCenter(-1)), 0.5);
  shaft(p, spin, 0.35, -2.02);
  p.mesh('lobe', dims.bores.flatMap((z, i) => lobes(-1, i, z)), spin); // prettier-ignore
  p.mesh('satin', [Kit.at(Kit.ring(0.06, 0.105, 3.7, 'z', 18), 0, 0, -0.1), ...dims.bores.map((z) => Kit.at(Kit.cyl(0.12, 0.09, 'z', 14), 0, 0, z))], spin); // prettier-ignore
}

/** What both shafts have: the front end with its bearing, the ring for the sensor, and the end at the rear. */
function shaft(p: Part, spin: ReturnType<Part['addGroup']>, turn: number, rear: number): void {
  p.mesh('satin', [
    Kit.at(Kit.cyl(0.09, 0.46, 'z', 10), 0, 0, 1.93),
    Kit.at(Kit.cyl(0.12, 0.09, 'z', 14), 0, 0, THRUST),
    ...[-0.055, 0.055].map((dz) => Kit.at(Kit.ring(0.08, 0.15, 0.014, 'z', 18), 0, 0, THRUST + dz)),
    Kit.at(Kit.cyl(0.075, 0.5, 'z', 10), 0, 0, rear + 0.25),
  ], spin); // prettier-ignore
  p.mesh('forged', [Kit.at(sensorRing(turn), 0, 0, SENSOR_Z)], spin);
  const [x, y] = [spin.position.x, spin.position.y];
  p.anchors.push([x, y, THRUST], [x, y, -0.9]);
}

function lobes(side: Side, cylinder: number, z: number): BufferGeometry[] {
  const turned = valveFrame(side, 0).setPosition(0, 0, 0);
  const lobe = (dz: number, width: number, share = 1) =>
    Kit.at(Kit.ext(Kit.poly(lobeOutline(side, cylinder, 32, share)), width, { bevel: 0.003 }).applyMatrix4(turned), 0, 0, z + dz); // prettier-ignore
  const apart = rowOf(side).z;
  if (side < 0) return [lobe(-apart, LOBE.exhaust), lobe(apart, LOBE.exhaust)];
  return [-apart, apart].flatMap((dz) => [lobe(dz, LOBE.intake), lobe(dz + LOW.shift, LOBE.intake, LOW.share)]);
}

/** Drum with a groove that runs to the side on one half of a turn. The pin of the actuator falls into it. */
function grooved(way: number): BufferGeometry {
  const w = 0.05;
  const drum = Kit.lathe([[0.1, -w], [0.185, -w], [0.185, -0.016], [0.15, -0.014], [0.15, 0.014], [0.185, 0.016], [0.185, w], [0.1, w], [0.1, -w]], 24, 'z'); // prettier-ignore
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

/** Upper halves of the camshaft bearings, each with two bolts. Every cap has its own place. */
export function cambridges(p: Part): void {
  for (const side of SIDES) {
    const [x, y] = camCenter(side);
    for (const z of CAM_BEARINGS) {
      const s = Kit.poly([[0.122, 0.003], [0.24, 0.003], [0.24, 0.08], [0.16, 0.1], [0.11, 0.185], [-0.11, 0.185], [-0.16, 0.1], [-0.24, 0.08], [-0.24, 0.003], [-0.122, 0.003]]); // prettier-ignore
      s.absarc(0, 0, 0.122, Math.PI, 0, true);
      p.add('diecast', Kit.at(Kit.ext(s, z === THRUST ? 0.09 : 0.1, { bevel: 0.006, curve: 8 }), x, y, z));
      for (const dx of [-0.2, 0.2]) p.add('zinc', boltAt(0.026, 0.045, x + dx, y + 0.082, z));
    }
    p.anchors.push([x, y + 0.18, 0.45]);
  }
}

/** Outline of the end wall around both camshafts, for the openings at the rear. */
export const REAR_OPENING = { r: 0.215, z: -HALF };
