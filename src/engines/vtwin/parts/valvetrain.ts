/* Camshaft, tappets and pushrods, and what holds and seals them. */
import { Matrix4, Quaternion, Vector3 } from 'three';
import { RAD } from '../../../math';
import type { Finish } from '../../../modeling/finishes';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2, Vec3 } from '../../../types';
import { dims, PLANES } from '../dims';
import { CAM_GEAR, CAM_TURN } from '../drives';
import type { VTwinMoving } from '../moving';
import { CYLINDERS, pushrodEnds, sideOf, SLOPE, tappetFrame } from '../shapes';

const KINDS = [0, 1] as const;

/** One camshaft with four lobes, and the gear that the crankshaft turns at half speed. */
export function camshaft(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(0, dims.camY), -0.5);
  const lobes = CYLINDERS.flatMap((c) => KINDS.map((e) => lobe(c, e)));
  p.mesh('lobe', lobes, spin);
  const shaft = (r: number, z0: number, z1: number) => Kit.at(Kit.cyl(r, z1 - z0, 'z', 26), 0, 0, (z0 + z1) / 2);
  p.mesh('satin', [shaft(0.08, 0.55, 0.76), shaft(0.105, 0.75, 1.32), shaft(0.08, 1.41, 1.64)], spin);
  const gear = Kit.gear(CAM_GEAR.r + 0.015, CAM_GEAR.teeth, 0.095, { bore: 0.09, holes: 5, holeR: 0.05, holeAt: 0.2, depth: 0.034 }); // prettier-ignore
  p.mesh('forged', [Kit.at(gear, 0, 0, PLANES.gears, 0, 0, CAM_TURN)], spin);
  const mark = Kit.at(Kit.cyl(0.014, 0.006, 'z', 10, 0), 0, -(CAM_GEAR.r - 0.05), PLANES.gears + 0.048);
  p.mesh('dark', [mark], spin);
  p.anchors.push([0, dims.camY, 1.05]);
}

/** Radius of the roller that runs on a lobe. */
const ROLLER = 0.085;

/** Outline of a lobe, turned so that its tip is under the tappet when the valve is fully open. */
function lobe(c: number, e: 0 | 1) {
  const [open, close] = e ? [dims.evoDeg, dims.evcDeg] : [dims.ivoDeg, dims.ivcDeg];
  const half = (close - open) / 4;
  const points = Array.from({ length: 72 }, (_, i): Vec2 => {
    const a = (i / 72) * Math.PI * 2;
    const q = (a > Math.PI ? a - Math.PI * 2 : a) / (half * RAD);
    const lifts = Math.abs(q) < 1;
    // Way of the middle of the roller, and from there back to where the roller touches
    const r = dims.camBase + ROLLER + (lifts ? dims.camLift * Math.cos((q * Math.PI) / 2) ** 2 : 0);
    const slope = lifts ? (-dims.camLift * Math.sin(q * Math.PI) * Math.PI) / 2 / (half * RAD) : 0;
    const k = ROLLER / Math.hypot(r, slope);
    const [out, along] = [r * (1 - k), slope * k];
    return [Math.cos(a) * out - Math.sin(a) * along, Math.sin(a) * out + Math.cos(a) * along];
  });
  const towards = 90 - sideOf(c) * dims.tappetDeg;
  const turn = (towards - ((open + close) / 2 + dims.tdcOffset[c]) / 2) * RAD;
  return Kit.at(Kit.ext(Kit.poly(points), 0.1, { bevel: 0.006 }), 0, 0, dims.lobeZ[c][e], 0, 0, turn);
}

/** Needle bearing in the crankcase, and the washers that set the endplay of the camshaft. */
export function cambearing(p: Part): void {
  const at = (g: ReturnType<typeof Kit.ring>, z: number) => Kit.at(g, 0, dims.camY, z);
  p.add('satin', at(Kit.ring(0.112, 0.134, 0.14, 'z', 32), 0.63));
  p.add('steel', Kit.circle(20, 0.0965).map(([x, y]) => Kit.at(Kit.cyl(0.0145, 0.12, 'z', 8, 0), x, dims.camY + y, 0.63))); // prettier-ignore
  const plate = Kit.poly(
    Kit.hull([
      [0, 0, 0.15],
      [0.17, 0.05, 0.03],
      [-0.17, -0.05, 0.03],
    ]),
  );
  Kit.hole(plate, 0, 0, 0.084);
  p.add('bronze', at(Kit.ext(plate, 0.014, { bevel: 0.002 }), 0.711));
  p.add('steel', at(Kit.ring(0.082, 0.135, 0.016, 'z', 32, 0.002), 0.729));
  p.anchors.push([0, dims.camY, 0.72]);
}

