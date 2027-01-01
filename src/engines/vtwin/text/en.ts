import type { VTwinText } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { topEnd } from './top-end/en';
import { valveDrive } from './valve-drive/en';
import { oil } from './oil/en';
import { fuelFire } from './fuel-fire/en';
import { drive } from './drive/en';
import { wiring } from './wiring/en';

const text: VTwinText = {
  name: 'S&S V124 V-Twin',
  tagline: 'An air-cooled motorcycle engine of 124 cubic inches, with pushrods, one camshaft and fuel injection.',
  specs: [
    ['Model', 'S&S V-Series, 1984–1999 chassis'],
    ['Displacement', '124 cu in (2,026 cc)'],
    ['Bore × stroke', '104.8 × 117.5 mm'],
    ['Compression', '10.8 : 1'],
    ['Valves', '4, pushrods, hydraulic tappets'],
    ['Firing gaps', '315° / 405°'],
    ['Highest speed', '6,200 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & spark', block: 'Cases & oil' },
  noteTitle: 'What is special about this V-twin',
  cylinderNames: ['Front', 'Rear'],
  primer: {
    title: 'How this V-twin fires',
    steps: [
      ['Intake.', 'The piston draws in air, and an injector adds the fuel in front of the valve.'],
      ['Compression.', 'The mixture is squeezed 10.8:1. Good fuel keeps it from lighting too early.'],
      ['Power.', 'A spark lights the mixture just before the piston reaches the top.'],
      ['Exhaust.', 'The piston pushes the burned gas into the pipes.'],
    ],
    noteTitle: 'Why it sounds uneven',
    note: 'Both rods share one crankpin, and the cylinders stand 45° apart. So one power stroke follows after 315° of crank rotation, and the next after 405°. That gives the loping beat.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from S&S Cycle: the V-Series owner’s manual 510-0365, and the instruction sheets for flywheels, crankcases, oil pump, cylinders, pushrods, rocker covers and fuel injection. They apply to this engine with a 4 1/8 inch bore and S&S parts only. Gearbox, clutch, primary drive, starter and exhaust belong to the motorcycle. They are examples, without repair values. The removal order is simplified. Always work with the current S&S documents.',
  parts: { ...bottomEnd, ...topEnd, ...valveDrive, ...oil, ...fuelFire, ...drive },
  wiring,
};

export default text;
