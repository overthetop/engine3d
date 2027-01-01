/* Housings of the motor: stator housing, bearing shield, intermediate housing, and what joins them. */
import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { caseCircles, chamberCircles, feet, LINK, PASSAGE, PROBE, SHIELD, tieBolts } from '../layout';

const { housingR, statorR, barrelZ, wallZ, splitZ, idler, axle } = dims;
const [BACK, FRONT] = barrelZ;
const CHANNELS = 24;
const SKIRT = 1.25;
const [NEAR, FAR] = SHIELD.chamberZ;
const arcPath = (r0: number, r1: number, from: number, to: number): Vec2[] => {
  const arc = (r: number) => Array.from({ length: 6 }, (_, i): Vec2 => [Math.cos(from + ((to - from) * i) / 5) * r, Math.sin(from + ((to - from) * i) / 5) * r]); // prettier-ignore
  return [...arc(r1), ...arc(r0).toReversed()];
};

/** Tube around the stator. The coolant runs to and fro in channels along its wall. */
export function housing(p: Part): void {
  const shape = new Shape();
  shape.absarc(0, 0, housingR, 0, Math.PI * 2, false);
  Kit.hole(shape, 0, 0, statorR + 0.002);
  const pitch = (Math.PI * 2) / CHANNELS;
  for (let i = 0; i < CHANNELS; i++)
    shape.holes.push(Kit.holeOf(arcPath(1.17, 1.265, (i + 0.1) * pitch, (i + 0.9) * pitch)));
  const length = FRONT - BACK;
  const middle = (FRONT + BACK) / 2;
  p.add('diecast', Kit.at(Kit.ext(shape, length, { bevel: 0.006, curve: 48 }), 0, 0, middle));
  for (const z of [BACK + 0.035, FRONT - 0.035])
    p.add('diecast', Kit.at(Kit.ring(housingR - 0.01, housingR + 0.025, 0.07, 'z', 96, 0.01), 0, 0, z));
  // Flat strips between the panels, where the long bolts lie
  for (const [x, y] of tieBolts) {
    const a = Math.atan2(y, x);
    for (const side of [-0.075, 0.075])
      p.add('diecast', Kit.at(Kit.box(0.045, 0.02, length - 0.16, 0.006), housingR, 0, middle).rotateZ(a + side));
  }
  p.label('APP 310', 0.5, 0.13, [1.365, 0.06, 0.1, 0, Math.PI / 2, 0], { color: '#202428', metalness: 0.4 });
  p.anchors.push([1.28, 0.45, 0.1], [0, -1.36, 0.1]);
}

/** Long bolts from the bearing shield through to the intermediate housing. */
export function tiebolts(p: Part): void {
  for (const [x, y] of tieBolts) {
    p.add('steel', Kit.at(Kit.cyl(0.028, 2.2, 'z', 10, 0), x, y, 0.06));
    p.add('zinc', Kit.boltAt(0.042, 0.06, x, y, FRONT + 0.16, Math.PI / 2));
  }
  p.anchors.push([tieBolts[0][0], tieBolts[0][1], 0], [tieBolts[3][0], tieBolts[3][1], 0]);
}

/** Ears that the long bolts pass. */
const ears = (p: Part, z: number, depth: number) => {
  for (const [x, y] of tieBolts) {
    const k = 1.27 / 1.42;
    const ear = Kit.poly(Kit.hull([[x, y, 0.07], [x * k, y * k, 0.11]], 0, 24)); // prettier-ignore
    Kit.hole(ear, x, y, 0.029);
    p.add('diecast', Kit.at(Kit.ext(ear, depth, { bevel: 0.01, curve: 8 }), 0, 0, z));
  }
};

/** Leg with a hole for the bolt to the frame of the car. */
function leg(p: Part, [x, y, z]: Vec3, down: number, lean: number): void {
  p.add('diecast', Kit.loft([
    { y: y - down, w: 0.2, d: 0.16, r: 0.05, x: x + lean, z },
    { y: y - down + 0.2, w: 0.22, d: 0.16, r: 0.05, x: x + lean, z },
    { y, w: 0.5, d: 0.22, r: 0.06, x, z },
  ])); // prettier-ignore
  p.add('dark', Kit.at(Kit.cyl(0.05, 0.168, 'z', 18, 0), x + lean, y - down + 0.11, z));
}

