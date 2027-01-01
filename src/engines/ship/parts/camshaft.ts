import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part, PartInstances } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, LEVEL, REGULATOR } from '../dims';
import { collect, type ShipMoving } from '../moving';
import { bar, flange, nuts, pipe } from '../shapes';
import { type Cam, camOutline } from '../timing';

const X = dims.camX;
const BASE = LEVEL.cylinders;
const PUMPS = dims.bores.map((z) => z + dims.fuelCam.z);
const ACTUATORS = dims.bores.map((z) => z + dims.exhaustCam.z);
const SIDES = [-1, 1] as const;

/** Camshaft with a cam for the exhaust valve and one for the fuel pump of each cylinder. */
export function camshaft(p: Part, moving: ShipMoving): void {
  const spin = p.addGroup(dims.camX, dims.camY);
  collect(moving, 'turning', spin);
  const cams = (cam: Cam): BufferGeometry[] =>
    dims.bores.map((z, i) =>
      Kit.at(Kit.ext(Kit.poly(camOutline(cam, i)), 0.09, { bevel: 0, crease: 0.4 }), 0, 0, z + dims[cam].z),
    );
  p.mesh('lobe', [...cams('exhaustCam'), ...cams('fuelCam')], spin);
  p.mesh('satin', [Kit.at(Kit.cyl(0.082, 4.5, 'z', 28), 0, 0, -0.15)], spin);
  // Shrunk-on hubs of the cams, and the couplings between the sections
  const hubs = [...PUMPS, ...ACTUATORS].map((z) => Kit.at(Kit.cyl(0.108, 0.124, 'z', 16, 0), 0, 0, z));
  const couplings = [0.68, -0.68].map((z) => Kit.at(Kit.cyl(0.115, 0.07, 'z', 20), 0, 0, z + 0.07));
  p.mesh('forged', [...hubs, ...couplings], spin);
  for (const z of [1.7, -1.7]) p.anchors.push([dims.camX, dims.camY, z]);
}

/** Camshaft bearings: only the lower half has a shell, because every load points down. */
export function cambearings(p: Part): void {
  const half = (r: number, from: number, to: number) => Array.from({ length: 11 }, (_, i) => [Math.cos(from + ((to - from) * i) / 10) * r, Math.sin(from + ((to - from) * i) / 10) * r] as Vec2); // prettier-ignore
  for (const z of [...dims.mains.slice(0, -1), -2.0]) {
    const seat = Kit.poly(([...half(0.092, 0, -Math.PI).toReversed(), [0.17, 0], [0.17, -0.16], [0.13, -0.222], [-0.13, -0.222], [-0.17, -0.16], [-0.17, 0]] as Vec2[]).toReversed()); // prettier-ignore
    p.add('enamel', Kit.at(Kit.ext(seat, 0.07, { bevel: 0.004, crease: 0.4 }), X, dims.camY, z));
    const shell = Kit.poly([...half(0.083, -Math.PI, 0), ...half(0.0925, 0, -Math.PI)].toReversed());
    p.add('ringB', Kit.at(Kit.ext(shell, 0.08, { bevel: 0, crease: 0.4 }), X, dims.camY, z));
    const cap = Kit.poly(([...half(0.087, 0, Math.PI), [-0.17, 0.003], [-0.17, 0.04], [-0.1, 0.11], [0.1, 0.11], [0.17, 0.04], [0.17, 0.003]] as Vec2[]).toReversed()); // prettier-ignore
    p.add('forged', Kit.at(Kit.ext(cap, 0.06, { bevel: 0.004, crease: 0.4 }), X, dims.camY + 0.003, z));
    p.add('bolt', nuts(0.018, SIDES.map((s) => [X + s * 0.137, dims.camY + 0.05, z] as const), [0, 1, 0], 0.03)); // prettier-ignore
    p.anchors.push([X, dims.camY - 0.1, z]);
  }
}

