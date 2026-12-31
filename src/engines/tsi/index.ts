import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { aircooler, intakepipe, manifold, pressurepipe, throttle } from './parts/air';
import { block, caps, frontflange, jets, lowerpan, upperpan } from './parts/block';
import { crank, damper, flywheel, mainbearings, rearflange } from './parts/bottom';
import { breather, cambearings, camhousing, camsolenoids, exhaustcam, intakecam, oilcap } from './parts/cams';
import { coolantmodule, pumpbelt, pumpwheel, rotaryvalves, valveactuator } from './parts/cooling';
import { coils, hpline, hppump, injectors, plugs, purge, rail } from './parts/fuel';
import { exhaustvalves, fingers, gasket, head, headbolts, intakevalves, springs } from './parts/head';
import { hybridmodule, powerelectronics } from './parts/hybrid';
import { oilcooler, oilfilter, oilpump, pressurevalve, pumpchain, separator } from './parts/oil';
import { pins, pistons, rings, rodbearings, rods } from './parts/pistons';
import {
  crankwheel,
  exhaustadjuster,
  intakeadjuster,
  lowercover,
  mount,
  tensioner,
  timingbelt,
  uppercover,
} from './parts/timing';
import { catalyst, rotor, turbohousing, turbolines, vaneactuator, vanes } from './parts/turbo';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'tsi',
  accent: 0x5fd0f5,
  backdrop: { inner: '#1d3947', mid: '#0f2029', outer: '#060d12' },
  view: [46, 18],
  heroes: ['timingbelt', 'rotor', 'coolantmodule', 'separator'],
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
    damper,
    flywheel,
    rearflange,
    frontflange,
    jets,
    upperpan,
    lowerpan,
    oilpump,
    pumpchain,
    pressurevalve,
    oilfilter,
    oilcooler,
    separator,
    timingbelt,
    tensioner,
    crankwheel,
    intakeadjuster,
    exhaustadjuster,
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
    intakecam,
    exhaustcam,
    camhousing,
    cambearings,
    camsolenoids,
    breather,
    oilcap,
    coils,
    plugs,
    injectors,
    rail,
    hppump,
    hpline,
    purge,
    manifold,
    throttle,
    aircooler,
    pressurepipe,
    intakepipe,
    turbohousing,
    vanes,
    rotor,
    vaneactuator,
    turbolines,
    catalyst,
    coolantmodule,
    rotaryvalves,
    valveactuator,
    pumpwheel,
    pumpbelt,
    hybridmodule,
    powerelectronics,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