/** Hydraulic tappets with rollers. y = 0 is where the roller touches the lobe. */
export function tappets(p: Part, moving: VTwinMoving): void {
  const r = 0.1065;
  const end = dims.tappetLength;
  moving.tappets = p.instanced(
    {
      satin: [
        Kit.lathe([[0, 0.17], [r, 0.17], [r, 0.3], [r - 0.012, 0.31], [r - 0.012, 0.34], [r, 0.35], [r, end - 0.03], [r - 0.01, end - 0.02], [0.075, end - 0.02], [0.07, end - 0.05], [0, end - 0.06]], 26), // prettier-ignore
        ...[-1, 1].map((s) => Kit.at(Kit.box(0.17, 0.14, 0.03, 0.006), 0, 0.12, s * 0.052)),
      ],
      steel: [
        Kit.at(Kit.cyl(ROLLER, 0.066, 'z', 24), 0, ROLLER, 0),
        Kit.at(Kit.cyl(0.03, 0.15, 'z', 12), 0, 0.085, 0),
        Kit.at(Kit.ring(0.03, 0.068, 0.03, 'y', 20), 0, end - 0.04, 0),
      ],
    },
    4,
  );
  for (const c of CYLINDERS) for (const e of KINDS) p.anchors.push(alongTappet(c, 0.5, dims.lobeZ[c][e]));
}

function alongTappet(c: number, distance: number, z: number): Vec3 {
  const a = sideOf(c) * dims.tappetDeg * RAD;
  return [Math.sin(a) * distance, dims.camY + Math.cos(a) * distance, z];
}

/** Top of the tappet guides, measured from the camshaft. */
const GUIDE_TOP = 1.07;

/** Billet blocks in which the tappets slide, one for each cylinder, each on its gasket. */
export function tappetguides(p: Part): void {
  for (const c of CYLINDERS) {
    const [z0, z1] = dims.lobeZ[c];
    const z = (z0 + z1) / 2;
    const frame = tappetFrame(c, z);
    const put = (finish: Finish, ...g: ReturnType<typeof Kit.ring>[]) => p.add(finish, ...g.map((each) => each.applyMatrix4(frame))); // prettier-ignore
    const bored = (w: number, d: number, r: number) => {
      const s = Kit.rect(w, d, r);
      for (const dz of [-0.12, 0.12]) Kit.hole(s, 0, dz, 0.122);
      return s;
    };
    const flange = bored(0.6, 0.56, 0.08);
    const gasket = bored(0.61, 0.57, 0.08);
    for (const x of [-0.235, 0.235]) for (const dz of [-0.215, 0.215]) [flange, gasket].forEach((s) => Kit.hole(s, x, dz, 0.022)); // prettier-ignore
    put('friction', Kit.plan(gasket, SLOPE, SLOPE + 0.01, { bevel: 0, curve: 14 }));
    put('polish', Kit.plan(flange, SLOPE + 0.01, SLOPE + 0.075, { bevel: 0.01, curve: 14 }));
    put('polish', Kit.plan(bored(0.34, 0.5, 0.07), SLOPE + 0.06, GUIDE_TOP, { bevel: 0.014, curve: 14 }));
    put('polish', Kit.plan(bored(0.262, 0.46, 0.05), 0.42, SLOPE + 0.02, { bevel: 0.01, curve: 14 }));
    for (const x of [-0.235, 0.235]) for (const dz of [-0.215, 0.215]) put('zinc', Kit.at(Kit.cyl(0.036, 0.016, 'y', 16), x, SLOPE + 0.083, dz), Kit.at(Kit.cyl(0.026, 0.05, 'y', 12), x, SLOPE + 0.11, dz)); // prettier-ignore
    p.anchors.push(alongTappet(c, 0.95, z));
  }
}

/** Where the small screen sits in the gear chest, in line with its slope behind the rear tappet guide. */
const SCREEN: Vec3 = [-0.6, 0, 1.33];

