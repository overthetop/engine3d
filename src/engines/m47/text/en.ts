import type { M47Text } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { timing } from './timing/en';
import { topEnd } from './top-end/en';
import { fuelAir } from './fuel-air/en';
import { ancillaries } from './ancillaries/en';
import { wiring } from './wiring/en';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'The M47TU2D20, the two-liter diesel of the X3 2.0d and the 320d: 150 hp from a turbo and common rail.',
  specs: [
    ['Engine code', '204D4 (M47TU2D20)'],
    ['Displacement', '1,995 cc'],
    ['Bore × stroke', '84 × 90 mm'],
    ['Compression', '17 : 1'],
    ['Power', '150 hp at 4,000 rpm'],
    ['Torque', '330 Nm at 2,000 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'What is special about the M47',
  primer: {
    title: 'How this diesel fires',
    steps: [
      ['Intake.', 'The turbo pushes plain air into the cylinder. Two separate ports make it swirl.'],
      ['Compression.', 'The piston squeezes the air 17:1. It gets far hotter than 500 °C.'],
      ['Power.', 'Fuel sprays in and lights itself. The next cylinder follows every 180°, in the order 1-3-4-2.'],
      ['Exhaust.', 'The gas drives the turbo. Part of it goes through a cooler and back into the intake.'],
    ],
    noteTitle: 'What common rail means',
    note: 'One pump keeps a shared pipe full of fuel at up to 1,600 bar. The injectors only have to open, at any moment and several times per stroke. A small spray before the main one makes the engine quieter.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from BMW’s press documents on this engine of 2001 and 2004, BMW service bulletins on crankcase ventilation, and BMW’s parts catalog for the X3 2.0d. The removal order follows this model. Torques, clearances and fluid quantities of the X3 are left out, because no free official source gives them. Work only with BMW’s repair instructions.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
