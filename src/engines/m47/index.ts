import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { acbelt, alternator, compressor, damper, ribbedbelt, steeringpump, tensioner } from './parts/accessory';
import { airelement, airfilter, airmeter, airpipe, coldpipe, hotpipe } from './parts/air';
import { block, jets, rearplate, rearseal } from './parts/block';
import { camcaps, exhaustcam, intakecam } from './parts/cams';
import { caps, mainbearings, stiffener } from './parts/caps';
import {
  camwheel,
  crankwheel,
  lowerchain,
  lowerguides,
  pumpchain,
  pumpwheel,
  tensioners,
  upperchain,
  upperguides,
} from './parts/chain';
import { coolantpipe, thermostat, waterpump } from './parts/cooling';
import { cover, oilcap, separator } from './parts/cover';
import { crank } from './parts/crank';
import { egrcooler, egrvalve } from './parts/egr';
import { catalyst, exhaust, heatshield } from './parts/exhaust';
import { flywheel } from './parts/flywheel';
import { frontdiff } from './parts/frontdiff';
import { gasket, headbolts } from './parts/gasket';
import { glow, glowunit } from './parts/glow';
import { head } from './parts/head';
import { hpump } from './parts/hpump';
import { fuelhoses, injectorlines, injectors, rail } from './parts/injectors';
import { intake, swirlflaps } from './parts/intake';
import { mounts } from './parts/mounts';
import { filterelement, oilcooler, oilfilter } from './parts/oilfilter';
import { oilpump, pickup } from './parts/oilpump';
import { dipstick, pan, splashplate } from './parts/pan';
import { pins, pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rodbearings, rods } from './parts/rods';
import { starter } from './parts/starter';
import { timingcase, vacuumpump } from './parts/timingcase';
import { boostcontrol, compressorhousing, rotor, turbohousing, turbolines, vanes } from './parts/turbo';
import { fingers, springs, valves } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'm47',
  accent: 0xff9d86,
  backdrop: { inner: '#45302a', mid: '#221714', outer: '#0d0807' },
  view: [44, 20],
  heroes: ['turbohousing', 'pistons', 'upperchain', 'injectors'],
  catalog,
  motion,
  parts: {
    block,
    crank,
    mainbearings,
    caps,
    stiffener,
    pistons,
    pins,
    rings,
    rods,
    rodbearings,
    damper,
    flywheel,
    rearplate,
    rearseal,
    jets,
    pan,
    splashplate,
    oilpump,
    pickup,
    dipstick,
    frontdiff,
    pumpchain,
    crankwheel,
    lowerchain,
    lowerguides,
    pumpwheel,
    upperchain,
    upperguides,
    tensioners,
    camwheel,
    timingcase,
    gasket,
    headbolts,
    head,
    valves,
    springs,
    fingers,
    intakecam,
    exhaustcam,
    camcaps,
    cover,
    separator,
    oilcap,
    vacuumpump,
    injectors,
    rail,
    injectorlines,
    fuelhoses,
    hpump,
    glow,
    glowunit,
    intake,
    swirlflaps,
    egrvalve,
    egrcooler,
    exhaust,
    heatshield,
    turbohousing,
    compressorhousing,
    rotor,
    vanes,
    turbolines,
    boostcontrol,
    catalyst,
    airfilter,
    airelement,
    airmeter,
    airpipe,
    hotpipe,
    coldpipe,
    oilfilter,
    filterelement,
    oilcooler,
    waterpump,
    thermostat,
    coolantpipe,
    ribbedbelt,
    acbelt,
    tensioner,
    alternator,
    steeringpump,
    compressor,
    starter,
    mounts,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
