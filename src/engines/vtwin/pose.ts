import { Matrix4, Quaternion, Vector3 } from 'three';
import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import type { Part, PartInstances } from '../../modeling/part';
import { crankAt } from '../../motion/crank';
import { valveLift } from '../../motion/four-stroke';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import type { VTwinPart } from './catalog';
import { dims, PLANES } from './dims';
import { PRIMARY } from './drives';
import type { VTwinMoving } from './moving';
import { RING_HEIGHTS } from './parts/pistons';
import { bore, pushrodEnds, SPRING, tappetFrame, valveX } from './shapes';

const KINDS = [0, 1] as const;

/** Sets every moving piece. */
export function createPose(moving: VTwinMoving, parts: ReadonlyMap<string, Part>): Pose {
  const m = new Matrix4();
  const local = new Matrix4();
  const frame = new Matrix4();
  const up = new Vector3(0, 1, 0);
  const one = new Vector3(1, 1, 1);
  const [way, from, to, scale] = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
  const q = new Quaternion();
  const { piston, pins, rings, rods, rodBearing, springs, retainers, rockers, tappets, pushrods, pushrodEnds: ends } = moving; // prettier-ignore
  const valves = [moving.intakeValves, moving.exhaustValves] as const;
  const instances: PartInstances[] = [piston, pins, rings.compression, rings.oil, ...valves, springs, retainers, rockers, tappets, pushrods, ends]; // prettier-ignore
  // Two pushrods for each cylinder, closed and at full lift. In between they move in a straight line, very nearly.
  const closed = KINDS.map((c) => KINDS.map((e) => pushrodEnds(c, e, 0).map((point) => new Vector3(...point))));
  const open = KINDS.map((c) => KINDS.map((e) => pushrodEnds(c, e, 1).map((point) => new Vector3(...point))));

  /** Frame of a cylinder for a part that travels with its bank. */
  const frameFor = (id: VTwinPart, cylinder: number, explode: number) =>
    bore(cylinder, parts.get(id)?.lateral(explode, 1), frame);

  const poseCylinder = (phase: number, explode: number, c: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, c);
    m.multiplyMatrices(frameFor('rods', c, explode), local.makeRotationZ(tilt).setPosition(x, y, 0));
    rods[c].position.setFromMatrixPosition(m);
    rods[c].quaternion.setFromRotationMatrix(m);
    frameFor('pistons', c, explode);
    piston.setMatrixAt(c, m.makeTranslation(0, pin, 0).premultiply(frame));
    frameFor('pins', c, explode);
    pins.setMatrixAt(c, m.makeTranslation(0, pin, 0).premultiply(frame));
    frameFor('rings', c, explode);
    poseRings(rings, c, frame, pin, RING_HEIGHTS, explode, 0.1);
  };

  const poseValve = (explode: number, c: number, e: 0 | 1, lift: number) => {
    const i = c * 2 + e;
    const drop = lift * dims.valveLift;
    const x = valveX(c, e);
    frameFor(e ? 'exhaustvalves' : 'intakevalves', c, explode);
    valves[e].setMatrixAt(c, m.makeTranslation(x, dims.seatY - drop, 0).premultiply(frame));
    frameFor('springs', c, explode);
    m.makeScale(1, (SPRING.length - drop) / SPRING.length, 1).setPosition(x, SPRING.y, 0);
    springs.setMatrixAt(i, m.premultiply(frame));
    frameFor('retainers', c, explode);
    retainers.setMatrixAt(i, m.makeTranslation(x, SPRING.y + SPRING.length - drop, 0).premultiply(frame));
    frameFor('rockerarms', c, explode);
    m.makeRotationX(-Math.asin(drop / dims.pivotZ)).setPosition(x, dims.rockerY, dims.pivotZ);
    rockers.setMatrixAt(i, m.premultiply(frame));
  };

  /** The tappet rides the lobe, and the pushrod spans the cups of tappet and rocker arm. */
  const posePushrod = (c: number, e: 0 | 1, lift: number) => {
    const i = c * 2 + e;
    tappetFrame(c, dims.lobeZ[c][e], frame);
    tappets.setMatrixAt(i, m.makeTranslation(0, dims.camBase + lift * dims.camLift, 0).premultiply(frame));
    from.lerpVectors(closed[c][e][0], open[c][e][0], lift);
    to.lerpVectors(closed[c][e][1], open[c][e][1], lift);
    const length = way.subVectors(to, from).length();
    q.setFromUnitVectors(up, way.normalize());
    pushrods.setMatrixAt(i, m.compose(from, q, scale.set(1, length, 1)));
    ends.setMatrixAt(i, m.compose(from, q, one));
  };

  return (phase, explode) => {
    const turn = -phase * RAD;
    for (const { spin, ratio, axis } of moving.wheels) spin.rotation[axis] = turn * ratio;
    poseChain(moving.links, PRIMARY, PLANES.chain, (phase / 360) * PRIMARY.wheels[0].teeth);
    // The crankpin stands at the top at phase 0
    rodBearing.position.set(-Math.sin(turn) * dims.crankR, Math.cos(turn) * dims.crankR, 0);
    for (const c of KINDS) {
      poseCylinder(phase, explode, c);
      for (const { id, mesh } of moving.seated) mesh.setMatrixAt(c, bore(c, parts.get(id)?.lateral(explode, 1), frame));
      for (const e of KINDS) {
        const lift = valveLift(dims, phase, c, e === 0);
        poseValve(explode, c, e, lift);
        posePushrod(c, e, lift);
      }
    }
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
    for (const { mesh } of moving.seated) mesh.instanceMatrix.needsUpdate = true;
  };
}
