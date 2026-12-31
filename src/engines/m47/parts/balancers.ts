import { type Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { BALANCER, DRIVEN, meshTurn, OIL_PUMP, PAIR, RING } from '../chain';
import type { M47Moving } from '../moving';
import { CAP_Y } from './caps';

/** Front and rear end of the housing. */
const [FRONT, REAR] = [0.93, -1.0];
/** Where the shafts are carried, and the middle of the weight between them. */
const BEARINGS = [0.86, -0.92];
const WEIGHT = { z: -0.03, length: 1.5 };
/** Where the pump draws its oil, in the deep part of the pan. */
const SUMP: Vec3 = [0, -1.6, -1.0];

/** A module below the crankshaft: two shafts with off-center weights in one housing, and the oil pump in front of it. */
export function balancers(p: Part, moving: M47Moving): void {
  const shafts = [BALANCER.first, BALANCER.second].map(([x, y]) => {
    const spin = p.addGroup(x, y);
    p.mesh('forged', [Kit.at(Kit.ext(weight(), WEIGHT.length, { bevel: 0.02, curve: 14 }), 0, 0, WEIGHT.z)], spin);
    p.mesh('steel', BEARINGS.map((z) => Kit.at(Kit.cyl(0.1, 0.16, 'z', 28), 0, 0, z)), spin); // prettier-ignore
    return spin;
  });
  moving.balancers = shafts.map((spin, i) => ({ spin, ratio: i ? 2 : -2 }));
  gears(p, shafts);
  housing(p);
  oilPump(p);
  p.anchors.push([...BALANCER.first, 0], [...BALANCER.second, 0], [...OIL_PUMP, 1.8]);
}

/** The large gear meets the ring on the crankshaft. Behind it, two equal gears join the shafts. */
function gears(p: Part, [first, second]: Group[]): void {
  const down = Math.atan2(BALANCER.first[1], BALANCER.first[0]);
  p.mesh('satin', [
    Kit.at(Kit.helicalGear(DRIVEN, 0.11, -12, 0.09), 0, 0, RING.z, 0, 0, meshTurn(RING, DRIVEN, down)),
    Kit.at(Kit.helicalGear(PAIR, 0.08, 20, 0.07), 0, 0, PAIR.z),
  ], first); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.092, 0.34, 'z', 24), 0, 0, 1.05)], first);
  p.mesh('satin', [Kit.at(Kit.helicalGear(PAIR, 0.08, -20, 0.07), 0, 0, PAIR.z, 0, 0, meshTurn(PAIR, PAIR, Math.PI))], second); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.cyl(0.075, 0.14, 'z', 24), 0, 0, 0.98)], second);
}

function housing(p: Part): void {
  const [x, y] = BALANCER.first;
  const round = (grow: number) => Kit.hull([[-x, y, BALANCER.r + grow], [x, y, BALANCER.r + grow]]).filter((_, i) => i % 3 === 0); // prettier-ignore
  // Open at the bottom, so that the oil runs out
  const shell = Kit.poly([...round(0.045)]);
  shell.holes.push(Kit.holeOf(round(0.015)));
  for (const [from, to] of [
    [0.78, FRONT],
    [0.4, 0.5],
    [-0.16, -0.06],
    [-0.6, -0.5],
    [REAR, -0.85],
  ])
    p.add('diecast', Kit.at(Kit.ext(shell, to - from, { bevel: 0.008, curve: 2 }), 0, 0, (from + to) / 2));
  const roof: Vec2[] = round(0.045).filter(([, h]) => h > y + 0.02);
  const under = round(0.015).filter(([, h]) => h > y + 0.02);
  const byX = (list: Vec2[]) => list.toSorted((a, b) => b[0] - a[0]);
  p.add('diecast', Kit.at(Kit.ext(Kit.poly([...byX(roof), ...byX(under).reverse()]), FRONT - REAR, { bevel: 0.004 }), 0, 0, (FRONT + REAR) / 2)); // prettier-ignore
  for (const z of BEARINGS) for (const side of [-1, 1]) p.add('bronze', Kit.at(Kit.ring(0.102, 0.12, 0.13, 'z', 28), side * x, y, z), Kit.at(Kit.ring(0.12, BALANCER.r + 0.018, 0.12, 'z', 28), side * x, y, z)); // prettier-ignore
  // Feet bolted to the bearing caps of the crankshaft
  for (const z of [0.88, 0, -0.91]) {
    for (const side of [-1, 1]) {
      p.add('diecast', Kit.at(Kit.box(0.14, CAP_Y - y - 0.19, 0.11, 0.02), side * 0.16, (CAP_Y + y + 0.18) / 2, z));
      p.add('zinc', Kit.boltAt(0.03, 0.045, side * 0.27, y + 0.215, z));
    }
    p.add('diecast', Kit.at(Kit.box(0.64, 0.05, 0.11, 0.015), 0, y + 0.19, z));
  }
}