/** Roller that follows a cam, in the guide above it (origin at the roller's center). */
function follower(p: Part, extra: Record<'forged' | 'steel', BufferGeometry[]>): PartInstances {
  const r = dims.rollerR;
  return p.instanced(
    {
      steel: [Kit.cyl(r, 0.07, 'z', 18, 0.004), ...extra.steel],
      forged: [
        ...SIDES.map((s) => Kit.at(bar(0.07, 0.13, 0.014), 0, 0.03, s * 0.044)),
        Kit.at(Kit.cyl(0.066, 0.1, 'y', 14, 0), 0, 0.125, 0),
        ...extra.forged,
      ],
      bolt: [Kit.cyl(0.02, 0.108, 'z', 8, 0)],
    },
    dims.bores.length,
  );
}

/** Exhaust roller guides: the cam lifts them, and a piston on top presses oil to the valve. */
export function exrollers(p: Part, moving: ShipMoving): void {
  const piston = [Kit.at(Kit.cyl(0.03, 0.25, 'y', 10, 0), 0, 0.29, 0)];
  collect(moving, 'followers', { cam: 'exhaustCam', mesh: follower(p, { steel: piston, forged: [] }) });
  ACTUATORS.forEach((z) => p.anchors.push([X, 3.85, z]));
}

/** Fuel pump roller guides. A link holds the roller and can shift it sideways, which reverses the engine. */
export function fuelrollers(p: Part, moving: ShipMoving): void {
  const link = [Kit.at(bar(0.12, 0.022, 0.03), -0.06, 0.06, 0), Kit.at(Kit.cyl(0.05, 0.03, 'y', 12, 0), 0, 0.19, 0)]; // prettier-ignore
  collect(moving, 'followers', { cam: 'fuelCam', mesh: follower(p, { steel: [], forged: link }) });
  PUMPS.forEach((z) => p.anchors.push([X, 3.85, z]));
}

/** Foot that holds a roller guide on the cylinder frame. */
function guideHousing(p: Part, z: number, top: number): void {
  p.add('enamel', Kit.at(Kit.box(0.34, 0.05, 0.25, 0.008), X, BASE + 0.025, z));
  p.add('enamel', Kit.at(Kit.ring(0.068, 0.1, top - BASE - 0.05, 'y', 20, 0), X, (top + BASE + 0.05) / 2, z));
  p.add('bolt', nuts(0.018, SIDES.flatMap((a) => SIDES.map((b) => [X + a * 0.145, BASE + 0.05, z + b * 0.095] as const)))); // prettier-ignore
}

/** Hydraulic actuators of the exhaust valves, on the camshaft's box. */
export function actuators(p: Part): void {
  const top = 4.06;
  for (const z of ACTUATORS) {
    guideHousing(p, z, top);
    const body = Kit.lathe([[0.032, top], [0.112, top], [0.115, top + 0.005], [0.115, top + 0.03], [0.082, top + 0.036], [0.082, top + 0.19], [0.09, top + 0.196], [0.09, top + 0.22], [0.05, top + 0.235], [0.04, top + 0.27], [0, top + 0.27]], 24); // prettier-ignore
    p.add('forged', Kit.at(body, X, 0, z));
    p.add('bolt', nuts(0.014, Kit.circle(4, 0.099, Math.PI / 4).map(([a, b]) => [X + a, top + 0.032, z + b] as const))); // prettier-ignore
    p.add(
      'bolt',
      nuts(
        0.011,
        Kit.circle(6, 0.07).map(([a, b]) => [X + a, top + 0.22, z + b] as const),
      ),
    );
    // Lever to lift the roller off the cam, and the oil supply with its damping box
    p.add('red', Kit.at(bar(0.012, 0.1, 0.02), X - 0.1, BASE + 0.12, z, 0, 0, 0.4));
    p.add('satin', Kit.at(Kit.cyl(0.026, 0.05, 'x', 14, 0), X - 0.1, top + 0.13, z));
    p.add('copper', Kit.tube([[X - 0.12, top + 0.13, z], [X - 0.17, top + 0.11, z], [X - 0.19, top + 0.02, z], [X - 0.19, 3.94, z]], 0.009, 10, 6)); // prettier-ignore
    p.anchors.push([X - 0.08, top + 0.15, z]);
  }
  p.add('copper', Kit.at(Kit.cyl(0.014, 3.7, 'z', 8, 0), X - 0.19, 3.94, -0.16));
}

const PUMP = { base: 4.1, rack: 4.39, out: 4.48, in: 4.63, top: 4.772 };

