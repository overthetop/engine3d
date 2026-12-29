/* An engine without cylinders, crankshaft or strokes. It proves that the shared code needs none of them. */
import { Group } from 'three';
import { defineEngine } from '../../../src/engines/define';
import type { EngineText, PartDefinition } from '../../../src/engines/types';
import * as Kit from '../../../src/modeling/kit';
import type { Motion } from '../../../src/motion/types';

const catalog = [
  {
    id: 'stator',
    subsystem: 'block',
    shell: true,
    explode: { direction: [0, 1, 0], distance: 0, stage: 0 },
    pivot: [0, 0, 0],
    view: [40, 15],
    hiddenBy: [],
  },
  {
    id: 'rotor',
    subsystem: 'rotating',
    internal: true,
    explode: { direction: [0, 0, 1], distance: 4, stage: 0.2 },
    pivot: [0, 0, 0],
    view: [40, 15],
    hiddenBy: ['stator', 'cap', 'plug'],
  },
  {
    id: 'cap',
    subsystem: 'topend',
    shell: true,
    explode: { direction: [0, 0, 1], distance: 6, stage: 0 },
    pivot: [0, 0, 1.3],
    view: [30, 10],
    hiddenBy: [],
  },
  {
    id: 'plug',
    subsystem: 'fuel',
    shell: true,
    explode: { direction: [0, 1, 0], distance: 2, stage: 0 },
    pivot: [0, 1.2, 0],
    view: [30, 30],
    hiddenBy: [],
  },
] as const satisfies readonly PartDefinition[];

type MotorText = EngineText<(typeof catalog)[number]['id']>;

interface MotorMoving {
  rotor: Group;
}

/** A field that turns three times as fast as the rotor would in a piston engine, and never changes stroke. */
const motion: Motion = {
  degreesPerSecond: 120,
  period: 360,
  stepsTitle: 'lookAround',
  channels: (t) => [t('direction'), 'North pole'],
  read: (phase, channel) =>
    channel === 0 ? { text: `${Math.floor(phase)}°` } : { text: phase < 180 ? 'Up' : 'Down', tone: 'intake' },
};

export default defineEngine({
  id: 'motor',
  accent: 0x6fd0c0,
  backdrop: { inner: '#1c2a2a', mid: '#121c1c', outer: '#0a1010' },
  view: [40, 15],
  heroes: ['stator', 'rotor', 'cap', 'plug'],
  catalog,
  motion,
  parts: {
    stator: (p) => {
      p.add('alu', Kit.ring(1, 1.2, 2.4, 'z', 48));
      p.anchors.push([1.2, 0, 0]);
    },
    rotor: (p, moving: MotorMoving) => {
      moving.rotor = new Group();
      p.content.add(moving.rotor);
      p.mesh('steel', [Kit.cyl(0.8, 2.2, 'z', 32), Kit.at(Kit.box(0.2, 0.3, 2), 0, 0.85, 0)], moving.rotor);
      p.anchors.push([0, 0, 1]);
    },
    cap: (p) => {
      p.add('case', Kit.at(Kit.cyl(1.2, 0.2, 'z', 48), 0, 0, 1.31));
      p.anchors.push([0, 0, 1.4]);
    },
    plug: (p) => {
      p.add('plastic', Kit.at(Kit.box(0.5, 0.4, 0.5), 0, 1.4, 0));
      p.anchors.push([0, 1.6, 0]);
    },
  },
  createPose: (moving) => (phase) => {
    moving.rotor.rotation.z = (phase * Math.PI) / 180;
  },
});

const part = (name: string) => ({
  name,
  material: 'Test metal',
  what: 'A part of the test motor.',
  purpose: 'It tests the page.',
  note: 'It has no cylinders.',
  wear: [['Noise', 'worn bearing']] as const,
});

export const text: MotorText = {
  name: 'Test Motor',
  tagline: 'No cylinders at all',
  specs: [['Poles', '2']],
  subsystems: { all: 'All', rotating: 'Rotor', topend: 'Ends', fuel: 'Supply', block: 'Housing' },
  noteTitle: 'In a motor',
  primer: {
    title: 'How it turns',
    steps: [['Field', 'It pulls the rotor round.']],
    noteTitle: 'Why',
    note: 'Opposite poles attract.',
    hint: 'Click a part.',
  },
  parts: { stator: part('Stator'), rotor: part('Rotor'), cap: part('End Cap'), plug: part('Plug') },
};
