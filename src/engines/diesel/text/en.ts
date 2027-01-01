import type { DieselText } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { oilTiming } from './oil-timing/en';
import { topEnd } from './top-end/en';
import { fuelAir } from './fuel-air/en';
import { exhaust } from './exhaust/en';
import { ancillaries } from './ancillaries/en';
import { wiring } from './wiring/en';

const text: DieselText = {
  name: 'Volkswagen 2.0\u00a0TDI (EA288)',
  tagline:
    'The two-liter diesel of the Golf, Jetta, Passat and Audi A3 of 2015 in the US: 150 hp, with clean exhaust built in.',
  specs: [
    ['Engine code', 'CRUA, CVCA (EA288)'],
    ['Displacement', '1,968 cc'],
    ['Bore × stroke', '81 × 95.5 mm'],
    ['Compression', '16.2 : 1'],
    ['Power', '150 hp at 3,500–4,000 rpm'],
    ['Torque', '320 Nm at 1,750–3,000 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'What is special about the EA288',
  primer: {
    title: 'How this diesel fires',
    steps: [
      ['Intake.', 'The turbo pushes cooled air into the cylinder. There is no fuel in it yet.'],
      ['Compression.', 'The piston squeezes the air 16:1. It gets far hotter than 500 °C.'],
      ['Power.', 'Fuel sprays in and lights itself. The next cylinder follows every 180°, in the order 1-3-4-2.'],
      [
        'Exhaust.',
        'The gas drives the turbo and is cleaned right behind it, first in the upper can, then in the lower one.',
      ],
    ],
    noteTitle: 'What common rail means',
    note: 'One pump keeps a shared pipe full of fuel at up to 2,000 bar. The injectors only have to open, at any moment and several times per stroke. A small spray before the main one makes the engine quieter.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from documents that Volkswagen and Audi filed with the US road safety agency NHTSA: Audi training program 920143, repair procedure 23Y9 for the 2015 Audi A3, service bulletins and maintenance plans for 2015 cars. Torques apply to those cars only. The removal order of the model is simplified. All other torques and clearances are left out, because no free official source gives them. Sizes not stated there are estimated. Work with Volkswagen’s repair manual.',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
