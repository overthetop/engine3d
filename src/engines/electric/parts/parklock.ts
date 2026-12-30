import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims } from '../dims';
import { boltsOn, hull } from '../shapes';
import { LOCK } from './reduction';

const [ix, iy] = dims.idler;
/** Pivot of the pawl, left of the counter shaft. */
const PIVOT: Vec2 = [ix - 0.52, iy + 0.28];
/** Direction from the counter shaft to the tooth of the pawl. */
const TOOTH = 1.75;

/** Parking lock: a pawl beside the slotted wheel, moved by a small motor through a sprung cone. */
export function parklock(p: Part): void {
  const at = (r: number, a = TOOTH): Vec2 => [ix + Math.cos(a) * r, iy + Math.sin(a) * r];
  const [nose, tail] = [at(0.52), at(0.545, 1.2)];
  const lever = (z: number) => {
    const first = Kit.poly(hull([[...PIVOT, 0.085], [...nose, 0.065]])); // prettier-ignore
    const second = Kit.poly(hull([[...nose, 0.065], [...tail, 0.045]])); // prettier-ignore
    return [Kit.hole(first, ...PIVOT, 0.045), second].map((shape) =>
      Kit.at(Kit.ext(shape, 0.1, { bevel: 0.01 }), 0, 0, z),
    );
  };
  p.add('forged', lever(LOCK.z));
  // The tooth stops short of the wheel while the car drives
  p.add('steel', Kit.aim(Kit.at(Kit.box(0.09, 0.09, 0.095, 0.012), 0, 0, 0), [...at(LOCK.r + 0.055), LOCK.z], [Math.cos(TOOTH), Math.sin(TOOTH), 0])); // prettier-ignore
  p.add('steel', Kit.at(Kit.cyl(0.045, 0.5, 'z', 24), ...PIVOT, LOCK.z + 0.12));
  p.add('blued', Kit.at(Kit.coil(0.07, 0.011, 0.12, 4, 48).rotateX(Math.PI / 2), ...PIVOT, LOCK.z + 0.08));
  const [cx, cy] = at(0.625, 1.25);
  p.add(
    'steel',
    Kit.at(Kit.cyl(0.018, 0.5, 'z', 16), cx, cy, LOCK.z + 0.28),
    Kit.at(Kit.lathe([[0.018, 0], [0.045, 0], [0.045, 0.09], [0.022, 0.2], [0.018, 0.2]], 28, 'z'), cx, cy, LOCK.z + 0.02), // prettier-ignore
  );
  p.add('blued', Kit.at(Kit.coil(0.036, 0.007, 0.2, 7, 60).rotateX(Math.PI / 2), cx, cy, LOCK.z + 0.23));
  actuator(p, cx, cy);
  p.anchors.push([cx, 1.5, -1.72], [...nose, LOCK.z]);
}

/** Electric actuator on top of the gear housing, with its gear box, motor and plug. */
function actuator(p: Part, x: number, y: number): void {
  const top = iy + 0.8;
  p.add('satin', Kit.at(Kit.cyl(0.05, top - y + 0.06, 'y', 24), x, (y + top) / 2, -1.52));
  p.add('satin', Kit.at(Kit.box(0.05, 0.05, 0.14, 0.01), x, y, -1.54));
  p.add('alu', Kit.at(Kit.cyl(0.15, 0.1, 'y', 32), x, top + 0.02, -1.52));
  p.add(
    'black',
    Kit.loft([
      { y: top + 0.07, w: 0.62, d: 0.44, r: 0.1, x: x + 0.1, z: -1.56 },
      { y: top + 0.22, w: 0.62, d: 0.44, r: 0.1, x: x + 0.1, z: -1.56 },
      { y: top + 0.25, w: 0.57, d: 0.39, r: 0.09, x: x + 0.1, z: -1.56 },
    ]),
  );
  p.add('satin', Kit.at(Kit.cyl(0.13, 0.4, 'x', 32), x + 0.6, top + 0.17, -1.56));
  p.add('black', Kit.at(Kit.cyl(0.14, 0.06, 'x', 32), x + 0.44, top + 0.17, -1.56));
  p.add('plastic', Kit.at(Kit.box(0.16, 0.13, 0.2, 0.014), x + 0.1, top + 0.15, -1.85));
  p.add('dark', Kit.at(Kit.box(0.12, 0.09, 0.02, 0.004), x + 0.1, top + 0.15, -1.955));
  const corners = [-0.16, 0.36].flatMap((dx) => [-1.72, -1.4].map((z): Vec2 => [x + dx, z]));
  for (const [cx, z] of corners)
    p.add(
      'zinc',
      Kit.bolt(0.024, 0.03).map((g) => Kit.at(g, cx, top + 0.245, z)),
    );
  p.add('alu', boltsOn([PIVOT], -1.62, 1, 0.03));
}
