import type { TsiText } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { ancillaries } from './ancillaries/en';
import { topEnd } from './top-end/en';
import { wiring } from './wiring/en';

const text: TsiText = {
  name: 'Volkswagen 1.5 TSI evo2 Hybrid',
  tagline:
    'The gasoline engine of the Golf and T-Roc full hybrid: 1.5 liters, turbo, 170 hp together with the electric drive.',
  specs: [
    ['Displacement', '1,498 cc'],
    ['Bore × stroke', '74.5 × 85.9 mm'],
    ['Compression', '12.5 : 1'],
    ['Engine', '110 kW (150 hp) at 4,300 rpm'],
    ['Torque', '250 Nm from 1,750 rpm'],
    ['Whole drive', '125 kW (170 hp), 310 Nm'],
  ],
  subsystems: {
    all: 'All',
    rotating: 'Rotating',
    topend: 'Head & timing',
    fuel: 'Fuel & air',
    block: 'Block & cooling',
  },
  noteTitle: 'What is special about the evo2',
  repairNote:
    'Tightening torques, clearances and fluid quantities are not shown, because no free official source gives them for this engine. The order is that of this model, not of Volkswagen. Work only with the repair manual from erWin.',
  primer: {
    title: 'How the Miller cycle saves fuel',
    steps: [
      [
        'Intake.',
        'The intake valves close early, up to 70° before the piston reaches the bottom. The air then expands and cools.',
      ],
      ['Compression.', 'The cool mixture is squeezed 12.5:1 without knocking. That is a lot for a turbo engine.'],
      [
        'Power.',
        'The gas can expand further than it was compressed, so more of its heat turns into work. The order is 1-3-4-2.',
      ],
      ['Exhaust.', 'The gas leaves through a manifold inside the head and drives a turbo with movable vanes.'],
    ],
    noteTitle: 'Where the shapes come from',
    note: 'Volkswagen’s press documents and a training manual for the US version of this engine show most parts. Bore, stroke and valve angles are exact. Other sizes are estimates. Every part says how well it is known.',
    hint: 'Select a part to see what it does, and what has to come off before you can reach it.',
  },
  parts: { ...bottomEnd, ...topEnd, ...ancillaries },
  wiring,
};

export default text;
