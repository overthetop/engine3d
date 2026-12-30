import { type BufferGeometry, Matrix4, Quaternion, Vector3 } from 'three';
import { RAD } from '../../math';
import type { Vec3 } from '../../types';
import type { Finish } from '../finishes';
import * as Kit from '../kit';
import type { Part } from '../part';
import { type Device, type Pin, pinsOf, type Spot, type WireColor, type WiringDefinition } from '../wiring';
import { type Body, bodyOf } from './shapes';

const PAINT: Record<WireColor, Finish> = {
  BK: 'black',
  BN: 'wireBrown',
  RD: 'red',
  OG: 'orange',
  YE: 'yellow',
  GN: 'wireGreen',
  BU: 'wireBlue',
  VT: 'wireViolet',
  GY: 'wireGray',
  WH: 'porcelain',
  PK: 'wirePink',
};
/** More wires than this do not show separately. */
const SEEN = 5;
const UP = new Vector3(0, 1, 0);

/** Distance between the clamps that hold the loom, in units of the harness. */
const CLAMPS = 1.5;

/** Turns pieces that stand on y = 0 to where they sit on the engine. */
function placement({ at, out, turn, lead }: Spot, scale: number): Matrix4 {
  const foot = new Vector3(...at);
  const aim = new Quaternion().setFromUnitVectors(UP, new Vector3(...out).normalize());
  const place = new Matrix4().compose(foot, aim, new Vector3(scale, scale, scale));
  let angle = (turn ?? 0) * RAD;
  if (turn === undefined && lead?.length) {
    // A cable that leaves sideways, along X, goes the way of the loom
    const way = new Vector3(...lead[0]).applyMatrix4(place.clone().invert());
    angle = Math.atan2(-way.z, way.x);
  }
  return place.multiply(new Matrix4().makeRotationY(angle));
}

/** Where the cable leaves a device, and a unit vector along it. */
function exitOf({ exit }: Body, place: Matrix4): readonly [Vector3, Vector3] {
  return [new Vector3(...exit.at).applyMatrix4(place), new Vector3(...exit.out).transformDirection(place)];
}

/** Center line of the cable of one device, from its plug to the loom. */
export function leadOf({ shape }: Device, spot: Spot, scale: number): Vec3[] {
  if (!spot.lead?.length) return [];
  const [exit, out] = exitOf(bodyOf(shape), placement(spot, scale));
  return [
    exit.toArray(),
    exit
      .clone()
      .addScaledVector(out, 0.09 * scale)
      .toArray(),
    ...spot.lead,
  ];
}

/** The whole harness as one part: loom, clamps, cables, plugs and sensors. */
export function buildHarness(p: Part, wiring: WiringDefinition): void {
  const { scale, cover, runs, devices } = wiring;
  const tube = (path: readonly Vec3[], r: number, sides: number): BufferGeometry => {
    if (cover.pitch) return Kit.conduit(path, r, Math.max(cover.pitch, r * 0.7), sides);
    return Kit.tube(path, r, Math.max(4, Math.ceil((Kit.curveThrough(path).getLength() / scale) * 4)), sides);
  };
  const pins = pinsOf(devices);
  for (const { path, r } of runs) {
    p.add(cover.finish, tube(path, r, 8));
    p.add('zinc', clamps(path, r, scale));
  }
  for (const device of devices) {
    for (const spot of device.spots) {
      const place = placement(spot, scale);
      for (const [finish, ...pieces] of bodyOf(device.shape).pieces) {
        p.add(finish, pieces.map((piece) => piece.applyMatrix4(place))); // prettier-ignore
      }
      const lead = leadOf(device, spot, scale);
      if (lead.length)
        addLead(p, pins.get(device.id) ?? [], lead, scale, (path, r) => p.add(cover.finish, tube(path, r, 6)));
      p.anchors.push([...spot.at]);
    }
  }
}

/** Radius of a wire with its insulation. Thin ones are drawn a little thicker, or they would not show. */
const wireRadius = (gauge: number) => Math.min(0.04, 0.012 * Math.cbrt(gauge / 0.5));

/** Bare wires at the plug, then the sleeve, and a wrapped joint where it meets the loom. */
function addLead(
  p: Part,
  pins: readonly Pin[],
  lead: readonly Vec3[],
  scale: number,
  sleeve: (path: readonly Vec3[], r: number) => void,
): void {
  const seen = pins.filter(({ wire: [, role] }) => role !== 'E').slice(0, SEEN);
  const thick = Math.max(...seen.map(({ gauge }) => wireRadius(gauge) * scale));
  const spread = seen.length > 1 ? thick * 1.35 : 0;
  const r = Math.max(0.026 * scale, spread + thick * 1.1);
  const [exit, bend] = lead.map((point) => new Vector3(...point));
  const along = bend.clone().sub(exit);
  const across = new Vector3(along.y, along.z, along.x).cross(along).normalize();
  const beside = along.clone().cross(across).normalize();
  seen.forEach(({ wire: [color], gauge }, i) => {
    const a = (i / seen.length) * Math.PI * 2;
    const shift = across.clone().multiplyScalar(Math.cos(a) * spread).addScaledVector(beside, Math.sin(a) * spread); // prettier-ignore
    const from = exit.clone().addScaledVector(along, -0.15).add(shift);
    const bare = wire(wireRadius(gauge) * scale, along.length() * 1.2);
    p.add(PAINT[color.slice(0, 2) as WireColor], Kit.aim(bare, from.toArray(), along.toArray()));
  });
  sleeve([bend.toArray(), ...lead.slice(2)], r);
  const [before, end] = lead.slice(-2).map((point) => new Vector3(...point));
  const back = before.sub(end);
  p.add('rubber', Kit.aim(Kit.cyl(r * 1.35, 0.12 * scale, 'y', 8), end.toArray(), back.toArray()));
}

const wire = (r: number, length: number) => Kit.at(Kit.cyl(r, length, 'y', 5, 0), 0, length / 2, 0);

function clamps(path: readonly Vec3[], r: number, scale: number): BufferGeometry[] {
  const curve = Kit.curveThrough(path);
  const count = Math.max(1, Math.round(curve.getLength() / (CLAMPS * scale)));
  return Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count;
    const ring = Kit.at(Kit.ring(r * 0.9, r * 1.28, 0.1 * scale, 'y', 10), 0, 0, 0);
    return Kit.aim(ring, curve.getPointAt(u).toArray(), curve.getTangentAt(u).toArray());
  });
}
