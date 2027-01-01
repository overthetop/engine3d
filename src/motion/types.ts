import type { Object3D } from 'three';
import type { EngineText } from '../engines/types';
import type { TextKey, Translate } from '../i18n/types';
import type { Assembly } from '../modeling/assembly';

/** One reading in the strip above the controls. "tone" picks its color: [data-tone] in readout.css. */
export interface Reading {
  text: string;
  tone?: string;
}

export interface MotionState {
  phase: number;
  explode: number;
  running: boolean;
}

/** Something drawn only while the engine runs, such as the gas in the cylinders. */
export interface MotionEffect {
  object: Object3D;
  update: (state: MotionState) => void;
  dispose: () => void;
}

/**
 * How an engine runs. The app only advances a phase in degrees; what that means is up to the motion,
 * so an engine without cylinders needs no change to the shared code.
 */
export interface Motion {
  degreesPerSecond: number;
  /** Degrees after which the phase starts again. */
  period: number;
  /** Heading above the steps in the inspector. */
  stepsTitle: TextKey;
  /** Names of the readings. The first one is narrow, and small phones leave it out. */
  channels: (t: Translate, text: EngineText) => readonly string[];
  read: (phase: number, channel: number, t: Translate, text: EngineText) => Reading;
  createEffect?: (assembly: Assembly) => MotionEffect;
}