/** Filters the oil on its way to the tappets. Its plug is on top of the chest. */
export function tappetscreen(p: Part): void {
  const top = dims.camY + (SLOPE + Math.sin(dims.tappetDeg * RAD) * SCREEN[0]) / Math.cos(dims.tappetDeg * RAD);
  const at = (g: ReturnType<typeof Kit.ring>, y: number) => Kit.at(g, SCREEN[0], top + y, SCREEN[2]);
  p.add('brass', at(Kit.cyl(0.034, 0.2, 'y', 14), -0.3), at(Kit.ring(0.02, 0.046, 0.02, 'y', 16), -0.19));
  p.add('satin', at(Kit.coil(0.034, 0.006, 0.14, 5, 50, 5), -0.17));
  p.add('zinc', at(Kit.cyl(0.05, 0.1, 'y', 18), 0), at(Kit.cyl(0.066, 0.045, 'y', 20), 0.06));
  p.add('rubber', at(Kit.ring(0.046, 0.064, 0.014, 'y', 20), 0.03));
  p.add('dark', at(Kit.box(0.1, 0.006, 0.014, 0.001), 0.082));
  p.anchors.push([SCREEN[0], top + 0.08, SCREEN[2]]);
}

/** Adjustable pushrods. y = 0 is the lower end, and the length is 1. */
export function pushrods(p: Part, moving: VTwinMoving): void {
  moving.pushrods = p.instanced({ satin: [Kit.lathe([[0, 0.15], [0.037, 0.15], [0.037, 0.965], [0.022, 0.975], [0.03, 0.99], [0.018, 1.004], [0, 1.007]], 14)] }, 4); // prettier-ignore
  // The lower end with its adjuster and locknut stays as it is, while the tube above changes with the length
  moving.pushrodEnds = p.instanced(
    {
      steel: [Kit.lathe([[0, -0.018], [0.018, -0.012], [0.03, 0.012], [0.026, 0.042], [0.022, 0.05], [0.022, 0.42], [0, 0.42]], 12)], // prettier-ignore
      zinc: [Kit.at(Kit.hex(0.034, 0.045), 0, 0.31, 0), Kit.at(Kit.hex(0.044, 0.05), 0, 0.37, 0)],
    },
    4,
  );
  for (const c of CYLINDERS) for (const e of KINDS) p.anchors.push(middle(c, e, 0.6));
}

function middle(c: number, e: 0 | 1, share: number): Vec3 {
  const [from, to] = pushrodEnds(c, e, 0);
  return [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * share) as unknown as Vec3;
}

/** Tubes around the pushrods. The upper half slides into the lower one, so that a pushrod can be reached. */
export function pushrodcovers(p: Part): void {
  const up = new Vector3(0, 1, 0);
  for (const c of CYLINDERS)
    for (const e of KINDS) {
      const [from, to] = pushrodEnds(c, e, 0).map((point) => new Vector3(...point));
      const way = to.clone().sub(from);
      const length = way.length();
      way.normalize();
      // From the top of the guide to the underside of the head's deck
      const a = sideOf(c) * dims.tappetDeg * RAD;
      const lean = way.x * Math.sin(a) + way.y * Math.cos(a);
      const foot = (GUIDE_TOP - 0.02 - (dims.camBase + dims.tappetLength)) / lean;
      const end = length - (dims.tipY - 3.6) / (way.y * Math.cos(dims.bankDeg * RAD) + sideOf(c) * way.x * Math.sin(dims.bankDeg * RAD)); // prettier-ignore
      const m = new Matrix4().compose(from, new Quaternion().setFromUnitVectors(up, way), new Vector3(1, 1, 1));
      const put = (finish: Finish, ...g: ReturnType<typeof Kit.ring>[]) => p.add(finish, ...g.map((each) => each.applyMatrix4(m))); // prettier-ignore
      const tube = (r0: number, r1: number, y0: number, y1: number) => Kit.lathe([[r0, y0], [r1, y0], [r1, y1], [r0, y1], [r0, y0]], 22); // prettier-ignore
      const split = foot + (end - foot) * 0.5;
      put('chrome', tube(0.072, 0.082, foot, split), tube(0.054, 0.063, split - 0.25, end));
      put('chrome', Kit.at(Kit.ring(0.064, 0.096, 0.05, 'y', 22), 0, split, 0), Kit.at(Kit.ring(0.064, 0.09, 0.02, 'y', 22), 0, split + 0.34, 0)); // prettier-ignore
      put('satin', Kit.at(Kit.coil(0.074, 0.008, 0.31, 5, 56, 5), 0, split + 0.02, 0));
      put('steel', Kit.at(Kit.box(0.05, 0.3, 0.012, 0.004), 0, split + 0.19, 0.088)); // keeper
      put('rubber', Kit.at(Kit.ring(0.07, 0.1, 0.03, 'y', 22), 0, foot + 0.018, 0), Kit.at(Kit.ring(0.054, 0.082, 0.03, 'y', 22), 0, end - 0.016, 0)); // prettier-ignore
      p.anchors.push(middle(c, e, 0.45));
    }
}