/** Fuel pumps, one per cylinder, on the housings of their roller guides. */
export function pumps(p: Part): void {
  const { base, rack, top } = PUMP;
  for (const z of PUMPS) {
    guideHousing(p, z, base);
    const body = Kit.loft(
      [
        { y: base, w: 0.23, d: 0.2, r: 0.04 },
        { y: base + 0.045, w: 0.23, d: 0.2, r: 0.04 },
        { y: base + 0.06, w: 0.19, d: 0.17, r: 0.06 },
        { y: base + 0.2, w: 0.19, d: 0.17, r: 0.06 },
        { y: base + 0.23, w: 0.215, d: 0.2, r: 0.05 },
        { y: top - 0.06, w: 0.215, d: 0.2, r: 0.05 },
        { y: top - 0.05, w: 0.18, d: 0.18, r: 0.05 },
        { y: top, w: 0.18, d: 0.18, r: 0.05 },
      ],
      { seg: 4 },
    );
    p.add('iron', Kit.at(body, X, 0, z));
    p.add('bolt', nuts(0.018, SIDES.flatMap((a) => SIDES.map((b) => [X + a * 0.062, top, z + b * 0.062] as const)), [0, 1, 0], 0.03)); // prettier-ignore
    p.add('bolt', nuts(0.014, SIDES.flatMap((a) => SIDES.map((b) => [X + a * 0.097, base + 0.045, z + b * 0.082] as const)))); // prettier-ignore
    // Window with the scale of the rack
    p.add('dark', Kit.at(bar(0.006, 0.07, 0.09), X - 0.096, base + 0.12, z));
    p.add('steel', Kit.at(Kit.cyl(0.014, 0.25, 'x', 10, 0), X - 0.05, rack - 0.055, z - 0.055));
    for (const [y, r] of [[PUMP.in, 0.03], [PUMP.out, 0.024]] as const) flange(p, [X - 0.12, y, z], [-1, 0, 0], r, 4, r + 0.024); // prettier-ignore
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.05), X + 0.055, top + 0.02, z));
    p.anchors.push([X - 0.1, 4.5, z]);
  }
}

/** Plungers and barrels inside the fuel pumps. The plungers follow the cams and turn to change the delivery. */
export function plungers(p: Part, moving: ShipMoving): void {
  for (const z of PUMPS) {
    p.add('forged', Kit.at(Kit.ring(0.0285, 0.055, 0.34, 'y', 12, 0), X, 4.5, z), Kit.at(Kit.ring(0.055, 0.07, 0.03, 'y', 16, 0), X, 4.64, z)); // prettier-ignore
    p.anchors.push([X, 4.45, z]);
  }
  const y = 0.21;
  const spring = Kit.at(Kit.coil(0.054, 0.006, 0.12, 4, 48, 5), 0, 0.2, 0);
  const plunger = Kit.at(Kit.cyl(0.027, 0.56, 'y', 20, 0), 0, y + 0.3, 0);
  const groove = Kit.at(bar(0.012, 0.09, 0.006), 0, y + 0.52, 0.0255, 0, 0, 0.5); // control edge
  const guide = Kit.at(Kit.cyl(0.04, 0.03, 'y', 20, 0), 0, y + 0.02, 0);
  const mesh = p.instanced({ steel: [plunger], dark: [groove], forged: [guide], satin: [spring] }, dims.bores.length);
  collect(moving, 'followers', { cam: 'fuelCam', mesh });
}

/** Puncture valves on top of the pumps. Air opens them and the injection stops at once. */
export function puncture(p: Part): void {
  const { top } = PUMP;
  for (const z of PUMPS) {
    p.add('satin', Kit.at(Kit.lathe([[0, top], [0.034, top + 0.004], [0.034, top + 0.05], [0.046, top + 0.056], [0.046, top + 0.1], [0.03, top + 0.112], [0, top + 0.114]], 20), X - 0.015, 0, z)); // prettier-ignore
    p.add('brass', Kit.at(Kit.hex(0.014, 0.03), X - 0.015, top + 0.125, z));
    p.add('copper', Kit.tube([[X - 0.015, top + 0.135, z], [X - 0.03, top + 0.18, z + 0.01], [X - 0.11, top + 0.2, z + 0.04], [X - 0.16, top + 0.17, z + 0.06]], 0.006, 10, 5)); // prettier-ignore
    p.anchors.push([X, top + 0.1, z]);
  }
  p.add('copper', Kit.at(Kit.cyl(0.009, 3.9, 'z', 6, 0), X - 0.165, top + 0.165, 0.32));
  p.add('copper', Kit.tube([[X - 0.165, top + 0.165, 2.27], [X - 0.2, top + 0.13, 2.3], [-1.05, 4.7, 2.3], [-1.12, 4.58, 2.3]], 0.009, 12, 6)); // prettier-ignore
}

