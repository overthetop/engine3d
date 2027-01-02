import type { M264Text } from '../catalog';
import { bottomEnd } from './bottom-end/en';
import { oilTiming } from './oil-timing/en';
import { topEnd } from './top-end/en';
import { fuelAir } from './fuel-air/en';
import { exhaust } from './exhaust/en';
import { ancillaries } from './ancillaries/en';
import { wiring } from './wiring/en';

const text: M264Text = {
  name: 'Mercedes-Benz M264',
  tagline:
    'The turbocharged four-cylinder of the 2020 GLE 350, engine 264.920: 255 hp from two liters, with two heights of valve lift.',
  specs: [
    ['Engine code', 'M264 E20 (264.920)'],
    ['Displacement', '1,991 cc'],
    ['Bore × stroke', '83.0 × 92.0 mm'],
    ['Compression', '10.5 : 1'],
    ['Power', '255 hp at 5,800–6,100 rpm'],
    ['Torque', '370 Nm at 1,800–4,000 rpm'],
    ['Top speed of the engine', '6,500 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'What is special about the M264',
  primer: {
    title: 'How a turbocharged gasoline engine fires',
    steps: [
      ['Intake.', 'The turbo pushes air into the cylinder. At low load the intake valves open only a little.'],
      [
        'Compression.',
        'The piston squeezes the mixture 10.5:1. The injector sprays fuel straight down from the middle.',
      ],
      [
        'Power.',
        'A spark lights the mixture. The next cylinder follows every 180° of crank rotation, in the order 1-3-4-2.',
      ],
      ['Exhaust.', 'The hot gas turns the turbine. Two pairs of cylinders use separate ways to it.'],
    ],
    noteTitle: 'Why the camshaft has sliding lobes',
    note: 'At part load an engine wastes work by sucking air past a closed throttle. A low lobe opens the intake valves less, so the throttle can stay open further. For full power, a pin shifts two sleeves to the high lobes within one turn.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from Mercedes-Benz’s workshop magazine StarTuned, service bulletins and a recall filed with the US road safety agency NHTSA. Part numbers and many shapes come from the drawings of the Mercedes parts catalog and from photos of a real engine. Where the M274 is named, they come from the manual of this direct predecessor and must be checked for the M264. The removal order follows this model. Torques, oil quantity and clearances are left out unless an official source gives them. Work only with the repair instructions in XENTRY.',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
