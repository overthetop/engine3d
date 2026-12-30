import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { bearings } from './parts/bearings';
import { busbars } from './parts/busbars';
import { capacitor } from './parts/capacitor';
import { connectors } from './parts/connectors';
import { controlboard } from './parts/controlboard';
import { coolant } from './parts/coolant';
import { differential } from './parts/differential';
import { endcover } from './parts/endcover';
import { gearcase } from './parts/gearcase';
import { housing } from './parts/housing';
import { invertercase } from './parts/invertercase';
import { invertercover } from './parts/invertercover';
import { jacket } from './parts/jacket';
import { magnets } from './parts/magnets';
import { oilpump } from './parts/oilpump';
import { outputs } from './parts/outputs';
import { parklock } from './parts/parklock';
import { powermodules } from './parts/powermodules';
import { reduction } from './parts/reduction';
import { resolver } from './parts/resolver';
import { rotor } from './parts/rotor';
import { shaft } from './parts/shaft';
import { stator } from './parts/stator';
import { windings } from './parts/windings';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'electric',
  accent: 0x35e0be,
  backdrop: { inner: '#1d2c2d', mid: '#111c1d', outer: '#080d0e' },
  view: [48, 16],
  heroes: ['windings', 'magnets', 'powermodules', 'differential'],
  catalog,
  motion,
  parts: {
    housing,
    jacket,
    stator,
    windings,
    rotor,
    magnets,
    shaft,
    bearings,
    resolver,
    endcover,
    gearcase,
    reduction,
    differential,
    parklock,
    outputs,
    oilpump,
    busbars,
    invertercase,
    powermodules,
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
