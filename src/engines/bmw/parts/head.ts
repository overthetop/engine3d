import { type Group, Matrix4, Path, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { camCenter, COVER_Y, fingerShaft, FLOOR_Y, HALF, HEAD_W, intakePiece, onIntake, PORT_OUT, rowOf, type Side, SIDES, valveFrame } from '../shapes'; // prettier-ignore
import { BOLT_X } from './block';

const LEAN = dims.tiltDeg * RAD;

/** Aluminum cylinder head: chambers with a roof like a tent, ports on both sides, and the cam bearings. */
export function head(p: Part): void {
  const y0 = dims.headY;
  const inside = p.addHidden();
  const slab = Kit.rect(1.3, HALF * 2, 0.08);
  for (const z of dims.bores) Kit.hole(slab, 0, z, dims.boreR);
  p.add('deck', Kit.plan(slab, y0, y0 + 0.02, { bevel: 0, curve: 18 }));
  p.add('alu', Kit.plan(slab, y0 + 0.02, 2.31, { bevel: 0, curve: 18 }));
  p.add('alu', Kit.loft([{ y: 2.31, w: 1.3, d: HALF * 2, r: 0.08 }, { y: 2.42, w: 1.34, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y - 0.08, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }, { y: FLOOR_Y, w: HEAD_W * 2, d: HALF * 2, r: 0.08 }])); // prettier-ignore
  const wall = Kit.rect(HEAD_W * 2, HALF * 2, 0.08);
  wall.holes.push(Kit.rectPath(HEAD_W * 2 - 0.13, HALF * 2 - 0.14, 0.05));
  p.add('alu', Kit.plan(wall, FLOOR_Y - 0.01, COVER_Y - 0.02, { bevel: 0.008 }));
  p.add('deck', Kit.plan(wall, COVER_Y - 0.02, COVER_Y, { bevel: 0 }));
  for (const z of dims.bores) {
    // Tube for the spark plug, and its thread in the chamber
    p.add('satin', Kit.at(Kit.ring(0.085, 0.102, COVER_Y + 0.31 - FLOOR_Y, 'y', 20), 0, (COVER_Y + 0.31 + FLOOR_Y) / 2, z)); // prettier-ignore
    for (const side of SIDES) chamber(p, inside, side, z);
  }
  for (const side of SIDES) bearings(p, inside, side);
  outside(p);
  for (const z of dims.bores) p.anchors.push([0, y0, z]);
}

/** One half of a chamber's roof with its two valve seats, and the guides above it. */
function chamber(p: Part, inside: Group, side: Side, z: number): void {
  const { x, r, z: apart } = rowOf(side);
  const roof = new Shape();
  roof.absellipse(0, 0, dims.boreR / Math.cos(LEAN), dims.boreR, -Math.PI / 2, Math.PI / 2, false, 0);
  for (const s of [-1, 1]) {
    const seat = new Path();
    seat.absarc(x / Math.cos(LEAN), s * apart, r - 0.002, 0, Math.PI * 2, true);
    roof.holes.push(seat);
  }
  const plate = Kit.at(Kit.ext(roof, 0.03, { bevel: 0, curve: 14 }), 0, 0.015, 0, -Math.PI / 2);
  const place = valveFrame(side, z).multiply(new Matrix4().makeTranslation(-x / Math.cos(LEAN), 0, 0));
  p.mesh('bowl', [plate.applyMatrix4(place)], inside);
  for (const s of [-1, 1]) {
    const frame = valveFrame(side, z + s * apart);
    const put = (g: ReturnType<typeof Kit.cyl>) => g.applyMatrix4(frame);
    p.mesh('satin', [put(Kit.at(Kit.ring(r - 0.03, r + 0.006, 0.05, 'y', 20, 0), 0, 0.03, 0))], inside);
    p.mesh('alu', [put(Kit.at(Kit.cyl(0.15, 0.12, 'y', 16, 0), 0, 0.43, 0))], inside);
    p.mesh('bronze', [put(Kit.at(Kit.ring(0.031, 0.05, 0.16, 'y', 12), 0, 0.56, 0))], inside);
  }
}

/** Seven saddles for a camshaft, and blocks that carry the shaft of the fingers. */
function bearings(p: Part, inside: Group, side: Side): void {
  const [x, y] = camCenter(side);
  const [fx, fy] = fingerShaft(side);
  for (const z of dims.mains) {
    const s = new Shape();
    s.moveTo(-0.15, FLOOR_Y - y);
    s.lineTo(0.15, FLOOR_Y - y);
    s.lineTo(0.15, 0);
    s.lineTo(0.112, 0);
    s.absarc(0, 0, 0.112, 0, -Math.PI, true);
    s.lineTo(-0.15, 0);
    p.mesh('alu', [Kit.at(Kit.ext(s, 0.15, { bevel: 0.008, curve: 10 }), x, y, z * 0.985)], inside);
    p.mesh(
      'alu',
      [Kit.at(Kit.box(0.17, fy - FLOOR_Y + 0.09, 0.13, 0.014), fx, (fy + FLOOR_Y + 0.07) / 2, z * 0.985)],
      inside,
    );
    p.mesh('forged', [Kit.at(Kit.hex(0.06, 0.05), side * BOLT_X, FLOOR_Y + 0.025, z * 0.985)], inside);
  }
}

function outside(p: Part): void {
  for (const z of dims.bores) {
    // Intake flange, square to the way of the air
    const flange = Kit.rect(0.74, 0.66, 0.2);
    Kit.hole(flange, 0, 0, 0.23);
    const pad = Kit.at(Kit.ext(flange, 0.07, { bevel: 0.01, curve: 14 }), 0, 0, 0, Math.PI / 2, Math.PI / 2);
    p.add('alu', intakePiece(pad, 0.03, z));
    p.add('alu', intakePiece(Kit.at(Kit.cyl(0.29, 0.24, 'y', 24, 0), 0, 0, 0), -0.1, z));
    p.add('dark', intakePiece(Kit.cyl(0.228, 0.01, 'y', 24, 0), 0.02, z));
    // Exhaust port
    const [x, y] = PORT_OUT;
    p.add('deck', Kit.at(Kit.ext(Kit.rect(0.6, 0.46, 0.16), 0.05, { bevel: 0.008, curve: 6 }).rotateY(Math.PI / 2), x - 0.005, y, z)); // prettier-ignore
    p.add('dark', Kit.at(Kit.cyl(0.16, 0.012, 'x', 24, 0), x - 0.03, y, z));
    p.add('alu', Kit.at(Kit.box(0.26, 0.3, 0.5, 0.03), x + 0.12, y - 0.04, z));
  }
  for (const s of SIDES) {
    p.add('alu', Kit.at(Kit.box(0.035, 0.05, HALF * 2 - 0.1), s * (HEAD_W + 0.005), 3.3, 0));
    for (const z of dims.mains.slice(1, -1)) p.add('alu', Kit.at(Kit.box(0.035, 0.74, 0.05, 0.012), s * (HEAD_W + 0.005), 3.04, z)); // prettier-ignore
  }
  // Coolant leaves on the intake side
  for (const z of [1.82, 0, -1.82]) {
    const [x, y] = onIntake(0.02, -0.36);
    p.add('alu', Kit.at(Kit.cyl(0.08, 0.1, 'x', 16), x - 0.06, y, z));
  }
  // Lifting eye, and the plate that closes the rear end with the cam sensors
  const eye = Kit.rect(0.2, 0.42, 0.09);
  Kit.hole(eye, 0, 0.12, 0.055);
  p.add('zinc', Kit.at(Kit.ext(eye, 0.04).rotateY(Math.PI / 2), -HEAD_W - 0.03, 3.28, -2.7));
  p.add('bolt', Kit.boltAt(0.035, 0.05, -HEAD_W - 0.05, 3.14, -2.7, 0, 0, Math.PI / 2));
  p.add('alu', Kit.at(Kit.box(1.3, 0.5, 0.04, 0.012), 0, 3.12, -HALF - 0.015));
  p.add('zinc', Kit.boltsOn([[-0.58, 2.93], [0.58, 2.93], [-0.58, 3.31], [0.58, 3.31], [0, 2.93], [0, 3.31]], -HALF - 0.035, -1, 0.026)); // prettier-ignore
}