/** Air cylinders that reverse the engine: each shifts the roller of one fuel pump to the other side of its cam. */
export function reversing(p: Part): void {
  const y = BASE + 0.16;
  for (const z of PUMPS) {
    p.add('alu', Kit.at(Kit.cyl(0.036, 0.13, 'x', 18, 0), X - 0.2, y, z));
    p.add('bolt', Kit.at(Kit.ring(0.03, 0.043, 0.014, 'x', 14, 0), X - 0.14, y, z), Kit.at(Kit.ring(0.03, 0.043, 0.014, 'x', 14, 0), X - 0.262, y, z)); // prettier-ignore
    p.add('steel', Kit.at(Kit.cyl(0.011, 0.06, 'x', 8, 0), X - 0.11, y, z));
    for (const s of SIDES) p.add('copper', Kit.tube([[X - 0.2 + s * 0.045, y - 0.035, z], [X - 0.2 + s * 0.045, y - 0.08, z + 0.005], [X - 0.22 + s * 0.03, 3.91, z + 0.01]], 0.006, 6, 5)); // prettier-ignore
    p.add('black', Kit.at(bar(0.04, 0.03, 0.05), X - 0.2, y + 0.05, z));
    p.anchors.push([X - 0.2, y, z]);
  }
  for (const s of SIDES) p.add('copper', Kit.at(Kit.cyl(0.01, 4.0, 'z', 6, 0), X - 0.22 + s * 0.03, 3.9, 0.22));
}

/** Regulating shaft: it turns all pump plungers together, moved by the governor at the front. */
export function regshaft(p: Part): void {
  const { x, y } = REGULATOR;
  p.add('satin', pipe(0.02, [x, y, 2.42], [x, y, -1.95], 12));
  for (const z of PUMPS) {
    const at = z - 0.055;
    p.add('forged', Kit.at(Kit.cyl(0.034, 0.04, 'z', 14, 0), x, y, at), Kit.aim(bar(0.022, 0.12, 0.018, 0, 0.06, 0), [x, y, at], [0.3, 1, 0])); // prettier-ignore
    const pin = [x + 0.03, 4.34, at] as const;
    p.add('satin', pipe(0.009, [...pin], [X - 0.16, 4.335, at], 8), Kit.at(Kit.cyl(0.02, 0.07, 'x', 10, 0), x + 0.1, 4.338, at)); // prettier-ignore
  }
  for (const z of [2.12, 0.68, -0.68, -1.9]) p.add('enamel', Kit.at(bar(0.07, 0.19, 0.03), x, y - 0.06, z), Kit.at(bar(0.3, 0.03, 0.06), x + 0.13, y - 0.16, z)); // prettier-ignore
  governor(p);
  p.anchors.push([x, y, 1.0]);
}

/** Actuator of the electronic governor, on the front end of the shaft. */
function governor(p: Part): void {
  const { x, y } = REGULATOR;
  const at = [x - 0.03, y + 0.14, 2.31] as const;
  p.add('case', Kit.at(Kit.box(0.24, 0.34, 0.2, 0.02), ...at), Kit.at(Kit.box(0.27, 0.025, 0.23, 0.006), at[0], at[1] + 0.08, at[2])); // prettier-ignore
  p.add('bolt', nuts(0.014, SIDES.flatMap((a) => SIDES.map((b) => [at[0] + a * 0.095, at[1] + b * 0.14, 2.41] as const)), [0, 0, 1])); // prettier-ignore
  p.add('brass', Kit.at(Kit.box(0.09, 0.08, 0.09, 0.008), x, y + 0.35, 2.3));
  p.add('enamel', Kit.at(Kit.box(0.34, 0.03, 0.3, 0.006), x + 0.02, y - 0.045, 2.3));
  p.add('enamel', Kit.at(Kit.box(0.05, 0.12, 0.2, 0.006), x, y - 0.115, 2.3));
}

