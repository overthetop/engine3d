import type { JetText } from '../catalog';
import { fan } from './fan/en';
import { gearing } from './gearing/en';
import { fuelPower } from './fuel-power/en';
import { compressor } from './compressor/en';
import { hotSection } from './hot-section/en';
import { turbine } from './turbine/en';
import { wiring } from './wiring/en';

const text: JetText = {
  name: 'CFM56-7B Turbofan',
  tagline:
    'The engine of the Boeing 737 Next Generation: two shafts, one inside the other, and a fan 1.55 meters wide.',
  specs: [
    ['Model', 'CFM56-7B20 to -7B27'],
    ['Take-off thrust', '91.6–121.4 kN'],
    ['Fan diameter', '1,550 mm'],
    ['Top speeds, fan / core', '5,382 / 15,183 rpm'],
    ['Exhaust gas limit, take-off', '950 °C'],
    ['Length × width × height', '2,508 × 2,118 × 1,829 mm'],
    ['Dry weight', '2,386 kg'],
  ],
  subsystems: { all: 'All', rotating: 'Rotors', topend: 'Air path', fuel: 'Hot section', block: 'Cases & systems' },
  noteTitle: 'Special about a turbofan',
  primer: {
    title: 'How a turbofan makes thrust',
    steps: [
      ['Fan.', 'It throws a large mass of air backward. About five sixths of it goes around the core.'],
      ['Compressor.', 'Booster and compressor squeeze the rest to about 30 times its pressure and heat it strongly.'],
      ['Combustor.', 'Fuel burns in it without a pause, hotter than the melting point of the metal around it.'],
      [
        'Turbines.',
        'The gas turns five wheels, which drive the compressor and the fan, and leaves through the nozzle.',
      ],
    ],
    noteTitle: 'Everything at once',
    note: 'A piston engine does its four steps one after another in the same cylinder. Here each step has its own place and never stops, so a small engine can burn a lot of fuel smoothly. The temperatures shown are typical for take-off.',
    hint: 'Turn on X-ray and Run to follow the air: blue is cold, yellow compressed, orange hot.',
  },
  repairNote:
    'By law, an aircraft engine may be repaired only by approved people, with the current manual of the maker: for this engine CFM TP.SM.10 in the shop, and Boeing D633A101-CFM on the wing. It is not public, so the page names no value from it. The facts under “Repair” come from the EASA type certificate E.004, FAA airworthiness directives (AD) and the NTSB report AAR-19/03, as of the end of 2026. Newer rules may replace them. Main dimensions, stages and gear ratios are published. Shapes inside, the numbers of vanes and blades apart from the 24 fan blades, and the place of many units are estimates. The removal order is shortened.',
  parts: { ...fan, ...gearing, ...fuelPower, ...compressor, ...hotSection, ...turbine },
  wiring,
};

export default text;
