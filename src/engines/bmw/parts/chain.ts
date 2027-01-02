import { chainLinks, sprocket } from '../../../modeling/chain';
import { chainGuide, guideBolt } from '../../../modeling/chain-guides';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { PUMP_DRIVE, TIMING } from '../chain';
import type { BmwMoving } from '../moving';

const { z, loop } = TIMING;
/** The two rows of rollers. */
const ROWS = [-0.035, 0.035];
const [CRANK, INTAKE, EXHAUST] = [0, 1, 2];

/** Double roller chain from the crankshaft to both camshafts. */
export function timingchain(p: Part, moving: BmwMoving): void {
  moving.timingChain = chainLinks(p, loop, ROWS, 1);
  p.anchors.push([0, 3.85, z], [0.5, 1.8, z]);
}

/** Wheels on the nose of the crankshaft: two rows for the timing chain, one for the oil pump. */
export function crankwheel(p: Part, moving: BmwMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('forged', ROWS.map((dz) => Kit.at(sprocket(loop, CRANK, 0.132, false), 0, 0, z + dz)), spin); // prettier-ignore
  p.mesh('forged', [Kit.at(sprocket(PUMP_DRIVE.loop, 0, 0.132, false), 0, 0, PUMP_DRIVE.z)], spin);
  p.anchors.push([0, 0.2, z]);
}

/** The two wheels of the camshafts, each on a hub with slanted teeth inside for the VANOS shaft. */
export function camwheels(p: Part, moving: BmwMoving): void {
  for (const i of [INTAKE, EXHAUST]) {
    const wheel = loop.wheels[i];
    const spin = turning(moving, p.addGroup(wheel.x, wheel.y), 0.5);
    p.mesh('forged', ROWS.map((dz) => Kit.at(sprocket(loop, i, 0.15, true), 0, 0, z + dz)), spin); // prettier-ignore
    p.mesh('satin', [Kit.at(Kit.ring(0.1, 0.165, 0.2, 'z', 32), 0, 0, z)], spin);
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2;
      p.mesh('steel', [Kit.at(Kit.box(0.014, 0.022, 0.2, 0), 0, 0.097, z, 0, 0.3).rotateZ(a)], spin);
    }
    // Six screws clamp the wheel to its hub, over a diaphragm spring
    p.mesh('zinc', [Kit.at(Kit.ring(0.1, 0.2, 0.012, 'z', 32, 0), 0, 0, z + 0.075)], spin);
    p.mesh('bolt', Kit.circle(6, 0.18, 0.26).map(([x, y]) => Kit.at(Kit.hex(0.02, 0.03, 'z'), x, y, z + 0.095)), spin); // prettier-ignore
    p.anchors.push([wheel.x, wheel.y, z + 0.1]);
  }
}

/** Aluminum rail beside the run that pulls, on the intake side. */
export function guiderail(p: Part): void {
  const at = chainGuide(p, TIMING, [CRANK, INTAKE], 0.08, 0.9);
  for (const t of [0.13, 0.5, 0.85]) guideBolt(p, at(t, 0.1));
  p.anchors.push(at(0.3, 0.1), at(0.8, 0.1));
}

/** Two rails on the slack run, on the exhaust side: a long one that swings on a bolt, and a short one above it. */
export function tensionrails(p: Part): void {
  const at = chainGuide(p, TIMING, [EXHAUST, CRANK], 0.4, 0.93);
  chainGuide(p, TIMING, [EXHAUST, CRANK], 0.09, 0.34);
  for (const t of [0.13, 0.3, 0.9]) guideBolt(p, at(t, 0.1));
  // Holes in the long rail that let the oil through to the chain
  for (const t of [0.5, 0.62, 0.74]) p.add('dark', Kit.at(Kit.cyl(0.014, 0.115, 'x', 8), ...at(t, 0.075)));
  p.anchors.push(at(0.2, 0.1), at(0.7, 0.1));
}

/** Point on the long rail where the tensioner presses. */
const PRESS: Vec2 = (() => {
  const [crank, , exhaust] = loop.wheels;
  const t = 0.52;
  return [exhaust.x + (crank.x - exhaust.x) * t - exhaust.r + (exhaust.r - crank.r) * t - 0.13, exhaust.y + (crank.y - exhaust.y) * t]; // prettier-ignore
})();

/** Piston with oil pressure and a spring behind it. It screws into the case from outside, with a sealing ring. */
export function tensioner(p: Part): void {
  const [x, y] = PRESS;
  p.add('steel', Kit.at(Kit.cyl(0.07, 0.16, 'x', 20, 0.01), x - 0.05, y, z));
  p.add('satin', Kit.at(Kit.cyl(0.115, 0.2, 'x', 24), x - 0.2, y, z));
  for (let i = 0; i < 6; i++) p.add('satin', Kit.at(Kit.ring(0.112, 0.125, 0.012, 'x', 24, 0.004), x - 0.13 - i * 0.026, y, z)); // prettier-ignore
  p.add('copper', Kit.at(Kit.ring(0.128, 0.155, 0.02, 'x', 28), x - 0.31, y, z));
  p.add('zinc', Kit.at(Kit.hex(0.16, 0.09, 'x'), x - 0.365, y, z));
  p.anchors.push([x - 0.36, y, z]);
}
