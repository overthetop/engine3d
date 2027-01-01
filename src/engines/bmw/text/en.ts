import type { BmwText } from '../catalog';
import { ancillaries } from './ancillaries/en';
import { bottomEnd } from './bottom-end/en';
import { fuelAir } from './fuel-air/en';
import { timing } from './timing/en';
import { topEnd } from './top-end/en';
import { wiring } from './wiring/en';

const text: BmwText = {
  name: 'BMW S54 Straight Six',
  tagline: 'The gasoline engine of the E46 M3: six throttles, 8,000 rpm and no turbocharger.',
  specs: [
    ['Engine code', 'S54B32'],
    ['Displacement', '3,246 cc'],
    ['Bore × stroke', '87 × 91 mm'],
    ['Compression', '11.5 : 1'],
    ['Power', '343 hp at 7,900 rpm'],
    ['Highest speed', '8,000 rpm'],
    ['Firing order', '1-5-3-6-2-4'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'Special in the S54',
  primer: {
    title: 'How a high-revving six fires',
    steps: [
      ['Intake.', 'The piston draws air through its own throttle, and an injector adds fuel.'],
      ['Compression.', 'The mixture is squeezed 11.5:1, close to the limit for gasoline.'],
      ['Power.', 'A spark lights it. Every 120° of crank rotation, another cylinder fires.'],
      ['Exhaust.', 'The gas leaves through a pipe of its own, in step with its neighbors.'],
    ],
    noteTitle: 'Why it runs so smoothly',
    note: 'Pistons 1 and 6, 2 and 5, 3 and 4 move in pairs. Their forces cancel out completely, so a straight six needs no balance shafts, even at 8,000 rpm.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from BMW of North America’s training manual on the S54B32, the BMW service bulletins SI B11 02 03 and SI B11 04 04, and BMW’s parts catalog for the E46 M3. The removal order follows this model. Values without such a source are left out. Work only with BMW’s repair instructions for your car.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
