/* Inside the gear chest: pinion, breather and oil pump drive, and the cover over them. */
import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { turning } from '../../../motion/wheels';
import type { Vec2 } from '../../../types';
import { dims, PLANES } from '../dims';
import { BREATHER_TURN, PINION_GEAR } from '../drives';
import type { VTwinMoving } from '../moving';
import { BREATHER, BREATHER_R, chest, CHEST_SCREWS, PUMP, screwsOn } from '../shapes';

const { joint, gears, coverTip, pumpDrive } = PLANES;
/** The worm turns the pump's shaft once in six turns of the crankshaft. */
const PUMP_RATIO = 1 / 6;
const WORM = { r: 0.137, starts: 4 };
const PUMP_GEAR = { r: 0.172, teeth: 24 };

const pinionWheel = (width: number, inner: number): BufferGeometry =>
  Kit.gear(PINION_GEAR.r + 0.015, PINION_GEAR.teeth, width, { bore: inner, depth: 0.034 });

/** On the pinion shaft: the worm for the oil pump, a spacer, the gear that turns the camshaft, and their nut. */
export function pinion(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(), 1);
  p.mesh('forged', [Kit.at(pinionWheel(0.1, 0.097), 0, 0, gears)], spin);
  p.mesh('satin', [worm(), Kit.at(Kit.ring(0.097, 0.13, 0.13, 'z', 28), 0, 0, 1.25)], spin);
  p.mesh('zinc', [Kit.at(Kit.hex(0.125, 0.05, 'z'), 0, 0, gears + 0.078)], spin);
  p.mesh('dark', [Kit.at(Kit.box(0.03, 0.03, 0.3, 0.003), 0, 0.1, 1.27), Kit.at(Kit.cyl(0.012, 0.006, 'z', 10, 0), 0, 0.115, gears + 0.052)], spin); // prettier-ignore
  p.anchors.push([0, 0, 1.4]);
}

/** Four threads that wind around the shaft, beveled at the end that faces the flywheel. */
function worm(): BufferGeometry {
  const layers = 9;
  const pieces: BufferGeometry[] = [];
  const width = 0.2;
  for (let i = 0; i < layers; i++) {
    const turn = (i / layers) * (width / 0.3) * Math.PI;
    const g = Kit.gear(WORM.r + 0.018, WORM.starts * 3, width / layers, { bore: 0.097, depth: 0.03, bevel: 0 });
    pieces.push(Kit.at(g, 0, 0, pumpDrive + (i + 0.5 - layers / 2) * (width / layers), 0, 0, turn));
  }
  return Kit.merge(pieces);
}

/** A tube with windows that turns with the crankshaft, and opens the crankcase when the pistons come down. */
export function breather(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(...BREATHER), 1);
  const wall = (from: number, to: number, z0: number, z1: number) => {
    const s = new Shape();
    s.absarc(0, 0, BREATHER_R, from, to, false);
    s.absarc(0, 0, BREATHER_R - 0.03, to, from, true);
    return Kit.at(Kit.ext(s, z1 - z0, { bevel: 0, curve: 24, crease: 0.5 }), 0, 0, (z0 + z1) / 2);
  };
  const window = 2.0;
  p.mesh('satin', [
    Kit.at(Kit.ring(BREATHER_R - 0.03, BREATHER_R, 0.1, 'z', 32), 0, 0, 0.62),
    wall(window, Math.PI * 2, 0.67, 1.0),
    wall(Math.PI + 1.2, Math.PI * 3 - 0.4, 1.0, 1.2),
    Kit.at(Kit.ring(BREATHER_R - 0.03, BREATHER_R, 0.12, 'z', 32), 0, 0, 1.26),
  ], spin); // prettier-ignore
  p.mesh('forged', [Kit.at(pinionWheel(0.09, 0.05), 0, 0, gears, 0, 0, BREATHER_TURN)], spin);
  p.mesh('dark', [Kit.at(Kit.cyl(0.012, 0.006, 'z', 10, 0), 0.1, 0.05, gears + 0.047)], spin);
  p.add('steel', Kit.at(Kit.ring(0.045, 0.1, 0.024, 'z', 28, 0.003), ...BREATHER, gears + 0.062)); // shim
  p.anchors.push([...BREATHER, 1.1]);
}