/** Half a cylinder below the axis, with a slim back. */
function weight(): Shape {
  const s = new Shape();
  s.absarc(0, 0, BALANCER.r, Math.PI + 0.12, -0.12, false);
  s.lineTo(0.09, 0.03);
  s.absarc(0, 0, 0.085, 0.3, Math.PI - 0.3, false);
  s.lineTo(-0.09, 0.03);
  return s;
}

/** Gear pump with its pressure valve, and the pipe with a strainer that reaches down into the pan. */
function oilPump(p: Part): void {
  const [x, y] = OIL_PUMP;
  const body = Kit.poly(Kit.hull([[x, y, 0.2], [x - 0.16, y - 0.02, 0.19]]).filter((_, i) => i % 3 === 0)); // prettier-ignore
  p.add('diecast', Kit.at(Kit.ext(body, 0.36, { bevel: 0.016, curve: 2 }), 0, 0, 1.79));
  p.add('satin', Kit.at(Kit.ext(body, 0.03, { bevel: 0.004, curve: 2 }), 0, 0, 1.985));
  p.add('steel', Kit.at(Kit.cyl(0.045, 0.3, 'z', 16), x, y, 1.98));
  for (const [dx, dy] of [[0.14, 0.1], [0.14, -0.1], [-0.28, 0.12], [-0.28, -0.14], [-0.07, 0.16], [-0.07, -0.18]]) p.add('zinc', Kit.at(Kit.hex(0.024, 0.03, 'z'), x + dx, y + dy, 2.01)); // prettier-ignore
  // Pressure valve: a piston and a spring behind a screw plug
  p.add('diecast', Kit.at(Kit.cyl(0.075, 0.34, 'x', 20), x + 0.3, y - 0.04, 1.76));
  p.add('zinc', Kit.at(Kit.hex(0.07, 0.05, 'x'), x + 0.49, y - 0.04, 1.76));
  // Arms up to the front bearing cap
  for (const side of [-1, 1]) {
    p.add('diecast', Kit.at(Kit.box(0.11, 0.42, 0.11, 0.02), side * 0.27, -0.67, 1.84));
    p.add('zinc', Kit.boltAt(0.036, 0.05, side * 0.27, -0.88, 1.84, Math.PI));
  }
  p.add('satin', Kit.tube([[x - 0.16, y - 0.1, 1.64], [-0.36, -1.24, 1.5], [-0.52, -1.32, 1.1], [-0.52, -1.36, 0.2], [-0.4, -1.4, -0.5], [-0.12, -1.44, -0.92], [SUMP[0], -1.5, SUMP[2]], SUMP], 0.075, 60, 16)); // prettier-ignore
  p.add('satin', Kit.at(Kit.lathe([[0.22, -0.05], [0.24, -0.045], [0.23, -0.01], [0.12, 0.03], [0.08, 0.06]], 32), ...SUMP)); // prettier-ignore
  p.add('forged', Kit.at(Kit.cyl(0.22, 0.01, 'y', 30, 0), SUMP[0], SUMP[1] - 0.044, SUMP[2]));
  for (let i = -3; i <= 3; i++) {
    const reach = Math.sqrt(0.215 ** 2 - (i * 0.058) ** 2) * 2;
    p.add('bolt', Kit.at(Kit.box(0.008, 0.008, reach, 0), SUMP[0] + i * 0.058, SUMP[1] - 0.052, SUMP[2]), Kit.at(Kit.box(reach, 0.008, 0.008, 0), SUMP[0], SUMP[1] - 0.052, SUMP[2] + i * 0.058)); // prettier-ignore
  }
}
