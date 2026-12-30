import { type BufferGeometry, Group, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims, lower } from '../dims';
import type { SubmarineMoving } from '../moving';
import { bevel, boltRing } from '../shapes';
import { sprocket, timingChain } from './camshafts';

const PIN_R = 0.125;
const MAIN_R = 0.14;

/** Oval web around the main journal and the crankpin, with a flat balance pad opposite the pin. */
function web(): Shape {
  const s = new Shape();
  s.absarc(dims.crankR, 0, 0.185, -1.25, 1.25, false);
  s.lineTo(0.02, 0.225);
  s.absarc(0, 0, 0.24, Math.PI - 1.15, Math.PI + 1.15, false);
  s.lineTo(0.02, -0.225);
  return s;
}

/** Journals, webs and pins. The pins point in the given directions, in radians from +X, around (0, 0). */
function throws(p: Part, spin: Group, directions: readonly number[]): void {
  const forged: BufferGeometry[] = [];
  const steel: BufferGeometry[] = [];
  const dark: BufferGeometry[] = [];
  for (const z of dims.mains) steel.push(Kit.at(Kit.cyl(MAIN_R, 0.26, 'z', 24), 0, 0, z));
  directions.forEach((direction, i) => {
    const z = dims.cylinders[i];
    const [x, y] = [Math.cos(direction) * dims.crankR, Math.sin(direction) * dims.crankR];
    for (const side of [-1, 1]) {
      forged.push(Kit.at(Kit.ext(web(), 0.075, { bevel: 0.01, curve: 8 }), 0, 0, z + side * 0.1375, 0, 0, direction));
      steel.push(Kit.at(Kit.cyl(PIN_R + 0.02, 0.012, 'z', 24, 0), x, y, z + side * 0.096));
    }
    steel.push(Kit.at(Kit.cyl(PIN_R, 0.2, 'z', 24, 0), x, y, z));
    // Oil hole of the pin, and the plug of its drilling
    dark.push(
      Kit.at(Kit.cyl(0.013, 0.252, 'x', 8, 0), x, y, z + 0.03, 0, 0, direction + Math.PI / 2),
      Kit.at(Kit.cyl(0.035, 0.004, 'z', 12, 0), x, y, z + 0.177),
    );
  });
  p.mesh('forged', forged, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
}

/** Lower crankshaft, with the bevel gear of the vertical drive and the gear of the pumps. */
export function crank(p: Part, moving: SubmarineMoving): void {
  const spin = (moving.crank = new Group());
  p.content.add(spin);
  throws(
    p,
    spin,
    lower.tdcOffset.map((offset) => (90 + offset) * RAD),
  );
  const { r, teeth } = dims.pumpGear;
  p.mesh(
    'satin',
    [
      ...bevel(dims.bevelR, dims.bevelTeeth, 0.14).map((g) => Kit.at(g, 0, 0, dims.driveZ)),
      Kit.at(
        Kit.gear(r, teeth, 0.09, { bore: 0.1, depth: 0.03, holes: 6, holeR: 0.045, holeAt: 0.19 }),
        0,
        0,
        dims.frontZ,
      ),
    ],
    spin,
  );
  p.mesh(
    'steel',
    [
      Kit.at(Kit.cyl(0.14, 0.9, 'z', 32), 0, 0, -2.48),
      Kit.at(Kit.cyl(0.29, 0.06, 'z', 40), 0, 0, -2.95),
      Kit.at(Kit.cyl(0.11, 0.42, 'z', 28), 0, 0, 4.24),
    ],
    spin,
  );
  p.mesh('bolt', [...boltRing(8, 0.18, [0, 0, 4.345], 1, 0.014), Kit.at(Kit.hex(0.08, 0.05, 'z'), 0, 0, 4.46)], spin);
  p.anchors.push([0, 0, 3.45], [0, 0, 1], [0, 0, -1.4]);
}

/** Upper crankshaft, with its bevel gear, the sprocket of the camshafts and the gear of the blower. */
export function uppercrank(p: Part, moving: SubmarineMoving): void {
  const spin = (moving.upperCrank = new Group());
  spin.position.y = dims.top;
  p.content.add(spin);
  throws(
    p,
    spin,
    lower.tdcOffset.map((offset) => (-90 - offset) * RAD),
  );
  const { r, teeth } = dims.blowerGear;
  p.mesh(
    'satin',
    [
      ...bevel(dims.bevelR, dims.bevelTeeth, 0.14).map((g) => Kit.at(g, 0, 0, dims.driveZ)),
      sprocket(1, 0.08),
      Kit.at(Kit.gear(r, teeth, 0.08, { bore: 0.1, depth: 0.03, holes: 8, holeR: 0.085, holeAt: 0.32 }), 0, 0, 4.32),
      Kit.at(Kit.ring(0.1, 0.17, 0.12, 'z', 28), 0, 0, 4.34),
    ],
    spin,
  );
  p.mesh(
    'steel',
    [Kit.at(Kit.cyl(0.14, 0.5, 'z', 32), 0, 0, -2.28), Kit.at(Kit.cyl(0.1, 0.4, 'z', 28), 0, 0, 4.23)],
    spin,
  );
  p.mesh('bolt', [...boltRing(8, 0.235, [0, 0, 4.36], 1, 0.014), Kit.at(Kit.hex(0.075, 0.05, 'z'), 0, 0, 4.44)], spin);
  timingChain(p, moving);
  p.anchors.push([0, dims.top, 3.45], [0, dims.top, 1], [0, dims.top, -1.4]);
}
