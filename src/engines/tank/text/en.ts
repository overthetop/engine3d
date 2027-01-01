import type { TankText } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { topEnd } from './top-end/en';
import { camDrive } from './cam-drive/en';
import { cooling } from './cooling/en';
import { oil } from './oil/en';
import { fuel } from './fuel/en';
import { airElectric } from './air-electric/en';
import { wiring } from './wiring/en';

const text: TankText = {
  name: 'AVDS-1790 Tank V12',
  tagline:
    'An air-cooled diesel of 29 liters with twelve separate cylinders and two turbochargers, built for the M60 tank.',
  specs: [
    ['Model', 'AVDS-1790-2CA, 750 hp'],
    ['Displacement', '1,790 cu in (29.3 L)'],
    ['Bore × stroke', '146.05 × 146.05 mm'],
    ['Compression', '16 : 1'],
    ['Power', '750 hp (560 kW) at 2,400 rpm'],
    ['Torque', 'about 1,800 lb-ft (2,440 Nm)'],
    ['Firing gaps', '30° / 90°'],
    ['Dry weight', '4,998 lb (2,267 kg)'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Case & oil' },
  noteTitle: 'What is special about this tank engine',
  cylinderNames: ['1R', '2R', '3R', '4R', '5R', '6R', '1L', '2L', '3L', '4L', '5L', '6L'],
  primer: {
    title: 'How twelve separate cylinders share the work',
    steps: [
      ['Intake.', 'The turbochargers press air into the cylinder, without any cooler on the way.'],
      ['Compression.', 'The piston squeezes the air to a sixteenth. It gets hot enough to light the fuel.'],
      ['Power.', 'Fuel sprays in and burns. On average, three of the twelve cylinders are on this stroke.'],
      ['Exhaust.', 'The burned gas leaves into the V and drives the turbine of its bank.'],
    ],
    noteTitle: 'Cooled by air and oil alone',
    note: 'There is no water in this engine. Two fans move the air past the fins, and oil takes the heat from pistons and bearings to the coolers on both sides. The banks stand 90° apart, so the firing gaps change between 30° and 90°.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from the US Army manual TM 9-2815-220-24 of December 2005 for the AVDS-1790-2CA, and its parts manual TM 9-2815-220-24P. Both are released to the public. “WP” is the work package where the value stands. Torques apply to lubricated threads, as described there. Shapes are simplified, and where the manual gives no size, they are estimates. The smoke device is left out, and the removal order is shortened. Always work with the current manual.',
  parts: { ...bottomEnd, ...topEnd, ...camDrive, ...cooling, ...oil, ...fuel, ...airElectric },
  wiring,
};

export default text;
