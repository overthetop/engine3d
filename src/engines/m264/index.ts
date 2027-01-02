import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import {
  accessorybracket,
  alternator,
  compressor,
  crankbolt,
  damper,
  guidepulley,
  ribbedbelt,
  tensioner,
} from './parts/accessory';
import { balancercover, balancerhousing, balancers } from './parts/balancers';
import { block, jets, liners, rearcover } from './parts/block';
import { cambridges, camsleeves, exhaustcam, intakecam } from './parts/cams';
import { caps, mainbearings } from './parts/caps';
import {
  centralvalves,
  chaintensioner,
  crankwheel,
  exhaustadjuster,
  guiderail,
  intakeadjuster,
  pumpchain,
  pumpguide,
  tensionrail,
  timingchain,
  toprail,
} from './parts/chain';
import { chargecooler, coldpipe, hotpipe, intakepipe } from './parts/charge';
import { coolanthoses, coolantpipes, coolantpump, pumpbracket, thermostat } from './parts/cooling';
import { cableduct, cover, covergasket, fillerneck, liftactuator, oilcap, vacuumpump } from './parts/cover';
import { crank } from './parts/crank';
import { catalyst, exhaustmanifold, heatshield, manifoldgasket, turboshield } from './parts/exhaust';
import { driveplate } from './parts/flywheel';
import { fuelline, hpline, hppump, injectorclamps, injectors, pumpshield, rail } from './parts/fuel';
import { gasket, headbolts } from './parts/gasket';
import { head, liftingeyes } from './parts/head';
import { coils, plugs } from './parts/ignition';
import { airfilter, airfilterbox, enginecover, manifold, snorkel, throttle } from './parts/intake';
import { mounts, rubbermounts, sensorshield } from './parts/mounts';
import { filtercap, filterelement, oilcooler } from './parts/oilfilter';
import { oilpump, pickup, pressurevalve } from './parts/oilpump';
import { baffle, drainplug, lowerpan, oilpan } from './parts/pan';
import { pins, pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rodbearings, rods } from './parts/rods';
import { starter } from './parts/starter';
import { camsolenoids, frontcover, frontseal, timingcover } from './parts/timingcase';
import {
  bypassvalve,
  compressorhousing,
  oilfeed,
  oilreturn,
  rotor,
  turbobracket,
  turbocoolant,
  turbohousing,
  wastegate,
} from './parts/turbo';
import {
  exhaustfingers,
  exhaustvalves,
  intakefingers,
  intakevalves,
  lifters,
  springs,
  stemseals,
  valveseats,
} from './parts/valves';
import { breather, purgevalve, separator } from './parts/venting';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'm264',
  accent: 0xf29ad0,
  backdrop: { inner: '#3d2436', mid: '#20131d', outer: '#0e080d' },
  view: [44, 18],
  heroes: ['camsleeves', 'balancers', 'turbohousing', 'timingchain'],
  catalog,
  motion,
  parts: {
    block,
    liners,
    crank,
    mainbearings,
    caps,
    pistons,
    pins,
    rings,
    rods,
    rodbearings,
    balancers,
    balancerhousing,
    balancercover,
    damper,
    crankbolt,
    driveplate,
    rearcover,
    jets,
    oilpan,
    lowerpan,
    baffle,
    drainplug,
    mounts,
    rubbermounts,
    oilpump,
    pickup,
    pumpvalve: pressurevalve,
    filterelement,
    filtercap,
    oilcooler,
    timingchain,
    guiderail,
    toprail,
    tensionrail,
    chaintensioner,
    crankwheel,
    intakeadjuster,
    exhaustadjuster,
    centralvalves,
    pumpchain,
    pumpguide,
    timingcover,
    frontseal,
    frontcover,
    camsolenoids,
    fillerneck,
    oilcap,
    gasket,
    headbolts,
    head,
    liftingeyes,
    valveseats,
    intakevalves,
    exhaustvalves,
    stemseals,
    springs,
    lifters,
    intakefingers,
    exhaustfingers,
    intakecam,
    camsleeves,
    exhaustcam,
    cambridges,
    covergasket,
    cover,
    liftactuator,
    cableduct,
    enginecover,
    coils,
    plugs,
    injectors,
    injectorclamps,
    rail,
    hppump,
    hpline,
    fuelline,
    pumpshield,
    vacuumpump,
    manifold,
    throttle,
    airfilterbox,
    airfilter,
    snorkel,
    intakepipe,
    manifoldgasket,
    exhaustmanifold,
    turbohousing,
    compressorhousing,
    rotor,
    wastegate,
    bypassvalve,
    oilfeed,
    oilreturn,
    turbocoolant,
    turbobracket,
    hotpipe,
    chargecooler,
    coldpipe,
    catalyst,
    heatshield,
    turboshield,
    sensorshield,
    separator,
    breather,
    purgevalve,
    coolantpump,
    pumpbracket,
    thermostat,
    coolanthoses,
    coolantpipes,
    ribbedbelt,
    tensioner,
    guidepulley,
    accessorybracket,
    alternator,
    compressor,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
