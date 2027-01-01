import type { BufferGeometry, Group } from 'three';
import type { Vec2 } from '../../../types';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { CHAIN_Z, dims, ENDS, FRAME, LEVEL } from '../dims';
import { bar, flange, nuts, onWall, wallX } from '../shapes';

const { split, frame: top } = LEVEL;
const LENGTH = ENDS.front - ENDS.rear;
const MIDDLE = (ENDS.front + ENDS.rear) / 2;
const SIDES = [1, -1] as const;
type Side = (typeof SIDES)[number];

/** Oval crankcase doors on the camshaft side, round relief valves on the exhaust side: height, and z of each opening. */
const DOOR = { y: 1.06, w: 0.5, h: 0.86 };
const RELIEF = { y: 1.06, r: 0.27 };
const RELIEFS = [...dims.bores, CHAIN_Z - 0.03];
/** The frame bulges on the camshaft side, where the chain leaves it at the top. */
const BULGE = { z0: CHAIN_Z + 0.16, x: -1.02 };

/** Welded frame box: the walls around the crankcase, with the guides of the crossheads inside. */
export function frame(p: Part): void {
  for (const side of SIDES) wall(p, side);
  const section: Vec2[] = [[-wallX(split), split], [-wallX(1.7), 1.7], [BULGE.x, 2], [BULGE.x, top], [wallX(top), top], [wallX(split), split]]; // prettier-ignore
  const rear = Kit.poly(section.toReversed());
  rear.holes.push(Kit.rectPath(0.9, 1.5, 0.1, -0.2, 1.7));
  p.add('enamel', Kit.at(Kit.ext(rear, 0.04, { bevel: 0.005 }), 0, 0, ENDS.rear + 0.02));
  const front = Kit.poly([
    [-wallX(split), split],
    [wallX(split), split],
    [wallX(top), top],
    [-wallX(top), top],
  ]);
  p.add('enamel', Kit.at(Kit.ext(front, 0.04, { bevel: 0.005 }), 0, 0, ENDS.front - 0.02));
  // The bulge for the chain
  const depth = BULGE.z0 - ENDS.rear;
  const cheek = Kit.poly([
    [-wallX(1.7), 1.7],
    [-wallX(top), top],
    [BULGE.x, top],
    [BULGE.x, 2],
  ]);
  p.add(
    'enamel',
    Kit.at(Kit.ext(cheek, 0.03, { bevel: 0.004 }), 0, 0, BULGE.z0),
    Kit.at(bar(0.03, top - 2, depth), BULGE.x, (top + 2) / 2, ENDS.rear + depth / 2),
    Kit.at(bar(0.03, 0.37, depth), -0.93, 1.85, ENDS.rear + depth / 2, 0, 0, -0.52),
  );
  const inside = p.addHidden();
  for (const z of dims.mains) crossWall(p, inside, z);
  // Top plate, which the cylinder frame stands on. It reaches out on the camshaft side to carry the chain casing
  const deck = Kit.rect(1.62, 4.26, 0.02, 0.03, -0.035);
  for (const z of dims.bores) Kit.hole(deck, 0, -z, 0.176);
  p.add('enamel', Kit.plan(deck, top - 0.03, top, { bevel: 0.004, curve: 10 }));
  p.label('6 × 500', 0.42, 0.11, [wallX(2.1) + 0.035, 2.1, 1.02, 0, Math.PI / 2, 0], { color: '#e9f1ee', metalness: 0, roughness: 0.5 }); // prettier-ignore
  dims.bores.forEach((z) => p.anchors.push([wallX(2), 2, z]));
}

