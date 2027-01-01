import type { ElectricText } from '../catalog';
import { housing } from './housing/en';
import { stator } from './stator/en';
import { rotor } from './rotor/en';
import { gearbox } from './gearbox/en';
import { inverter } from './inverter/en';
import { electronics } from './electronics/en';
import { wiring } from './wiring/en';

const text: ElectricText = {
  name: 'Volkswagen APP 310',
  tagline: 'The rear drive of the ID.3 and ID.4: motor, inverter and one-speed gearbox in one unit of 90 kg.',
  specs: [
    ['Peak power', '150 kW'],
    ['Peak torque', '310 Nm'],
    ['Top speed', '16,000 rpm'],
    ['Gear ratio', '12.976 : 1'],
    ['Voltage', '150 to 475 V'],
    ['Weight', '90 kg with inverter'],
  ],
  subsystems: { all: 'All', rotating: 'Rotor & gears', topend: 'Stator & sensors', fuel: 'Inverter', block: 'Housing' },
  noteTitle: 'Compared with an engine',
  primer: {
    title: 'How an electric drive turns',
    steps: [
      ['Switching.', 'The inverter turns direct current from the battery into three alternating currents.'],
      ['Field.', 'The three currents peak one after another, so the magnetic field of the stator moves in a circle.'],
      ['Pull.', 'The magnets in the rotor are drawn after the field and turn in step with it.'],
      ['Gears.', 'Two pairs of gears slow the rotor down about 13 times and raise its torque by the same factor.'],
    ],
    noteTitle: 'Where the shapes come from',
    note: 'Training booklets of Volkswagen show most parts and give power, ratio, teeth and weight. A study by RWTH Aachen and a teardown by Munro add details of the motor. Poles, slots and all other sizes are estimates. Every part says how well it is known.',
    hint: 'Turn on X-ray and Run to see the field: red teeth are north poles, blue teeth are south poles.',
  },
  repairNote:
    'Danger to life: this drive carries up to 475 V, even for a while after it is switched off. Only qualified high-voltage technicians may switch it off and open it. Tightening torques and clearances are not shown, because no free official source gives them. The order is that of this model, not of Volkswagen. Work only with the repair manual from erWin.',
  parts: { ...housing, ...stator, ...rotor, ...gearbox, ...inverter, ...electronics },
  wiring,
};

export default text;
