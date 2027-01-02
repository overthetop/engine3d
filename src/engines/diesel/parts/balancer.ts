/* Two shafts beside the crankshaft that turn twice as fast, and cancel the second-order shaking of four pistons. */
import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { BALANCE, meshTurn } from '../drives';
import type { DieselMoving } from '../moving';

const HELIX = 12;
/** Middles of the two roller bearings of a shaft, and its front end. */
const BEARINGS = [-1.44, 0.62];
const FRONT = 0.72;

const angleOf = ([ax, ay]: Vec2, [bx, by]: Vec2) => Math.atan2(by - ay, bx - ax);
const idlerTurn = meshTurn(BALANCE.crank, BALANCE.idler, angleOf([0, 0], BALANCE.idlerAt));

/** The first shaft, on the exhaust side. An idler gear between it and the crankshaft turns it around. */
export function balancer1(p: Part, moving: DieselMoving): void {
  const { idler, idlerAt, first, width, z } = BALANCE;
  const spin = turning(moving, p.addGroup(...idlerAt), -BALANCE.crank.teeth / idler.teeth);
  p.mesh('forged', [Kit.at(Kit.helicalGear(idler, width, -HELIX, 0.08), 0, 0, z, 0, 0, idlerTurn)], spin);
  p.mesh('steel', [Kit.at(Kit.ring(0.06, 0.1, 0.1, 'z', 20), 0, 0, z)], spin);
  p.add('steel', Kit.at(Kit.cyl(0.058, 0.18, 'z', 16), ...idlerAt, z), Kit.at(Kit.hex(0.07, 0.03, 'z'), ...idlerAt, z + 0.1)); // prettier-ignore
  shaft(p, moving, first, 2, meshTurn({ ...idler, turn: idlerTurn }, BALANCE.shaft, angleOf(idlerAt, first)));
  p.anchors.push([...idlerAt, z]);
}

/** The second shaft, on the intake side. The gear of the crankshaft drives it directly. */
export function balancer2(p: Part, moving: DieselMoving): void {
  shaft(p, moving, BALANCE.second, -2, meshTurn(BALANCE.crank, BALANCE.shaft, angleOf([0, 0], BALANCE.second)));
}

function shaft(p: Part, moving: DieselMoving, at: Vec2, ratio: 2 | -2, turn: number): void {
  const spin = turning(moving, p.addGroup(...at), ratio);
  const put = (g: BufferGeometry, z: number) => Kit.at(g, 0, 0, z);
  const side = ratio > 0 ? HELIX : -HELIX;
  p.mesh('forged', [Kit.at(Kit.helicalGear(BALANCE.shaft, BALANCE.width, side, 0.12), 0, 0, BALANCE.z, 0, 0, turn)], spin); // prettier-ignore
  p.mesh('forged', [put(Kit.ring(0.06, 0.13, 0.05, 'z', 26), BALANCE.z), put(Kit.cyl(0.085, FRONT - BALANCE.z, 'z', 22), (FRONT + BALANCE.z) / 2)], spin); // prettier-ignore
  // Weights below the shaft while the pistons stand at their dead centers
  const weight = new Shape();
  weight.absarc(0, 0, 0.165, Math.PI, Math.PI * 2, false);
  weight.absarc(0, 0, 0.08, 0, Math.PI, false);
  p.mesh('forged', [put(Kit.ext(weight, 0.46, { bevel: 0.016, curve: 14 }), -1.05), put(Kit.ext(weight, 0.46, { bevel: 0.016, curve: 14 }), 0.2)], spin); // prettier-ignore
  for (const z of BEARINGS) {
    p.add('black', Kit.at(Kit.ring(0.18, 0.212, 0.15, 'z', 24), ...at, z));
    p.mesh('steel', [put(Kit.ring(0.08, 0.13, 0.16, 'z', 28), z), ...Kit.circle(12, 0.155).map(([x, y]) => Kit.at(Kit.cyl(0.022, 0.12, 'z', 5, 0), x, y, z))], spin); // prettier-ignore
    p.anchors.push([...at, z]);
  }
}