/** Post below a foot of the inverter. */
const post = (p: Part, [x, z]: Vec2) =>
  p.add('diecast', Kit.loft([
    { y: 0.86, w: 0.26, d: 0.24, r: 0.06, x: x * 0.97, z },
    { y: 1.3, w: 0.22, d: 0.22, r: 0.06, x, z },
    { y: 1.474, w: 0.22, d: 0.22, r: 0.06, x, z },
  ])); // prettier-ignore

/** Wall of the chamber, open at the top where the phase bars come in. */
function chamber(from: number, to: number) {
  // Starts at the upper left corner, so that the open side lies between the last point and the first
  const line = (inset: number) => {
    const round = chamberCircles.slice(0, 3).map(([x, y, r]): Vec3 => [x, y, r - inset]);
    const points = Kit.hull([...round, [inset - 1, 1.46, 0], [-inset, 1.46, 0]]);
    const gaps = points.map(([x], i) => points[(i + points.length - 1) % points.length][0] - x);
    const start = gaps.indexOf(Math.max(...gaps));
    return [...points.slice(start), ...points.slice(0, start)];
  };
  const band = Kit.poly([...line(0), ...line(0.055).toReversed()]);
  return Kit.at(Kit.ext(band, to - from, { bevel: 0.006 }), 0, 0, (from + to) / 2);
}

/** Bearing shield: closes the free end, carries a rotor bearing, and has a chamber for the connections. */
export function shield(p: Part): void {
  const { wallZ: wall } = SHIELD;
  p.add('diecast', Kit.at(Kit.ring(SKIRT, housingR, wall - FRONT, 'z', 96, 0.008), 0, 0, (FRONT + wall) / 2));
  const plate = Kit.poly(Kit.hull([[0, 0, housingR], ...chamberCircles.slice(1)]));
  Kit.hole(plate, 0, 0, 0.318);
  Kit.hole(plate, ...PROBE, 0.05);
  plate.holes.push(Kit.holeOf(arcPath(0.99, 1.13, 1.83, 2.82)));
  p.add('diecast', Kit.at(Kit.ext(plate, 0.08, { bevel: 0.01, curve: 48 }), 0, 0, wall));
  p.add('diecast', Kit.at(Kit.ring(0.318, 0.4, 0.16, 'z', 56), 0, 0, 1.25));
  p.add('deck', Kit.at(Kit.ring(0.316, 0.35, 0.166, 'z', 56, 0), 0, 0, 1.25));
  p.add('diecast', chamber(NEAR, FAR));
  ears(p, FRONT + 0.08, 0.16);
  for (const [x, y] of coverBolts) p.add('diecast', Kit.at(Kit.cyl(0.06, FAR - NEAR, 'z', 14), x, y, (NEAR + FAR) / 2));
  // Ribs over the face beside the chamber
  for (const degrees of [-75, -50, -25, 0, 25, 205, 230, 255]) {
    const rib = Kit.loft([
      { y: 0.64, w: 0.04, d: 0.14, r: 0.012, z: 1.37 },
      { y: 1.3, w: 0.035, d: 0.05, r: 0.012, z: 1.33 },
    ]);
    p.add('diecast', rib.rotateZ(((degrees - 90) * Math.PI) / 180));
  }
  for (const foot of feet.slice(2)) post(p, foot);
  leg(p, [-0.75, -1.02, 1.08], 0.95, -0.15);
  p.add('diecast', Kit.at(Kit.cyl(0.13, 0.3, 'y', 24), LINK[0], 1.32, LINK[1]));
  // Frame of the passage to the inverter
  p.add('diecast', passageFrame(1.4, 1.46, 0.05));
  p.anchors.push([0.9, -0.9, 1.3], [-0.9, 1.3, 1.5]);
}

/** Lower at the top than the chamber, as the floor of the inverter begins there. */
const coverOutline = Kit.hull([...chamberCircles.slice(0, 3), [-0.94, 1.37, 0.06], [-0.06, 1.37, 0.06]], 0.02);
/** Bolts of the cover over the chamber. */
const coverBolts = Kit.along(coverOutline, 0.5).filter(([, y]) => y < 1.3);

function passageFrame(y0: number, y1: number, width: number) {
  const { x, z, w, d } = PASSAGE;
  const frame = Kit.rect(w + 2 * width, d + 2 * width, 0.07, x, -z);
  frame.holes.push(Kit.rectPath(w, d, 0.04, x, -z));
  return Kit.plan(frame, y0, y1, { bevel: 0 });
}

