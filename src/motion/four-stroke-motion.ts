import { Color, CylinderGeometry, InstancedMesh, Matrix4, MeshBasicMaterial } from 'three';
import type { Assembly } from '../modeling/assembly';
import { crankAt, CYCLE_DEG, type FourStrokeDims, sinceFiring, type Stroke, strokeOf, STROKES } from './four-stroke';
import type { Motion, MotionEffect, MotionState } from './types';

const RPM = 26;
/** With more cylinders than this, the read-out lists the strokes, each with its cylinders. */
const MAX_CHANNELS = 4;
const GAS_COLORS: Record<Stroke, number> = {
  power: 0xff7a2a,
  exhaust: 0x7d8896,
  intake: 0x3f97ff,
  compression: 0xe8bd3a,
};

/** Frame of a cylinder: y runs up its bore, from the center of the crankshaft. */
export type BoreFrame = (cylinder: number) => Matrix4;

/** Motion of a four-stroke piston engine: crank angle, the stroke of each cylinder, and gas in the bores. */
export function fourStroke(dims: FourStrokeDims, bore: BoreFrame): Motion {
  const cylinders = dims.tdcOffset.map((_, i) => i);
  const byStroke = cylinders.length > MAX_CHANNELS;
  return {
    degreesPerSecond: RPM * 6,
    period: CYCLE_DEG * 2, // so that the camshaft and other slow parts do not jump
    stepsTitle: 'fourStrokes',
    channels: (t, text) => [
      t('crank'),
      ...(byStroke
        ? STROKES.map((stroke) => t(stroke))
        : cylinders.map((i) => text.cylinderNames?.[i] ?? t('cylinder', { n: i + 1 }))),
    ],
    read: (phase, channel, t) => {
      if (channel === 0) return { text: `${Math.floor(phase % CYCLE_DEG)}°` };
      if (byStroke) {
        const tone = STROKES[channel - 1];
        const members = cylinders.filter((i) => strokeOf(dims, phase, i) === tone);
        return { text: members.map((i) => i + 1).join(' · '), tone };
      }
      const stroke = strokeOf(dims, phase, channel - 1);
      return { text: t(stroke), tone: stroke };
    },
    createEffect: (assembly) => createGas(dims, bore, assembly),
  };
}

/** Colored gas columns between piston crown and head, seen through the glass housing in X-ray. */
function createGas(dims: FourStrokeDims, bore: BoreFrame, assembly: Assembly): MotionEffect {
  const housing = assembly.parts.find((part) => part.definition.boreShell);
  const frames = dims.tdcOffset.map((_, i) => bore(i));
  const radius = dims.boreR - 0.015;
  const gas = new InstancedMesh(
    new CylinderGeometry(radius, radius, 1, 32),
    new MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }),
    frames.length,
  );
  const matrix = new Matrix4();
  const color = new Color(1, 1, 1);
  frames.forEach((_, i) => gas.setColorAt(i, color));
  gas.frustumCulled = false;
  gas.visible = false;
  gas.renderOrder = 2;

  const update = ({ phase, explode, running }: MotionState) => {
    gas.visible = running && explode < 0.02 && housing !== undefined && housing.ghost > 0.4;
    if (!gas.visible) return;
    frames.forEach((frame, i) => {
      const crown = crankAt(dims, phase, i).pin + dims.pinToCrown;
      const height = Math.max(0.01, dims.headY - crown);
      gas.setMatrixAt(
        i,
        matrix
          .makeScale(1, height, 1)
          .setPosition(0, crown + height / 2, 0)
          .premultiply(frame),
      );
      const stroke = strokeOf(dims, phase, i);
      gas.setColorAt(i, color.set(GAS_COLORS[stroke]).multiplyScalar(glow(stroke, sinceFiring(dims, phase, i))));
    });
    gas.instanceMatrix.needsUpdate = true;
    if (gas.instanceColor) gas.instanceColor.needsUpdate = true;
  };
  const dispose = () => {
    gas.geometry.dispose();
    gas.material.dispose();
    gas.dispose();
  };
  return { object: gas, update, dispose };
}

/** Brightness of the gas: a flash that fades after firing, and a build-up while it is compressed. */
function glow(stroke: Stroke, sinceFired: number): number {
  if (stroke === 'power') return 2.6 * Math.exp(-sinceFired / 70) + 0.5;
  if (stroke === 'compression') return 0.35 + 1.1 * ((sinceFired - 540) / 180) ** 2;
  return 0.7;
}
