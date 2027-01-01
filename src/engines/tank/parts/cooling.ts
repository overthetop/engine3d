import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, GEARS } from '../dims';
import { arc, BANKS, flipped, inBank, mirrored, nutsOn, sideOf, slab, zsOf } from '../shapes';
import { FAN } from './fans';

/** Box of the coolers on either side: between x and out, from low to high, and its ends along the engine. */
export const COOLER = { x: 3.14, out: 3.76, low: 1.8, high: 3.5, front: 2.98, rear: -2.98 };
const DECK = { x: 3.9, z: 3.06 };
const [LOW, HIGH] = [COOLER.low, COOLER.high];
const MID_X = (COOLER.x + COOLER.out) / 2;

/** Sheet deck over the whole engine. The fans blow through its two openings. */
export function topshroud(p: Part): void {
  const deck = Kit.rect(DECK.x * 2, DECK.z * 2, 0.06);
  for (const z of GEARS.fanZ) Kit.hole(deck, 0, -z, FAN.r + 0.05);
  p.add('olive', Kit.plan(deck, FAN.deck - 0.026, FAN.deck, { bevel: 0, curve: 24 }));
  for (const s of [1, -1]) {
    p.add('olive', Kit.at(slab(0.02, 0.12, DECK.z * 2), s * (DECK.x - 0.01), FAN.deck - 0.06, 0));
    // Ribs pressed into the sheet, and the access covers over the coolers
    for (const z of [2.25, 0.75, -0.75, -2.25]) {
      p.add('olive', Kit.at(Kit.box(0.62, 0.02, 1.2, 0.006), s * 3.4, FAN.deck + 0.01, z));
      for (const [x, d] of [[-0.25, 0.52], [0.25, 0.52], [-0.25, -0.52], [0.25, -0.52], [0.25, 0], [-0.25, 0]]) p.add('zinc', Kit.at(Kit.hex(0.022, 0.025), s * 3.4 + x, FAN.deck + 0.03, z + d)); // prettier-ignore
    }
    for (const z of [0, 2.72, -2.72]) p.add('olive', Kit.at(Kit.box(1.05, 0.018, 0.34, 0.005), s * 2.35, FAN.deck + 0.008, z)); // prettier-ignore
  }
  for (const f of [1, -1]) {
    p.add('olive', Kit.at(slab(DECK.x * 2, 0.12, 0.02), 0, FAN.deck - 0.06, f * (DECK.z - 0.01)));
    for (let i = 0; i < 14; i++) p.add('zinc', Kit.at(Kit.hex(0.024, 0.025), -3.6 + i * 0.554, FAN.deck + 0.012, f * (DECK.z - 0.05))); // prettier-ignore
  }
  p.anchors.push([2.6, FAN.deck, 2.8], [-2.6, FAN.deck, 2.8], [2.6, FAN.deck, -2.8], [-2.6, FAN.deck, -2.8]);
}

/** Frames that carry the coolers of each bank on the cylinder heads, with rubber strips that seal them. */
export function coolerframes(p: Part): void {
  const length = COOLER.front - COOLER.rear;
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const post = (z: number) => Kit.at(Kit.box(COOLER.out - COOLER.x, HIGH - LOW, 0.04, 0.008), s * MID_X, (HIGH + LOW) / 2, z); // prettier-ignore
    p.addBank(bank, 'alu', post(COOLER.front + 0.03), post(0), post(COOLER.rear - 0.03));
    for (const y of [LOW - 0.03, HIGH + 0.035]) {
      p.addBank(bank, 'alu', Kit.at(slab(0.06, 0.05, length + 0.1), s * (COOLER.x - 0.04), y, 0), Kit.at(slab(0.06, 0.05, length + 0.1), s * (COOLER.out + 0.02), y, 0)); // prettier-ignore
      for (const z of [-2.2, -0.75, 0.75, 2.2]) p.addBank(bank, 'alu', Kit.at(slab(COOLER.out - COOLER.x, 0.03, 0.14), s * MID_X, y, z)); // prettier-ignore
    }
    for (const z of [1.5, -1.5]) for (const y of [LOW, HIGH]) p.addBank(bank, 'rubber', Kit.at(slab(0.03, 0.05, 2.9), s * (COOLER.x + 0.01), y, z)); // prettier-ignore
    // Brackets down to the covers of the cylinders
    for (const z of [2.42, 1.4, 0.5, -0.5, -1.4, -2.3]) {
      p.addBank(bank, 'forged', Kit.bar([[s * 2.93, 2.02, z], [s * 3.02, 2.0, z], [s * 3.06, LOW + 0.02, z], [s * 3.12, LOW - 0.02, z]], 0.12, 0.025, () => [s, 0.3, 0])); // prettier-ignore
      p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.026, 0.03, 'x'), s * 3.06, LOW + 0.13, z));
    }
    p.anchors.push([s * COOLER.out, LOW, 0], [s * COOLER.out, HIGH, 0]);
  }
}