/** Shaft from the worm into the oil pump, with its gear. */
export function pumpdrive(p: Part, moving: VTwinMoving): void {
  const spin = turning(moving, p.addGroup(0, PUMP.y, PUMP.z), PUMP_RATIO, 'x');
  const length = 1.27;
  p.mesh('steel', [Kit.at(Kit.cyl(0.044, length, 'x', 18), 0.09 - length / 2)], spin);
  // Slanted teeth, as the two shafts cross at a right angle
  const gear = Kit.helicalGear({ teeth: PUMP_GEAR.teeth, r: PUMP_GEAR.r - 0.012 }, 0.11, 14, 0.046);
  p.mesh('forged', [Kit.at(gear, 0, 0, 0, 0, Math.PI / 2)], spin);
  p.mesh('zinc', [Kit.at(Kit.ring(0.04, 0.062, 0.01, 'x', 18, 0), 0.068)], spin);
  for (const x of [-0.89, -1.13]) p.mesh('dark', [Kit.at(Kit.box(0.07, 0.022, 0.022, 0.003), x, 0.044, 0)], spin);
  p.anchors.push([-0.4, PUMP.y, PUMP.z]);
}

/** Paper gasket between the chest and its cover. */
export function covergasket(p: Part): void {
  const sheet = Kit.poly(chest(0.004));
  sheet.holes.push(Kit.holeOf(chest(-0.058)));
  p.add('friction', Kit.at(Kit.ext(sheet, 0.01, { bevel: 0 }), 0, 0, joint + 0.005));
  for (const [x, y] of CHEST_SCREWS) p.add('friction', Kit.at(Kit.ring(0.022, 0.05, 0.01, 'z', 14, 0), x, y, joint + 0.005)); // prettier-ignore
  p.anchors.push([-0.7, 0.3, joint]);
}

/** Cover of the gear chest. Its cone once held the ignition. Two bushings inside carry pinion and camshaft. */
export function gearcover(p: Part): void {
  const face = 1.75;
  const inside = Kit.poly(chest());
  inside.holes.push(Kit.holeOf(chest(-0.055)));
  p.add('polish', Kit.at(Kit.ext(inside, face - 0.05 - (joint + 0.011), { bevel: 0.004 }), 0, 0, (face - 0.05 + joint + 0.011) / 2)); // prettier-ignore
  p.add('polish', Kit.at(Kit.ext(Kit.poly(chest()), 0.12, { bevel: 0.05, round: 4, crease: 0.9 }), 0, 0, face - 0.06));
  const cone: Vec2[] = [[0.6, face - 0.02], [0.617, face - 0.01], [0.61, face + 0.03], [0.505, 2.22], [0.47, 2.29], [0.42, 2.32], [0.34, 2.328]]; // prettier-ignore
  p.add('polish', Kit.at(Kit.lathe(cone, 72, 'z'), 0, dims.camY));
  // The round lid at the tip, held by two screws
  p.add('chrome', Kit.at(Kit.lathe([[0.35, 2.32], [0.35, 2.37], [0.335, 2.388], [0.24, 2.388], [0.235, 2.38], [0, 2.38]], 56, 'z'), 0, dims.camY)); // prettier-ignore
  p.add('chrome', screwsOn([[0.29, dims.camY], [-0.29, dims.camY]], coverTip - 0.032, 1, 0.02)); // prettier-ignore
  p.label('124', 0.3, 0.16, [0, dims.camY, coverTip - 0.016], { color: '#17181a', metalness: 0.2, roughness: 0.4 });
  p.add('zinc', screwsOn(CHEST_SCREWS, face - 0.004, 1, 0.03));
  for (const [x, y, r] of [
    [0, 0, 0.069],
    [0, dims.camY, 0.081],
  ] as const) {
    p.add('alu', Kit.at(Kit.ring(r + 0.028, r + 0.07, 0.14, 'z', 28), x, y, 1.63));
    p.add('bronze', Kit.at(Kit.ring(r, r + 0.028, 0.16, 'z', 28), x, y, 1.58));
  }
  p.anchors.push([0, dims.camY, 2.3], [0.75, 0.75, face]);
}
