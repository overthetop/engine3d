import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { baffle } from './parts/baffle';
import { bearings } from './parts/bearings';
import { busbars } from './parts/busbars';
import { capacitor } from './parts/capacitor';
import { connectors } from './parts/connectors';
import { controlboard } from './parts/controlboard';
import { coolant } from './parts/coolant';
import { countershaft } from './parts/countershaft';
import { differential } from './parts/differential';
import { endcover } from './parts/endcover';
import { gearcase } from './parts/gearcase';
import { gearcover } from './parts/gearcover';
import { heatexchanger } from './parts/heatexchanger';
import { invertercase } from './parts/invertercase';
import { invertercover } from './parts/invertercover';
import { magnets } from './parts/magnets';
import { motorcase } from './parts/motorcase';
import { oilpump } from './parts/oilpump';
import { oilrings } from './parts/oilrings';
import { outputs } from './parts/outputs';
import { phasebars } from './parts/phasebars';
import { resolver } from './parts/resolver';
import { rotor } from './parts/rotor';
import { shaft } from './parts/shaft';
import { sicmodules } from './parts/sicmodules';
import { stator } from './parts/stator';
import { windings } from './parts/windings';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'reardrive',
  accent: 0xff4d63,
  backdrop: { inner: '#33282d', mid: '#1e181c', outer: '#0d0a0c' },
  view: [-52, 18],
  heroes: ['stator', 'magnets', 'sicmodules', 'differential'],
  catalog,
  motion,
  parts: {
    gearcase,
    motorcase,
    endcover,
    stator,
    windings,
    oilrings,
    rotor,
    magnets,
    shaft,
    bearings,
    resolver,
    gearcover,
    countershaft,
    differential,
    baffle,
    outputs,
    oilpump,
    heatexchanger,
    phasebars,
    invertercase,
    sicmodules,
    busbars,
    capacitor,
    controlboard,
    invertercover,
    connectors,
    coolant,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
