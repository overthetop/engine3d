import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { alternator, compressor, damper, ribbedbelt, tensioner } from './parts/accessory';
import { balancebearings, balancers } from './parts/balancers';
import { block, jets, rearflange } from './parts/block';
import { exhaustcam, intakecam } from './parts/cams';
import { caps, mainbearings } from './parts/caps';
import {
  balancechain,
  balanceguides,
  bearingbridge,
  chainguides,
  chaintensioner,
  crankwheel,
  exhaustadjuster,
  intakeadjuster,
  pumpchain,
  timingchain,
} from './parts/chain';
import { beltcover, coolantmodule, pumpbelt, pumpwheel, rotaryvalves, valveactuator } from './parts/cooling';
import { cover, liftactuators, vacuumpump } from './parts/cover';
import { crank } from './parts/crank';
import { catalyst } from './parts/exhaust';
import { flywheel } from './parts/flywheel';
import { hpline, hppump, injectors, rail } from './parts/fuel';
import { gasket, headbolts } from './parts/gasket';
import { head } from './parts/head';
import { coils, plugs } from './parts/ignition';
import { flaps, manifold, throttle } from './parts/intake';
import { bracket, oilcooler, oilfilter } from './parts/oilfilter';
import { oilpump, pickup, pressurevalve } from './parts/oilpump';
import { baffle, lowerpan, upperpan } from './parts/pan';
import { pins, pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rodbearings, rods } from './parts/rods';
import { breather, separator } from './parts/separator';
import { starter } from './parts/starter';
import { camsolenoids, lowercover, oilcap, uppercover } from './parts/timingcase';
import {
  compressorhousing,
  intakepipe,
  pressurepipe,
  recirculation,
  rotor,
  turbohousing,
  turbolines,
  wastegate,
} from './parts/turbo';
import { exhaustvalves, fingers, intakevalves, springs } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'audi',
  accent: 0xb9a2ff,
  backdrop: { inner: '#2c2647', mid: '#17132a', outer: '#0a0812' },
  view: [46, 18],
  heroes: ['timingchain', 'balancers', 'exhaustcam', 'coolantmodule'],
  catalog,
  motion,
  parts: {
    block,
    crank,
    mainbearings,
    caps,
    pistons,
    pins,
    rings,
    rods,
    rodbearings,
    balancers,
    balancebearings,
    damper,
    flywheel,
    rearflange,
    jets,
    upperpan,
    baffle,
    lowerpan,
    oilpump,
    pickup,
    pressurevalve,
    bracket,
    oilfilter,
    oilcooler,
    timingchain,
    chainguides,
    chaintensioner,
    crankwheel,
    intakeadjuster,
    exhaustadjuster,
    balancechain,
    balanceguides,
    pumpchain,
    bearingbridge,
    uppercover,
    lowercover,
    camsolenoids,
    oilcap,
    gasket,
    headbolts,
    head,
    intakevalves,
    exhaustvalves,
    springs,
    fingers,
    intakecam,
    exhaustcam,
    cover,
    liftactuators,
    separator,
    breather,
    coils,
    plugs,
    injectors,
    rail,
    hppump,
    hpline,
    vacuumpump,
    manifold,
    flaps,
    throttle,
    turbohousing,
    compressorhousing,
    rotor,
    wastegate,
    recirculation,
    turbolines,
    intakepipe,
    pressurepipe,
    catalyst,
    coolantmodule,
    rotaryvalves,
    valveactuator,
    pumpwheel,
    pumpbelt,
    beltcover,
    ribbedbelt,
    tensioner,
    alternator,
    compressor,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
