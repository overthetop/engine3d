import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { alternator, compressor, damper, guidepulley, ribbedbelt, tensioner } from './parts/accessory';
import { balancerhousing, balancers } from './parts/balancers';
import { block, jets, liners, rearcover } from './parts/block';
import { cambridges, camsleeves, exhaustcam, intakecam } from './parts/cams';
import { caps, mainbearings } from './parts/caps';
import {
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
import { coolantpipes, coolantpump, pumpwheel, thermostat } from './parts/cooling';
import { cover, covergasket, liftactuator, oilcap, vacuumpump } from './parts/cover';
import { crank } from './parts/crank';
import { catalyst, exhaustmanifold, heatshield, manifoldgasket } from './parts/exhaust';
import { driveplate } from './parts/flywheel';
import { hpline, hppump, injectorclamps, injectors, rail } from './parts/fuel';
import { gasket, headbolts } from './parts/gasket';
import { head } from './parts/head';
import { coils, plugs } from './parts/ignition';
import { airfilter, airfilterbox, enginecover, manifold, snorkel, throttle } from './parts/intake';
import { mounts } from './parts/mounts';
import { filtercap, filterelement, oilcooler } from './parts/oilfilter';
import { oilpump, pickup, pressurevalve } from './parts/oilpump';
import { baffle, drainplug, oilpan } from './parts/pan';
import { pins, pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rodbearings, rods } from './parts/rods';
import { starter } from './parts/starter';
import { camsolenoids, frontcover, timingcover } from './parts/timingcase';
import {
  bypassvalve,
  compressorhousing,
  oilfeed,
  oilreturn,
  rotor,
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
    damper,
    driveplate,
    rearcover,
    jets,
    oilpan,
    baffle,
    drainplug,
    mounts,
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
    pumpchain,
    pumpguide,
    timingcover,
    frontcover,
    camsolenoids,
    oilcap,
    gasket,
    headbolts,
    head,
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
    enginecover,
    coils,
    plugs,
    injectors,
    injectorclamps,
    rail,
    hppump,
    hpline,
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
    hotpipe,
    chargecooler,
    coldpipe,
    catalyst,
    heatshield,
    separator,
    breather,
    purgevalve,
    coolantpump,
    pumpwheel,
    thermostat,
    coolantpipes,
    ribbedbelt,
    tensioner,
    guidepulley,
    alternator,
    compressor,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