/** Seal where the phase bars pass from the inverter into the motor. */
export function phaseseal(p: Part): void {
  p.add('rubber', passageFrame(1.46, 1.475, 0.045));
  p.anchors.push([PASSAGE.x, 1.47, PASSAGE.z + 0.2]);
}

/** Lid over the chamber of the bearing shield. */
export function shieldcover(p: Part): void {
  const z = (FAR + SHIELD.coverZ) / 2;
  p.add('diecast', Kit.at(Kit.ext(Kit.poly(coverOutline), 0.05, { bevel: 0.01 }), 0, 0, z));
  for (const [x, y] of coverBolts) p.add('diecast', Kit.at(Kit.cyl(0.065, 0.066, 'z', 14), x, y, z));
  p.add('zinc', Kit.boltsOn(coverBolts, z + 0.033, 1, 0.026));
  p.add('diecast', Kit.at(Kit.lathe([[0.5, 0], [0.46, 0.03], [0.1, 0.04], [0, 0.04]], 48, 'z'), 0, 0, z + 0.02)); // prettier-ignore
  for (const degrees of [88, 104, 120, 136, 152]) {
    const rib = Kit.loft([
      { y: 0.47, w: 0.03, d: 0.05, r: 0.01, z: z + 0.03 },
      { y: 0.98, w: 0.026, d: 0.03, r: 0.01, z: z + 0.02 },
    ]);
    p.add('diecast', rib.rotateZ(((degrees - 90) * Math.PI) / 180));
  }
  p.label('⚡ HIGH VOLTAGE', 0.5, 0.12, [-0.42, 1.16, z + 0.052, 0, 0, 0], {
    background: '#e0a100',
    color: '#15130a',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([0, 0, z + 0.06], [-0.6, 0.6, z + 0.03]);
}

/** Beads of sealing compound at both ends of the stator housing and below the cover. */
export function sealant(p: Part): void {
  for (const z of [BACK, FRONT])
    for (const r of [1.155, 1.305]) p.add('black', Kit.at(Kit.ring(r - 0.012, r + 0.012, 0.012, 'z', 72, 0), 0, 0, z));
  const line = Kit.wall(Kit.hull(chamberCircles, -0.015), Kit.hull(chamberCircles, -0.04), FAR, FAR + 0.014, 0);
  p.add('black', line);
  p.anchors.push([0.92, 0.92, FRONT], [0.5, 0.9, FAR]);
}

/** Intermediate housing: closes the gear end of the motor, and is one half of the gearbox. */
export function midcase(p: Part): void {
  const bores: readonly Vec3[] = [[0, 0, 0.36], [...idler, 0.27], [...axle, 0.4]]; // prettier-ignore
  p.add('diecast', Kit.at(Kit.ring(SKIRT, housingR, BACK - wallZ, 'z', 96, 0.008), 0, 0, (BACK + wallZ) / 2));
  const outline = Kit.hull([[0, 0, 1.38], ...caseCircles]);
  const plate = Kit.poly(outline);
  for (const [x, y, r] of bores) Kit.hole(plate, x, y, r);
  p.add('diecast', Kit.at(Kit.ext(plate, 0.1, { bevel: 0.012, curve: 24 }), 0, 0, wallZ));
  for (const [x, y, r] of bores) {
    p.add('diecast', Kit.at(Kit.ring(r, r + 0.07, 0.19, 'z', 48), x, y, wallZ + 0.03));
    p.add('deck', Kit.at(Kit.ring(r - 0.002, r + 0.035, 0.196, 'z', 48, 0), x, y, wallZ + 0.03));
  }
  const inside = Kit.hull(caseCircles, -0.07);
  p.add('diecast', Kit.wall(Kit.hull(caseCircles), inside, splitZ, wallZ));
  p.add('diecast', Kit.wall(Kit.hull(caseCircles, 0.1), inside, splitZ, splitZ + 0.09, 0.012));
  p.add('deck', Kit.wall(Kit.hull(caseCircles, 0.09), Kit.hull(caseCircles, -0.06), splitZ - 0.002, splitZ + 0.002, 0));
  for (const [x, y] of gearBolts) p.add('diecast', Kit.at(Kit.cyl(0.075, 0.24, 'z', 16), x, y, splitZ + 0.12));
  ears(p, BACK - 0.12, 0.24);
  for (const foot of feet.slice(0, 2)) post(p, foot);
  leg(p, [-0.62, -1.06, -1.0], 1, -0.1);
  leg(p, [0.75, -1.64, -1.5], 0.42, 0);
  // Seat of the seal around the drive shaft, and ribs that spread from it
  p.add('diecast', Kit.at(Kit.ring(0.34, 0.47, 0.08, 'z', 56), ...axle, -1.11));
  for (const degrees of [-100, -65, -30, 5, 40, 75]) {
    const rib = Kit.loft([
      { y: 0.45, w: 0.045, d: 0.2, r: 0.014, z: wallZ + 0.1 },
      { y: 1.16, w: 0.035, d: 0.08, r: 0.014, z: wallZ + 0.06 },
    ]);
    p.add('diecast', rib.rotateZ(((degrees - 90) * Math.PI) / 180).translate(...axle, 0));
  }
  // Port where the coolant leaves
  p.add('diecast', Kit.aim(Kit.cyl(0.14, 0.3, 'y', 28), [-1.0, 0.82, -1.0], OUTLET));
  p.anchors.push([1.9, 0.3, -1.6], [-1.2, -0.5, -1.0]);
}

export const gearBolts = Kit.along(Kit.hull(caseCircles, 0.04), 0.46);
/** Direction of the coolant outlet. */
const OUTLET: Vec3 = [-0.78, 0.62, 0];

/** Short pipe with two seals between inverter and bearing shield. */
export function coolantlink(p: Part): void {
  const [x, z] = LINK;
  p.add('alu', Kit.at(Kit.ring(0.06, 0.085, 0.16, 'y', 32), x, 1.49, z));
  for (const y of [1.455, 1.535]) p.add('rubber', Kit.at(Kit.torus(0.086, 0.012, 'y', 32, 8), x, y, z));
  p.anchors.push([x, 1.5, z]);
}

/** Black elbow where the coolant leaves the motor, and its hose. */
export function outlet(p: Part): void {
  const at = (t: number): Vec3 => [-1.0 + OUTLET[0] * t, 0.82 + OUTLET[1] * t, -1.0];
  p.add('plastic', Kit.tube([at(0.12), at(0.34), [-1.36, 1.08, -1.14], [-1.38, 1.1, -1.42]], 0.1, 32, 18));
  p.add('plastic', Kit.aim(Kit.ring(0.1, 0.17, 0.05, 'y', 28), at(0.17), OUTLET));
  p.add('zinc', Kit.aim(Kit.hex(0.035, 0.05), [at(0.2)[0] - 0.08, at(0.2)[1] - 0.1, -0.98], OUTLET));
  hose(p, [[-1.38, 1.1, -1.36], [-1.38, 1.09, -1.6], [-1.42, 1.0, -1.95], [-1.48, 0.86, -2.25]]); // prettier-ignore
  p.anchors.push([-1.36, 1.1, -1.2], [-1.42, 1.0, -1.95]);
}

/** Hose from the radiator to the inverter. */
export function inlet(p: Part): void {
  const z = 1.9;
  p.add('alu', Kit.at(Kit.ring(0.06, 0.085, 0.22, 'z', 28), 0.74, 1.64, z + 0.09));
  hose(p, [[0.74, 1.64, z + 0.05], [0.74, 1.64, z + 0.28], [0.9, 1.6, z + 0.5], [1.25, 1.52, z + 0.58], [1.6, 1.46, z + 0.58]]); // prettier-ignore
  p.anchors.push([0.9, 1.6, z + 0.5]);
}

function hose(p: Part, path: readonly Vec3[]): void {
  p.add('rubber', Kit.tube(path, 0.108, 40, 18));
  const [start, second] = path;
  const [before, last] = path.slice(-2);
  const minus = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const clamp = (end: Vec3, inward: Vec3) => {
    p.add('steel', Kit.aim(Kit.at(Kit.ring(0.107, 0.119, 0.05, 'y', 32), 0, 0.09, 0), end, inward));
    p.add('zinc', Kit.aim(Kit.at(Kit.box(0.07, 0.045, 0.05, 0.008), 0.135, 0.09, 0), end, inward));
  };
  clamp(start, minus(second, start));
  clamp(last, minus(before, last));
  // The end toward the radiator is closed by a quick connector
  p.add('black', Kit.aim(Kit.at(Kit.ring(0.06, 0.085, 0.3, 'y', 28), 0, -0.06, 0), last, minus(before, last)));
  p.add('black', Kit.aim(Kit.at(Kit.ring(0.06, 0.115, 0.05, 'y', 28), 0, -0.1, 0), last, minus(before, last)));
}