/** Core of flat tubes and fins between two tanks, from z0 to z1 on one side. */
function core(p: Part, s: number, z0: number, z1: number): void {
  const [x, width] = [s * MID_X, COOLER.out - COOLER.x - 0.14];
  const middle = (z0 + z1) / 2;
  const length = z1 - z0;
  for (const z of [z0 + 0.06, z1 - 0.06]) p.addBank(s > 0 ? 0 : 1, 'alu', Kit.at(Kit.box(width + 0.04, HIGH - LOW - 0.08, 0.12, 0.03), x, (HIGH + LOW) / 2, z)); // prettier-ignore
  const inner = length - 0.24;
  for (const y of [LOW + 0.06, HIGH - 0.06])
    p.addBank(s > 0 ? 0 : 1, 'alu', Kit.at(slab(width, 0.03, inner), x, y, middle));
  for (let i = 0; i < 20; i++) p.addBank(s > 0 ? 0 : 1, 'satin', slab(width - 0.02, 0.03, inner, x, LOW + 0.13 + i * ((HIGH - LOW - 0.26) / 19), middle)); // prettier-ignore
  for (let i = 0; i < 42; i++) p.addBank(s > 0 ? 0 : 1, 'aluDark', slab(width - 0.06, HIGH - LOW - 0.14, 0.006, x, (HIGH + LOW) / 2, middle - inner / 2 + (i + 0.5) * (inner / 42))); // prettier-ignore
}

/** Oil coolers of the engine, at the front of either side. */
export function enginecoolers(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    core(p, s, 0.05, COOLER.front - 0.02);
    // Ports for the hoses from the damper housing, and the thermostatic bypass valve
    p.addBank(bank, 'alu', Kit.at(Kit.box(0.44, 0.34, 0.14, 0.03), s * MID_X, LOW + 0.2, COOLER.front + 0.08));
    for (const x of [3.32, 3.58]) p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.085, 0.1, 'z', 14), s * x, 2.0, COOLER.front + 0.14)); // prettier-ignore
    p.addBank(bank, 'brass', Kit.at(Kit.hex(0.08, 0.12, 'z'), s * 3.45, LOW + 0.36, COOLER.front + 0.13));
    p.anchors.push([s * COOLER.out, 2.7, 1.5]);
  }
}

/** Oil coolers of the transmission, behind them. */
export function transcoolers(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    core(p, s, COOLER.rear + 0.02, -0.05);
    p.addBank(bank, 'alu', Kit.at(Kit.box(0.4, 0.34, 0.12, 0.03), s * MID_X, LOW + 0.2, COOLER.rear - 0.07));
    p.addBank(bank, 'brass', Kit.at(Kit.hex(0.08, 0.12, 'z'), s * 3.45, LOW + 0.36, COOLER.rear - 0.12));
    for (const x of [3.34, 3.56]) p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.075, 0.14, 'z', 14), s * x, 1.98, COOLER.rear - 0.13)); // prettier-ignore
    p.anchors.push([s * COOLER.out, 2.7, -1.5]);
  }
}

/** Wire screens that keep stones and leaves out of the coolers. */
export function coolerscreens(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const x = s * (COOLER.out + 0.035);
    for (const [z0, z1] of [
      [0.06, 2.94],
      [-2.94, -0.06],
    ]) {
      const middle = (z0 + z1) / 2;
      const [length, height] = [z1 - z0, HIGH - LOW - 0.04];
      const y = (HIGH + LOW) / 2;
      for (const d of [-1, 1]) {
        p.addBank(bank, 'olive', Kit.at(slab(0.035, 0.07, length), x, y + d * (height / 2 - 0.035), middle));
        p.addBank(bank, 'olive', Kit.at(slab(0.035, height, 0.07), x, y, middle + d * (length / 2 - 0.035)));
      }
      for (let i = 1; i < 20; i++) p.addBank(bank, 'zinc', slab(0.006, 0.007, length - 0.1, x, y - height / 2 + (i * height) / 20, middle)); // prettier-ignore
      for (let i = 1; i < 32; i++)
        p.addBank(bank, 'zinc', slab(0.006, height - 0.1, 0.007, x, y, z0 + (i * length) / 32));
      for (const d of [-1, 1]) for (const e of [-1, 1]) p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.024, 0.025, 'x'), x + s * 0.025, y + d * (height / 2 - 0.035), middle + e * (length / 2 - 0.09))); // prettier-ignore
      p.anchors.push([x, y, middle]);
    }
  }
}

