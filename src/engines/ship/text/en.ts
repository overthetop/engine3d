import type { ShipText } from '../catalog';
import { structure } from './structure/en';
import { crankline } from './crankline/en';
import { running } from './running/en';
import { cylinder } from './cylinder/en';
import { valveGear } from './valve-gear/en';
import { injection } from './injection/en';
import { starting } from './starting/en';
import { air } from './air/en';
import { wiring } from './wiring/en';

const text: ShipText = {
  name: 'MAN B&W 6S50MC-C8',
  tagline:
    'A ship’s main engine, over 9 meters tall. It turns the propeller directly, without a gearbox, and at most 127 times a minute.',
  specs: [
    ['Displacement', '2,356 L'],
    ['Bore × stroke', '500 × 2,000 mm'],
    ['Power', '9,960 kW at 127 rpm'],
    ['Fuel use', '175 g/kWh'],
    ['Weight', 'about 211 t'],
    ['Firing order', '1-5-3-4-2-6'],
  ],
  subsystems: { all: 'All', rotating: 'Running gear', topend: 'Cylinders', fuel: 'Fuel & air', block: 'Structure' },
  noteTitle: 'Special in a ship engine',
  primer: {
    title: 'How two strokes do the work of four',
    steps: [
      [
        'Compression.',
        'The rising piston closes the air ports, then the exhaust valve shuts. The trapped air gets hot.',
      ],
      ['Power.', 'Fuel sprays in near the top, lights itself and drives the piston down for 2 m.'],
      ['Exhaust.', 'The valve in the cover opens first, and the gas rushes out to the turbocharger.'],
      ['Scavenging.', 'The piston uncovers the ports. Fresh air pushes the last burnt gas out through the top.'],
    ],
    noteTitle: 'Every turn is a power stroke',
    note: 'The four-stroke diesel on this page fires each cylinder once in two turns. This engine fires once in every turn, but it needs a blower to exchange the gas, because no stroke is left for breathing.',
    hint: 'Turn on X-ray and Run to watch the air rise from the ports, then select any part to see what it does.',
  },
  repairNote:
    'Facts under “Repair” come from public documents of the maker, today Everllence: the project guide S50MC-C8 of 2010, the description of the MC-C engines, and service letters (SL). Torques, hydraulic pressures and clearances are missing, because no free official source gives them for this engine. Take them from the instruction book with the number of your engine, and look for newer service letters first. Outer shapes follow the maker’s outline and section drawings. Chain tightener, telescopic pipes, pump station, console and turning gear are partly estimates. The removal order is shortened. Wire colors, pins and fuses are typical examples, not the maker’s.',
  parts: { ...structure, ...crankline, ...running, ...cylinder, ...valveGear, ...injection, ...starting, ...air },
  wiring,
};

export default text;