/** Side wall with the openings for doors or relief valves, stiffeners, and the foot on the bedplate. */
function wall(p: Part, side: Side): void {
  const length = Math.hypot(top - split, (top - split) * FRAME.taper);
  const up = (y: number) => ((y - split) * length) / (top - split);
  const sheet = Kit.rect(LENGTH, length, 0.01, -side * MIDDLE, length / 2);
  if (side > 0) for (const z of RELIEFS) Kit.hole(sheet, -z, up(RELIEF.y), RELIEF.r - 0.05);
  else for (const z of dims.bores) sheet.holes.push(Kit.rectPath(DOOR.w - 0.07, DOOR.h - 0.07, 0.2, z, up(DOOR.y)));
  p.add('enamel', onWall(Kit.at(Kit.ext(sheet, 0.03, { bevel: 0.004, curve: 5 }), 0, 0, -0.015), side, split, 0));
  for (const z of dims.mains) p.add('enamel', onWall(Kit.box(0.025, 1.9, 0.05, 0.006), side, 1.68, z, 0.022));
  p.add('enamel', onWall(Kit.box(LENGTH - 0.6, 0.025, 0.045, 0.006), side, 1.62, 0.2, 0.02));
  p.add('enamel', Kit.at(Kit.box(0.17, 0.035, LENGTH, 0.008), side * (wallX(split) + 0.045), split + 0.018, MIDDLE));
  const row = Array.from({ length: 16 }, (_, i) => [side * (wallX(split) + 0.085), split + 0.035, 2.07 - i * 0.31] as const); // prettier-ignore
  p.add('bolt', nuts(0.019, row));
  // Steps and lifting eyes
  for (const z of dims.bores) p.add('enamel', onWall(Kit.at(Kit.ring(0.02, 0.05, 0.022, 'x', 10, 0), 0, 0, 0.03), side, 2.55, z)); // prettier-ignore
}

/** Wall between two cylinders. It carries the planes on which the guide shoes slide. */
function crossWall(p: Part, inside: Group, z: number): void {
  const w = (y: number) => wallX(y) - 0.04;
  const sheet = Kit.poly([[-w(split), split], [-0.5, split], [-0.44, 0.62], [0.44, 0.62], [0.5, split], [w(split), split], [w(top), top - 0.04], [-w(top), top - 0.04]]); // prettier-ignore
  sheet.holes.push(Kit.rectPath(0.44, 1.55, 0.08, 0, 1.62));
  for (const x of SIDES) sheet.holes.push(Kit.rectPath(0.13, 0.3, 0.06, x * 0.53, 1.9));
  p.mesh('enamel', [Kit.at(Kit.ext(sheet, 0.026, { bevel: 0, curve: 4 }), 0, 0, z)], inside);
  const facing = SIDES.filter((s) => Math.abs(z + s * 0.1) < 2.06); // no cylinder beyond the ends
  for (const s of facing)
    for (const x of SIDES) {
      const at = z + s * 0.061;
      p.mesh('deck', [Kit.at(bar(0.03, 2.2, 0.08), x * 0.346, 1.64, at)], inside);
      p.mesh('enamel', [Kit.at(bar(0.14, 2.2, 0.016), x * 0.43, 1.64, at + s * 0.03)], inside);
      for (let i = 0; i < 4; i++) p.mesh('bolt', [Kit.at(Kit.cyl(0.012, 0.014, 'x', 4, 0), x * 0.366, 0.74 + i * 0.58, at - s * 0.01)], inside); // prettier-ignore
    }
}

/** Hinged door of a crank throw, on the camshaft side. */
export function doors(p: Part): void {
  for (const z of dims.bores) {
    const put = (...pieces: BufferGeometry[]) => pieces.map((g) => onWall(g, -1, DOOR.y, z));
    const panel = (margin: number, depth: number, out: number) =>
      Kit.at(Kit.ext(Kit.rect(DOOR.w - margin, DOOR.h - margin, 0.23 - margin * 0.4), depth, { bevel: 0.006, curve: 6 }), 0, 0, out); // prettier-ignore
    p.add('rubber', put(panel(-0.006, 0.008, 0.005)));
    p.add('enamel', put(panel(0, 0.022, 0.02), panel(0.14, 0.03, 0.04)));
    // Hinge on the right, clamps with butterfly nuts around the rest
    p.add('satin', put(...[-0.2, 0.2].flatMap((y) => [Kit.at(Kit.cyl(0.014, 0.1, 'y', 8, 0), 0.27, y, 0.03), bar(0.07, 0.05, 0.012, 0.235, y, 0.035)]))); // prettier-ignore
    for (const [x, y] of [
      [0, 0.41],
      [0, -0.41],
      [-0.235, 0.2],
      [-0.235, -0.2],
    ] as const) {
      p.add(
        'bolt',
        put(Kit.at(Kit.cyl(0.011, 0.07, 'z', 8, 0), x, y, 0.05), bar(0.035, 0.07, 0.014, x, y * 0.97, 0.045)),
      );
      p.add('zinc', put(Kit.at(bar(0.09, 0.022, 0.014, 0, 0, 0), x, y, 0.085, 0, 0, 0.6)));
    }
    p.add('satin', put(Kit.tube([[-0.13, -0.07, 0.05], [-0.13, -0.06, 0.085], [-0.13, 0.06, 0.085], [-0.13, 0.07, 0.05]], 0.009, 8, 6))); // prettier-ignore
    p.anchors.push([-wallX(DOOR.y) - 0.05, DOOR.y, z]);
  }
}

