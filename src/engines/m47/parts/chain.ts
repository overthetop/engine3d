import { type BufferGeometry, Shape } from 'three';
import { chainLinks, type ChainLoop, sprocket } from '../../../modeling/chain';
import { chainGuide, chainTensioner, guideBolt } from '../../../modeling/chain-guides';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { HP_RATIO, LOWER, OIL_DRIVE, OIL_TEETH, UPPER } from '../chain';
import type { M47Moving } from '../moving';

/** A group that turns around the middle of a chain wheel. */
const spinAt = (p: Part, moving: M47Moving, { wheels }: ChainLoop, i: number, ratio: number) =>
  turning(moving, p.addGroup(wheels[i].x, wheels[i].y), ratio);
const along = (z: number, ...list: BufferGeometry[]) => list.map((g) => Kit.at(g, 0, 0, z));

/** Sleeve on the front of the crankshaft with the teeth for both chains, held by a small key. */
export function crankwheel(p: Part, moving: M47Moving): void {
  const spin = spinAt(p, moving, LOWER.loop, 0, 1);
  p.mesh('forged', [...along(LOWER.z, sprocket(LOWER.loop, 0, 0.172, false)), ...along(OIL_DRIVE.z, sprocket(OIL_DRIVE.loop, 1, 0.172, false))], spin); // prettier-ignore
  p.mesh('steel', [...along(2.115, Kit.ring(0.172, 0.21, 0.2, 'z', 30)), ...along(2.36, Kit.ring(0.172, 0.235, 0.3, 'z', 36))], spin); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.box(0.05, 0.04, 0.065, 0.004), 0, 0.18, 2.3)], spin);
  p.anchors.push([0, 0.2, LOWER.z]);
}

/** Chain of the oil pump, and the wheel on the shaft of the pump. */
export function pumpchain(p: Part, moving: M47Moving): void {
  const spin = spinAt(p, moving, OIL_DRIVE.loop, 0, OIL_TEETH.crank / OIL_TEETH.pump);
  p.mesh('forged', along(OIL_DRIVE.z, sprocket(OIL_DRIVE.loop, 0, 0.03, false)), spin);
  p.mesh('bolt', along(OIL_DRIVE.z + 0.035, Kit.hex(0.055, 0.05, 'z')), spin);
  moving.oil = chainLinks(p, OIL_DRIVE.loop, [0], 1);
  p.anchors.push([0.1, -1.02, OIL_DRIVE.z], [0.25, -0.5, OIL_DRIVE.z]);
}

/** Chain from the crankshaft to the high-pressure pump. */
export function lowerchain(p: Part, moving: M47Moving): void {
  moving.lower = chainLinks(p, LOWER.loop, [0], 1);
  p.anchors.push([0.5, 0.7, LOWER.z]);
}

/** Chain from the high-pressure pump to the intake camshaft. */
export function upperchain(p: Part, moving: M47Moving): void {
  moving.upper = chainLinks(p, UPPER.loop, [0]);
  p.anchors.push([0.64, 2.5, UPPER.z]);
}

/** Double wheel on the cone of the high-pressure pump, for the lower and the upper chain, with its long nut. */
export function pumpwheel(p: Part, moving: M47Moving): void {
  const spin = spinAt(p, moving, LOWER.loop, 1, HP_RATIO);
  p.mesh('forged', [...along(LOWER.z, sprocket(LOWER.loop, 1, 0.07, false)), ...along(UPPER.z, sprocket(UPPER.loop, 0, 0.07, false))], spin); // prettier-ignore
  p.mesh('steel', [...along(2.23, Kit.ring(0.07, 0.2, 0.13, 'z', 30)), ...along(2.315, Kit.cyl(0.13, 0.03, 'z', 24))], spin); // prettier-ignore
  p.mesh('zinc', along(2.37, Kit.hex(0.085, 0.09, 'z')), spin);
  p.anchors.push([0.95, 1.38, UPPER.z]);
}

/** Wheel on the intake camshaft. Long slots let it turn a little, so that the valve timing can be set. */
export function camwheel(p: Part, moving: M47Moving): void {
  const spin = spinAt(p, moving, UPPER.loop, 1, 0.5);
  p.mesh('forged', along(UPPER.z, sprocket(UPPER.loop, 1, 0.08, true)), spin);
  p.mesh('steel', along(2.31, Kit.ring(0.05, 0.16, 0.05, 'z', 30)), spin);
  const slot = (turn: number) => {
    const s = new Shape();
    s.absarc(0, 0, 0.128, turn - 0.36, turn + 0.36, false);
    s.absarc(0, 0, 0.092, turn + 0.36, turn - 0.36, true);
    return Kit.at(Kit.ext(s, 0.004, { bevel: 0, curve: 6 }), 0, 0, 2.336);
  };
  const turns = [0, 1, 2, 3].map((i) => (i * Math.PI) / 2);
  p.mesh('dark', turns.map(slot), spin);
  p.mesh('bolt', turns.flatMap((a) => [Kit.cyl(0.036, 0.03, 'z', 14), Kit.at(Kit.hex(0.022, 0.034, 'z'), 0, 0, 0.004)].map((g) => Kit.at(g, Math.cos(a) * 0.11, Math.sin(a) * 0.11, 2.352))), spin); // prettier-ignore
  p.anchors.push([0.33, 3.59, UPPER.z]);
}

type Drive = typeof LOWER;
/** Where the tensioner presses on the loose run, as a share of its length. */
const PRESS = 0.66;

/** The run that pulls slides along a fixed rail. The loose run is held by a rail that can swing. */
function guides(p: Part, drive: Drive): void {
  const tight = chainGuide(p, drive, [0, 1], 0.1, 0.9);
  for (const share of [0.18, 0.82]) guideBolt(p, tight(share, 0.1));
  const slack = chainGuide(p, drive, [1, 0], 0.1, 0.9);
  guideBolt(p, slack(0.15, 0.1));
  p.anchors.push(tight(0.5, 0.1), slack(0.5, 0.1));
}
export const lowerguides = (p: Part): void => guides(p, LOWER);
export const upperguides = (p: Part): void => guides(p, UPPER);

/** Two equal pistons under oil pressure. Each presses the swinging rail of one chain against it. */
export function tensioners(p: Part): void {
  const press = (drive: Drive, way: Vec2) => {
    const { wheels } = drive.loop;
    const [a, b] = [wheels[1], wheels[0]];
    const long = Math.hypot(b.x - a.x, b.y - a.y);
    const [ux, uy] = [(b.x - a.x) / long, (b.y - a.y) / long];
    // The loose run lies to the right of the way from the driven wheel to the driving one
    const away = a.r + (b.r - a.r) * PRESS + 0.12;
    const at = [a.x + ux * long * PRESS + uy * away, a.y + uy * long * PRESS - ux * away, drive.z] as const;
    chainTensioner(p, at, way, 0.8);
    p.anchors.push(at);
  };
  press(LOWER, [-0.82, 0.57]);
  press(UPPER, [-1, -0.25]);
}
