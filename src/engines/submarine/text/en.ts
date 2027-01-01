import type { SubmarineText } from '../catalog';
import { frame } from './frame/en';
import { cranks } from './cranks/en';
import { cylinders } from './cylinders/en';
import { injection } from './injection/en';
import { air } from './air/en';
import { control } from './control/en';
import { fluids } from './fluids/en';
import { generator } from './generator/en';
import { wiring } from './wiring/en';

const text: SubmarineText = {
  name: 'Fairbanks-Morse 38D8⅛',
  tagline: 'A submarine’s two-stroke diesel with two pistons in every cylinder, two crankshafts and no cylinder heads.',
  specs: [
    ['Displacement', '170 L'],
    ['Bore × stroke', '206 × 2 × 254 mm'],
    ['Cylinders / pistons', '10 / 20'],
    ['Power', '1,600 hp at 720 rpm'],
    ['Upper crankshaft', '12° behind'],
    ['Firing order', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: {
    all: 'All',
    rotating: 'Crank drive',
    topend: 'Cylinders',
    fuel: 'Air & fuel',
    block: 'Frame & systems',
  },
  noteTitle: 'In a submarine',
  primer: {
    title: 'How two pistons share a cylinder',
    steps: [
      ['Compression.', 'Both pistons move toward each other and squeeze the air between their crowns.'],
      ['Power.', 'Fuel sprays in from both sides, burns, and drives the pistons apart.'],
      ['Exhaust.', 'The lower piston uncovers its ports first, and the burnt gas rushes out.'],
      [
        'Scavenging.',
        'The upper piston uncovers the air ports, and the blower sweeps the cylinder clean from top to bottom.',
      ],
    ],
    noteTitle: 'Why one crankshaft leads',
    note: 'The lower crankshaft runs 12° ahead of the upper one. The exhaust ports therefore open first, and also close first, so the last of the fresh air is trapped in the cylinder.',
    hint: 'Turn on X-ray and Run to watch the pistons meet, then select any part to see what it does and how it wears.',
  },
  repairNote:
    'Facts under “Repair” come from public documents of the US government: the Navy training manuals Engineman 3 and Engineman 2 (1957) and Engineman 3 & 2, a Navy information sheet, a report of the nuclear regulator (NUREG/CR-4590), and Coast Guard report CG-D-11-78 by the maker. That report is about the turbocharged 12-cylinder version and names 9,000 to 10,000 hours between overhauls for both. Torques, clearances and pressures are missing, because no open source gives them for this engine. Take them from the maker’s manual. Generator, controls, pipes and many outer shapes are estimates. The removal order is shortened. Wire colors, pins and fuses are typical examples.',
  parts: { ...frame, ...cranks, ...cylinders, ...injection, ...air, ...control, ...fluids, ...generator },
  wiring,
};

export default text;
