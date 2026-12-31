import type { AudiText } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { timing } from './timing/en';
import { topEnd } from './top-end/en';
import { fuelAir } from './fuel-air/en';
import { ancillaries } from './ancillaries/en';
import { wiring } from './wiring/en';

const text: AudiText = {
  name: 'Audi 2.0 TFSI (EA888)',
  tagline: 'The turbocharged four-cylinder of the 2017 A4 for the USA, engine code CYMC: 252 hp from two liters.',
  specs: [
    ['Engine code', 'CYMC (EA888 Gen 3)'],
    ['Displacement', '1,984 cc'],
    ['Bore × stroke', '82.5 × 92.8 mm'],
    ['Compression', '9.6 : 1'],
    ['Power', '252 hp at 5,000–6,000 rpm'],
    ['Torque', '370 Nm at 1,600–4,500 rpm'],
    ['Oil with filter', '5.2 liters, VW 502 00 or 504 00'],
  ],
  subsystems: {
    all: 'All',
    rotating: 'Rotating',
    topend: 'Top end',
    fuel: 'Fuel & air',
    block: 'Block',
  },
  noteTitle: 'What is special about the EA888',
  primer: {
    title: 'How a turbocharged gasoline engine fires',
    steps: [
      ['Intake.', 'The turbo pushes air into the cylinder, and the injector sprays gasoline straight into it.'],
      ['Compression.', 'The piston squeezes the mixture 9.6:1. More would make it knock under boost.'],
      ['Power.', 'A spark lights it. The next cylinder follows every 180° of crank rotation, in the order 1-3-4-2.'],
      ['Exhaust.', 'The hot gas joins with that of the other cylinders inside the head and drives the turbo.'],
    ],
    noteTitle: 'Why it needs two balance shafts',
    note: 'In a four-cylinder engine all pistons stop at the same moment, and this shakes the engine twice per turn. Two shafts with off-center weights spin at double speed and push back against it.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from Audi’s training manuals 920163 and 920243, the 2017 fluid and maintenance tables, and service bulletins. The removal order follows this model and, for the cylinder head, Volkswagen’s instructions for the sister engine. Torques and clearances are left out, because no free official source gives them for engine code CYMC. Work only with Audi’s repair manual.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