/** Box at the front that collects fuel from leaking pipes. A float in it gives the alarm. */
export const LEAK = { x: -0.41, z: 2.13 };

/** Double-walled pipes that carry the fuel at high pressure from a pump to the two valves of its cylinder. */
export function fuelpipes(p: Part): void {
  const { top } = PUMP;
  for (const [i, z] of dims.bores.entries()) {
    const from = [X + 0.055, top + 0.04, PUMPS[i]] as const;
    const block = [-0.44, 5.42, z + 0.06] as const;
    p.add('forged', Kit.at(Kit.box(0.07, 0.06, 0.1, 0.008), ...block));
    p.add('steel', Kit.tube([from, [from[0], 4.95, from[2]], [-0.57, 5.2, from[2] - 0.02], [-0.5, 5.35, from[2] - 0.05], [-0.455, 5.4, block[2]]], 0.0165, 18, 7)); // prettier-ignore
    for (const s of SIDES) {
      const zv = z + s * 0.24;
      p.add('steel', Kit.tube([[-0.41, 5.42, block[2] + s * 0.025], [-0.36, 5.42, block[2] + s * 0.06], [-0.24, 5.4, zv], [-0.08, 5.4, zv], [0, 5.36, zv], [0, 5.225, zv]], 0.0125, 20, 6)); // prettier-ignore
      p.add('zinc', Kit.at(Kit.hex(0.022, 0.03), 0, 5.24, zv));
      // Fuel that leaks between the two walls drains to an alarm box
      p.add('copper', Kit.tube([[-0.03, 5.13, zv], [-0.1, 5.14, zv + s * 0.01], [-0.3, 5.16, zv - s * 0.02], [-0.4, 5.08, zv - s * 0.04]], 0.006, 10, 5)); // prettier-ignore
    }
    p.add('zinc', Kit.at(Kit.hex(0.026, 0.035), from[0], from[1] + 0.02, from[2]));
    p.anchors.push([-0.3, 5.42, z]);
  }
  p.add('copper', pipe(0.009, [LEAK.x, 5.07, 2.1], [LEAK.x, 5.07, -1.97], 6));
  p.add('case', Kit.at(Kit.box(0.1, 0.14, 0.08, 0.008), LEAK.x, 5.05, LEAK.z));
}

/** Supply and return pipes of the heavy fuel, lagged because it has to stay hot, with the overflow valve at the end. */
export function fuelmain(p: Part): void {
  const lanes = [{ x: -1.04, y: PUMP.in, r: 0.045 }, { x: -0.94, y: PUMP.out, r: 0.038 }] as const; // prettier-ignore
  const low = 3.97;
  for (const { x, y, r } of lanes) {
    p.add('polish', pipe(r, [x, low, 2.1], [x, low, -1.9], 16));
    flange(p, [x, low, 2.1], [0, 0, 1], r * 0.8, 6, r * 1.5);
    for (const z of PUMPS) {
      p.add(
        'polish',
        Kit.tube(
          [
            [X - 0.13, y, z],
            [x + 0.06, y, z],
            [x, y - 0.06, z],
            [x, low, z],
          ],
          0.022,
          13,
          7,
        ),
      );
      p.add('bolt', Kit.at(Kit.ring(0.02, 0.042, 0.05, 'y', 10, 0), x, low + 0.24, z));
      p.add('red', Kit.at(bar(0.09, 0.012, 0.016), x - 0.05, low + 0.24, z));
      p.anchors.push([x, y - 0.1, z]);
    }
  }
  p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.05, 0], [0.05, 0.1], [0.032, 0.11], [0.032, 0.2], [0.014, 0.22], [0, 0.22]], 18), -0.94, low + 0.02, -1.95)); // prettier-ignore
  p.add('polish', Kit.tube([[-1.04, low, -1.88], [-1.04, low, -1.96], [-1.0, low, -2.0], [-0.94, low, -1.95]], 0.03, 10, 9)); // prettier-ignore
}