/** Relief valves on the exhaust side: a light plate on a spring, behind a flame arrester of wire gauze. */
export function relief(p: Part): void {
  for (const z of RELIEFS) {
    const put = (g: BufferGeometry, out: number) => onWall(Kit.at(g, 0, 0, out, Math.PI / 2), 1, RELIEF.y, z);
    const { r } = RELIEF;
    p.add('enamel', put(Kit.ring(r - 0.06, r, 0.028, 'y', 26, 0), 0.014));
    p.add('satin', put(Kit.ring(r - 0.075, r - 0.045, 0.09, 'y', 20, 0), 0.07)); // the gauze
    p.add('red', put(Kit.lathe([[0, 0.09], [r - 0.04, 0.09], [r - 0.02, 0.1], [r - 0.02, 0.118], [r - 0.06, 0.135], [0.07, 0.145], [0.06, 0.175], [0, 0.18]], 24), 0.018)); // prettier-ignore
    p.add('dark', put(Kit.cyl(r - 0.07, 0.01, 'y', 24, 0), 0.02)); // valve plate
    p.add('bolt', Kit.circle(8, r - 0.022).map(([x, y]) => onWall(Kit.at(Kit.hex(0.015, 0.02, 'z'), x, y, 0.038), 1, RELIEF.y, z))); // prettier-ignore
    p.anchors.push([wallX(RELIEF.y) + 0.15, RELIEF.y, z]);
  }
}

