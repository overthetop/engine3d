import { Matrix4 } from 'three';
import { RAD } from '../../math';
import type { Part, PartInstances } from '../../modeling/part';
import { crankAt } from '../../motion/crank';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import type { TankPart } from './catalog';
import { dims } from './dims';
import type { TankMoving } from './moving';
import { KINDS, rocker, valveAt } from './rockers';
import { bore, CYLINDERS, seatFrame, SIDES, valveAxis } from './shapes';

/** The springs stand this far up the stem, and are this long while the valve is closed. */
export const SPRING = { from: 0.47, length: 0.275 };
/** Middles of the top ring, the two rings below it and the oil ring, above the pin. */
const TOP_RING = 0.372;
const RING_HEIGHTS = [0.325, 0.278, 0.214];

/** Sets every moving piece. Nothing is allocated per frame, except by the math of the crank. */
export function createPose(moving: TankMoving, parts: ReadonlyMap<string, Part>): Pose {
  const m = new Matrix4();
  const frame = new Matrix4();
  const turned = new Matrix4();
  const { piston, pins, rods, rodBearings, rings, topRing, intakeValves, exhaustValves, springs, retainers, rockers } =
    moving;
  const valves = { intake: intakeValves, exhaust: exhaustValves };
  const ends = KINDS.map((kind) => ({ kind, side: SIDES[kind], axis: valveAxis(SIDES[kind]), ...rocker(kind) }));
  const instances: PartInstances[] = [piston, pins, rods, rodBearings, rings.compression, rings.oil, topRing, intakeValves, exhaustValves, springs, retainers, rockers.intake, rockers.exhaust]; // prettier-ignore

  const lateral = (id: TankPart, explode: number) => parts.get(id)?.lateral(explode, 1);

  const poseCrankDrive = (phase: number, explode: number, c: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, c);
    bore(c, lateral('rods', explode), frame);
    rods.setMatrixAt(c, m.makeRotationZ(tilt).setPosition(x, y, 0).premultiply(frame));
    bore(c, lateral('rodbearings', explode), frame);
    rodBearings.setMatrixAt(c, m.makeRotationZ(tilt).setPosition(x, y, 0).premultiply(frame));
    bore(c, lateral('pistons', explode), frame);
    piston.setMatrixAt(c, m.makeTranslation(0, pin, 0).premultiply(frame));
    bore(c, lateral('pins', explode), frame);
    pins.setMatrixAt(c, m.makeTranslation(0, pin, 0).premultiply(frame));
    bore(c, lateral('rings', explode), frame);
    poseRings(rings, c, frame, pin, RING_HEIGHTS, explode);
    const wide = 1 + 0.3 * explode;
    m.makeScale(wide, 1, wide).setPosition(0, pin + TOP_RING + 0.1 * explode, 0);
    topRing.setMatrixAt(c, m.premultiply(frame));
  };

  const poseValves = (phase: number, explode: number, c: number) => {
    ends.forEach(({ kind, side, axis, pivot }, e) => {
      const { drop, turn } = valveAt(phase, c, kind);
      const lean = turned.makeRotationZ(-side * dims.valveDeg * RAD);
      const place = (s: number) => m.copy(lean).setPosition(axis.face[0] + axis.way[0] * s, axis.face[1] + axis.way[1] * s, 0); // prettier-ignore
      seatFrame(c, lateral(kind === 'intake' ? 'intakevalves' : 'exhaustvalves', explode), frame);
      valves[kind].setMatrixAt(c, place(-drop).premultiply(frame));
      seatFrame(c, lateral('retainers', explode), frame);
      retainers.setMatrixAt(c * 2 + e, place(SPRING.from + SPRING.length - drop).premultiply(frame));
      seatFrame(c, lateral('springs', explode), frame);
      place(SPRING.from).multiply(turned.makeScale(1, 1 - drop / SPRING.length, 1));
      springs.setMatrixAt(c * 2 + e, m.premultiply(frame));
      seatFrame(c, lateral('rockerarms', explode), frame);
      m.makeRotationZ(turn).setPosition(pivot[0], pivot[1], 0);
      rockers[kind].setMatrixAt(c, m.premultiply(frame));
    });
  };

  return (phase, explode) => {
    const turn = phase * RAD;
    for (const { spin, ratio, axis } of moving.wheels) spin.rotation[axis] = turn * ratio;
    for (const c of CYLINDERS) {
      poseCrankDrive(phase, explode, c);
      poseValves(phase, explode, c);
    }
    for (const { id, mesh } of moving.seated) {
      const shift = parts.get(id)?.lateral(explode, 1);
      for (const c of CYLINDERS) mesh.setMatrixAt(c, seatFrame(c, shift, frame));
      mesh.instanceMatrix.needsUpdate = true;
    }
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