/** Sheet plates between and round the cylinders, which press the cooling air through the fins. */
export function deflectors(p: Part): void {
  for (const bank of BANKS) {
    const s = sideOf(bank);
    const zs = zsOf(bank);
    for (const [i, z] of zs.entries()) {
      // On both sides of the barrels, each plate closes the gap between two cylinders
      if (i < 5)
        for (const out of [0.535, -0.535]) {
          p.addBank(bank, 'satin', slab(0.014, 0.74, 0.3, s * out, 1.69, z - 0.475));
          for (const y of [1.42, 1.96]) p.addBank(bank, 'zinc', Kit.at(Kit.hex(0.02, 0.02, 'x'), s * (out + Math.sign(out) * 0.018), y, z - 0.475)); // prettier-ignore
        }
      if (i < 5) p.addBank(bank, 'satin', slab(1.0, 0.012, 0.045, 0, 1.285, z - 0.475));
    }
    // Shrouds round the barrels at both ends
    for (const [z, dir] of [
      [zs[0], 1],
      [zs[5], -1],
    ]) {
      const curve = arc(0, 0, 0.53, 22, 158, 12);
      const back = arc(0, 0, 0.518, 158, 22, 12);
      const shroud = Kit.ext(Kit.poly([...curve, ...back]), 0.7, { bevel: 0 });
      p.addBank(bank, 'satin', Kit.at(shroud.rotateX(dir > 0 ? Math.PI / 2 : -Math.PI / 2), 0, 1.69, z));
    }
    const [x, y] = inBank(1.7, 0.54, s);
    p.anchors.push([x, y, zs[2] - 0.475], [x, y, zs[0] - 0.475]);
  }
}

/** Walls at both ends that keep the warm air apart from the cool, and the plates below and beside the turbochargers. */
export function endshrouds(p: Part): void {
  const front = Kit.poly(mirrored([[0.96, 2.32], [1.0, 0.95], [1.47, 0.52], [3.0, 2.04], [COOLER.x - 0.06, 2.04], [COOLER.x - 0.06, FAN.deck - 0.03]])); // prettier-ignore
  for (const s of [1, -1]) Kit.hole(front, ...inBank(dims.camY, 0, s), 0.31);
  p.add('olive', Kit.at(Kit.ext(front, 0.018, { bevel: 0, curve: 20 }), 0, 0, 3.055));
  p.add('zinc', nutsOn([[2.6, 3.3], [1.6, 3.3], [0.5, 3.3], [-0.5, 3.3], [-1.6, 3.3], [-2.6, 3.3], [1.2, 0.95], [-1.2, 0.95], [2.9, 2.6], [-2.9, 2.6]], 3.066, 1, 0.024, 0.02)); // prettier-ignore
  const rear = Kit.rect((COOLER.x - 0.06) * 2, 0.34, 0.04, 0, FAN.deck - 0.2);
  p.add('olive', Kit.at(Kit.ext(rear, 0.018, { bevel: 0 }), 0, 0, -3.055));
  for (const s of [1, -1]) {
    // Below the turbocharger, from the adapter outward
    const low: Vec2[] = [
      [1.62, 0.55],
      [2.6, 0.4],
      [5.0, 1.3],
      [5.0, 1.95],
      [2.2, 1.95],
      [1.62, 1.5],
    ];
    p.add('olive', Kit.at(Kit.ext(Kit.poly(flipped(low, s)), 0.018, { bevel: 0 }), 0, 0, -4.14));
    const wing: Vec2[] = [
      [5.02, 1.3],
      [5.56, 1.6],
      [5.56, 3.72],
      [5.1, 3.72],
      [5.1, 3.3],
      [5.02, 3.1],
    ];
    p.add('olive', Kit.at(Kit.ext(Kit.poly(flipped(wing, s)), 0.018, { bevel: 0 }), 0, 0, -4.17));
    p.add('olive', Kit.at(slab(0.018, 2.0, 0.16), s * 5.56, 2.66, -4.1));
    const bolts: Vec2[] = [
      [2.0, 0.62],
      [2.8, 0.6],
      [3.6, 0.9],
      [4.4, 1.2],
      [2.4, 1.85],
      [3.4, 1.85],
      [4.4, 1.85],
    ];
    p.add('zinc', nutsOn(bolts.map(([x, y]) => [s * x, y] as const), -4.149, -1, 0.024, 0.02)); // prettier-ignore
    p.add('forged', Kit.at(slab(0.05, 0.05, 0.5), s * 1.75, 0.9, -3.9));
    p.anchors.push([s * 3.2, 1.6, -4.14], [s * 5.3, 2.6, -4.17]);
  }
  p.anchors.push([0, 3, 3.06]);
}
