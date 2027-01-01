import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { alternator, compressor, damper, ribbedbelt, ribbedtensioner } from './parts/accessory';
import { accumulator, camadjuster, camvalve } from './parts/adjuster';
import { aircooler, chargepipe, egrvalve, intake, intakepipe, throttle } from './parts/air';
import { balancer1, balancer2 } from './parts/balancer';
import { block, jets, oilvalve, rearseal } from './parts/block';
import { camframe, camshaft1, camshaft2 } from './parts/cams';
import { baffle, caps, mainbearings } from './parts/caps';
import { coolantpipes, filterelement, oilcooler, oilfilter, thermostat, waterpump } from './parts/cooling';
import { breather, camcover } from './parts/cover';
import { crank } from './parts/crank';
import { catalyst, dpf, egrcooler, exhaustsensors, frontpipe, modulemounts, reductant } from './parts/exhaust';
import { flywheel } from './parts/flywheel';
import { gasket, headbolts } from './parts/gasket';
import { glow } from './parts/glow';
import { head } from './parts/head';
import { hpump } from './parts/hpump';
import { fuelhoses, injectorlines, injectors, rail } from './parts/injectors';
import { frontcover, oilbelt, oilpump } from './parts/oilpump';
import { dipstick, pan } from './parts/pan';
import { pins, pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rodbearings, rods } from './parts/rods';
import { starter } from './parts/starter';
import {
  belttensioner,
  camwheel,
  crankwheel,
  idlers,
  lowercover,
  mount,
  pumpwheel,
  timingbelt,
  uppercover,
} from './parts/timing';
import { compressorhousing, exhaust, resonator, rotor, turbolines, vanes } from './parts/turbo';
import { exhaustvalves, fingers, intakevalves, springs } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'diesel',
  accent: 0xf2a24b,
  backdrop: { inner: '#1c2638', mid: '#131a26', outer: '#0b0f17' },
  view: [52, 17],
  heroes: ['pistons', 'crank', 'injectors', 'dpf'],
  catalog,
  motion,
  parts: {
    block,
    crank,
    mainbearings,
    caps,
    baffle,
    balancer1,
    balancer2,
    pistons,
    pins,
    rings,
    rods,
    rodbearings,
    jets,
    rearseal,
    flywheel,
    damper,
    frontcover,
    oilbelt,
    oilpump,
    oilvalve,
    pan,
    dipstick,
    oilfilter,
    filterelement,
    oilcooler,
    timingbelt,
    crankwheel,
    camwheel,
    pumpwheel,
    belttensioner,
    idlers,
    uppercover,
    lowercover,
    mount,
    gasket,
    headbolts,
    head,
    intakevalves,
    exhaustvalves,
    springs,
    fingers,
    camshaft1,
    camshaft2,
    camframe,
    camadjuster,
    camvalve,
    accumulator,
    camcover,
    breather,
    injectors,
    rail,
    injectorlines,
    fuelhoses,
    hpump,
    glow,
    intake,
    aircooler,
    throttle,
    chargepipe,
    egrvalve,
    intakepipe,
    exhaust,
    compressorhousing,
    rotor,
    vanes,
    turbolines,
    resonator,
    catalyst,
    dpf,
    modulemounts,
    reductant,
    exhaustsensors,
    egrcooler,
    frontpipe,
    waterpump,
    thermostat,
    coolantpipes,
    ribbedbelt,
    ribbedtensioner,
    alternator,
    compressor,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