/** Casing over the camshaft's chain wheel, behind the cylinder frame, and the covers on its rear. */
export function chaincase(p: Part): void {
  const r = 0.56;
  const { camX: x, camY: y } = dims;
  const arc = Array.from({ length: 19 }, (_, i): Vec2 => {
    const a = (i / 18) * Math.PI;
    return [x + Math.cos(a) * r, y + 0.05 + Math.sin(a) * r];
  });
  const outline: Vec2[] = [[x - r, top + 0.005], [0.42, top + 0.005], [0.42, 3.5], [x + r + 0.1, 3.78], ...arc]; // prettier-ignore
  const skin = Kit.poly(outline);
  const inner = Kit.inset(outline, 0.025);
  skin.holes.push(Kit.holeOf(inner));
  const z0 = ENDS.rear + 0.17;
  const z1 = -2.19;
  p.add('enamel', Kit.at(Kit.ext(skin, z1 - z0, { bevel: 0.004, crease: 0.4 }), 0, 0, (z0 + z1) / 2));
  // Its front closes the gap beside the cylinder frame, with a hole for the camshaft
  const plate = Kit.poly(Kit.inset(outline, 0.01));
  Kit.hole(plate, x, y, 0.13);
  p.add('enamel', Kit.at(Kit.ext(plate, 0.02, { bevel: 0, crease: 0.4 }), 0, 0, z1 - 0.012));
  const lid = Kit.poly(Kit.inset(outline, -0.02));
  p.add('enamel', Kit.at(Kit.ext(lid, 0.025, { bevel: 0.006, crease: 0.4 }), 0, 0, z0 - 0.01));
  const rim = Kit.along(Kit.inset(outline, 0.01), 0.19).map(([a, b]) => [a, b, z0 - 0.022] as const);
  p.add('bolt', nuts(0.014, rim, [0, 0, -1]));
  // Round cover of the camshaft's end, and the large cover of the lower chain on the frame
  p.add('satin', Kit.at(Kit.cyl(0.24, 0.05, 'z', 32), x, y, z0 - 0.045));
  p.add('bolt', nuts(0.014, Kit.circle(8, 0.2).map(([a, b]) => [x + a, y + b, z0 - 0.07] as const), [0, 0, -1])); // prettier-ignore
  const hatch = Kit.ext(Kit.rect(1.02, 1.62, 0.12), 0.03, { bevel: 0.008, curve: 5 });
  p.add('enamel', Kit.at(hatch, -0.2, 1.7, ENDS.rear - 0.016));
  for (const dy of [-0.4, 0.4]) {
    p.add('enamel', Kit.at(Kit.ext(Kit.rect(0.5, 0.55, 0.1), 0.02, { bevel: 0.006, curve: 5 }), -0.2, 1.7 + dy, ENDS.rear - 0.04)); // prettier-ignore
    p.add('satin', Kit.at(bar(0.14, 0.02, 0.03), -0.2, 1.7 + dy, ENDS.rear - 0.065));
  }
  p.add('bolt', nuts(0.014, Kit.along([[-0.68, 0.93], [0.28, 0.93], [0.28, 2.47], [-0.68, 2.47]], 0.2).map(([a, b]) => [a, b, ENDS.rear - 0.03] as const), [0, 0, -1])); // prettier-ignore
  p.label('↻', 0.16, 0.16, [x, y + 0.36, z0 - 0.026, 0, Math.PI, 0], {
    color: '#e9f1ee',
    metalness: 0,
    roughness: 0.5,
  });
  p.anchors.push([x, y + 0.3, z0]);
}

/** Casing at the front end, around the damper, with a cover for the shaft. */
export function forecover(p: Part): void {
  const { front } = ENDS;
  const box = Kit.rect(1.9, 1.98, 0.08, 0, -0.03);
  Kit.hole(box, 0, 0, 0.34);
  const rim = Kit.rect(1.9, 1.98, 0.08, 0, -0.03);
  rim.holes.push(Kit.rectPath(1.82, 1.9, 0.06, 0, -0.03));
  p.add('enamel', Kit.at(Kit.ext(rim, 0.2, { bevel: 0.005, curve: 4 }), 0, 0, front + 0.1));
  p.add('enamel', Kit.at(Kit.ext(box, 0.03, { bevel: 0.006, curve: 8 }), 0, 0, front + 0.212));
  p.add('satin', Kit.at(Kit.lathe([[0, 0], [0.4, 0], [0.4, 0.03], [0.36, 0.04], [0.33, 0.1], [0.15, 0.13], [0, 0.13]], 36, 'z'), 0, 0, front + 0.225)); // prettier-ignore
  p.add(
    'bolt',
    nuts(
      0.016,
      Kit.circle(12, 0.375).map(([a, b]) => [a, b, front + 0.255] as const),
      [0, 0, 1],
    ),
  );
  const edge = Kit.along(
    [
      [-0.9, -0.97],
      [0.9, -0.97],
      [0.9, 0.91],
      [-0.9, 0.91],
    ],
    0.25,
  );
  p.add(
    'bolt',
    nuts(
      0.015,
      edge.map(([a, b]) => [a, b, front + 0.227] as const),
      [0, 0, 1],
    ),
  );
  for (const x of [-0.66, 0.66]) {
    p.add('enamel', Kit.at(Kit.ext(Kit.rect(0.34, 0.9, 0.14), 0.022, { bevel: 0.006, curve: 6 }), x, 0, front + 0.235));
    p.add('satin', Kit.at(bar(0.02, 0.16, 0.03), x, 0, front + 0.26));
  }
  flange(p, [0.72, -0.72, front + 0.24], [0, 0, 1], 0.06, 6);
  p.anchors.push([0, 0.3, front + 0.28]);
}
