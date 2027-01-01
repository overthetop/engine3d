import type { RearDriveText } from '../catalog';
import { gearhousing } from './gearhousing/en';
import { motorhousing } from './motorhousing/en';
import { motor } from './motor/en';
import { gears } from './gears/en';
import { inverter } from './inverter/en';
import { electronics } from './electronics/en';
import { wiring } from './wiring/en';

const text: RearDriveText = {
  name: 'Tesla Rear Drive Unit',
  tagline: 'The 3DU drive of the Model 3 and Model Y: an oil-cooled motor, gears and inverter in one row.',
  specs: [
    ['Rated power', '195 kW'],
    ['Peak torque', '400 Nm'],
    ['Top speed', '18,000 rpm'],
    ['Poles / slots', '6 / 54'],
    ['Gear ratio', '9.04 : 1'],
    ['Voltage', 'about 350 V'],
  ],
  subsystems: { all: 'All', rotating: 'Rotor & gears', topend: 'Stator', fuel: 'Electronics', block: 'Housing & oil' },
  noteTitle: 'In this drive unit',
  primer: {
    title: 'From battery to wheels',
    steps: [
      [
        'Switching.',
        '24 silicon carbide modules turn the direct current of the battery into three alternating currents.',
      ],
      ['Field.', 'The currents flow through 54 slots of the stator and make a magnetic field that turns.'],
      ['Pull.', 'The field pulls the magnets of the rotor along, and the iron between them as well.'],
      ['Gears.', 'Two pairs of gears slow the rotor down nine times and raise its torque by the same factor.'],
    ],
    noteTitle: 'Where the shapes come from',
    note: "Tesla's free service manual shows the outer parts, their seals and bolts. Papers for the US authority EPA give power, 6 poles and the ratio of 9.04. Published teardowns give slots, teeth and modules. Torque, top speed and all other sizes are estimates. Every part says how well it is known.",
    hint: 'Turn on X-ray and Run to see the field in red and blue, the oil in gold, and the currents in the three bars.',
  },
  repairNote:
    "Danger to life: this drive carries about 350 V, and the capacitor stays charged after it is switched off. Only qualified high-voltage technicians may switch it off and open it. Tightening torques and oil amounts are not shown here. Look them up in Tesla's service manual, free at service.tesla.com, under the page titles given with each part. The order is that of this model. We found no instructions by Tesla for opening the motor or the gears: it replaces the whole unit.",
  parts: { ...gearhousing, ...motorhousing, ...motor, ...gears, ...inverter, ...electronics },
  wiring,
};

export default text;
