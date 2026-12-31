/** What an engine must provide. See "Adding an engine" in AGENTS.md. */
import type { LanguageId } from '../i18n/languages';
import type { Filter, PartDefinition } from '../modeling/definition';
import type { WiringDefinition } from '../modeling/wiring';
import type { Part } from '../modeling/part';
import type { Motion } from '../motion/types';

export type { PartDefinition } from '../modeling/definition';

export interface PartText {
  name: string;
  material: string;
  what: string;
  purpose: string;
  note: string;
  /** Pairs of symptom and likely cause. */
  wear: readonly (readonly [symptom: string, cause: string])[];
  /** What the maker's documents say about repairing it. */
  service?: readonly string[];
}

/** Text of one device of the wiring harness. */
export interface DeviceText {
  name: string;
  /** What it is, and where it sits. */
  what: string;
  /** How its signal or current works, with typical figures. */
  signal: string;
  /** What happens when it fails. */
  fault: string;
}

export interface EngineText<PartId extends string = string> {
  name: string;
  tagline: string;
  specs: readonly (readonly [label: string, value: string])[];
  subsystems: Readonly<Record<Filter, string>>;
  /** Heading of each part's note. */
  noteTitle: string;
  /** Names of the cylinders, if "Cylinder 1" and so on would not do. */
  cylinderNames?: readonly string[];
  /** Shown in the inspector while no part is selected. */
  primer: {
    title: string;
    steps: readonly (readonly [name: string, text: string])[];
    noteTitle: string;
    note: string;
    hint: string;
  };
  parts: Readonly<Record<PartId, PartText>>;
  /** What the repair advice rests on, and what is missing. Shown with every part. */
  repairNote?: string;
  /** Only for an engine with a harness. */
  wiring?: Readonly<Record<string, DeviceText>>;
}

/** Text of an engine with a harness, so that a missing device does not compile. */
export interface WiredText<PartId extends string, DeviceId extends string> extends EngineText<PartId> {
  wiring: Readonly<Record<DeviceId, DeviceText>>;
}

export interface EngineLabel {
  name: string;
  note: string;
}

/** The small part of an engine that every page needs: its name in the menu, and how to load the rest. */
export interface EngineEntry {
  /** Lower case. Also the link (#id) and the theme (body[data-engine=id]). */
  id: string;
  /** SVG content on a 32 × 32 grid. */
  icon: string;
  labels: Readonly<Record<LanguageId, EngineLabel>>;
  load: () => Promise<{ default: EngineDefinition }>;
  text: Readonly<Record<LanguageId, () => Promise<{ default: EngineText }>>>;
}

/** Sets every moving part for a phase of the motion, in degrees, and an explode amount from 0 to 1. */
export type Pose = (phase: number, explode: number) => void;

/** A freshly built engine's own code: one builder per part, then its pose. */
export interface EngineModel {
  build: Readonly<Record<string, (part: Part) => void>>;
  pose: (parts: ReadonlyMap<string, Part>) => Pose;
}

export interface EngineDefinition {
  id: string;
  /** Highlight color in 3D. */
  accent: number;
  /** Colors of the background, from the center outward. */
  backdrop: { inner: string; mid: string; outer: string };
  /** Azimuth and elevation of the home view, in degrees. */
  view: readonly [azimuth: number, elevation: number];
  /** Parts for keys 6 to 9. */
  heroes: readonly [string, string, string, string];
  /** Real size of one unit. Leave out for 100 mm; a large engine is modeled smaller to fit. */
  mmPerUnit?: number;
  /** Half the angle between two cylinder banks, in degrees. Leave out if there are none. */
  bankDeg?: number;
  catalog: readonly PartDefinition[];
  motion: Motion;
  /** Sensors, actuators and cables, if the engine has the part "harness" that shows them in 3D. */
  wiring?: WiringDefinition;
  createModel: () => EngineModel;
}
