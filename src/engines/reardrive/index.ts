import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { baffle } from './parts/baffle';
import { groundring, innerbearing, pinionbearing, rearbearing } from './parts/bearings';
import { busbars, phaselugs } from './parts/busbars';
import { capacitor } from './parts/capacitor';
import { dcheader, hvcable, signalplug } from './parts/connectors';
import { bleeder, controlboard, gappad, pyrofuse } from './parts/controlboard';
import { couplings, inlethose, linkhose, outlethose } from './parts/coolant';
import { bigwheel, counterbearings, countershaft } from './parts/countershaft';
import { diffbearings, differential, finalwheel, pinions, sidegears, wheelbolts } from './parts/differential';
import { endbolts, endcover, endseal, rightbushing, sensorlid } from './parts/endcover';
import { axleseals, casesealant, gearcase, rearbushing } from './parts/gearcase';
import { casebolts, gearcover } from './parts/gearcover';
import { coolerseals, heatexchanger } from './parts/heatexchanger';
import { coolantplate, inverterbolts, invertercase, inverterseal } from './parts/inverter';
import { leftmount, mountbolts } from './parts/leftmount';
import { magnets } from './parts/magnets';
import { motorbolts, motorcase } from './parts/motorcase';
import { breather, fillplug, groundstrap, oilfilter, oilpump, pumpseals } from './parts/oil';
import { oilrings } from './parts/oilrings';
import { circlips, leftshaft, rightshaft } from './parts/outputs';
import { currentsensors, phasebars } from './parts/phasebars';
import { phasebolts, phasecover, phaseseals } from './parts/phasecover';
import { resolver, resolverplug, senderwheel } from './parts/resolver';
import { rotor } from './parts/rotor';
import { endplates, shaft } from './parts/shaft';
import { sicmodules } from './parts/sicmodules';
import { stator } from './parts/stator';
import { leads, liners, windings, windingsensor } from './parts/windings';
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
    casesealant,
    gearcover,
    casebolts,
    axleseals,
    baffle,
    breather,
    fillplug,
    oilfilter,
    oilpump,
    pumpseals,
    heatexchanger,
    coolerseals,
    motorcase,
    motorbolts,
    endcover,
    endseal,
    endbolts,
    leftmount,
    mountbolts,
    rearbushing,
    rightbushing,
    groundstrap,
    couplings,
    inlethose,
    linkhose,
    outlethose,
    stator,
    liners,
    windings,
    leads,
    windingsensor,
    oilrings,
    rotor,
    magnets,
    endplates,
    shaft,
    innerbearing,
    rearbearing,
    pinionbearing,
    groundring,
    senderwheel,
    bigwheel,
    countershaft,
    counterbearings,
    finalwheel,
    wheelbolts,
    differential,
    sidegears,
    pinions,
    diffbearings,
    leftshaft,
    rightshaft,
    circlips,
    sensorlid,
    resolver,
    resolverplug,
    phasecover,
    phaseseals,
    phasebolts,
    phasebars,
    invertercase,
    inverterbolts,
    inverterseal,
    coolantplate,
    sicmodules,
    busbars,
    phaselugs,
    currentsensors,
    capacitor,
    controlboard,
    bleeder,
    gappad,
    pyrofuse,
    dcheader,
    hvcable,
    signalplug,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
