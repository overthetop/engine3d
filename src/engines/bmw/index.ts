import { defineEngine } from '../define';
import { buildHarness } from '../../modeling/harness/build';
import { catalog } from './catalog';
import { motion } from './motion';
import { acbelt, alternator, belttensioner, compressor, damper, ribbedbelt, steeringpump } from './parts/accessory';
import { block, jets, mounts, rearseal } from './parts/block';
import { camcaps, exhaustcam, intakecam, sensorwheels } from './parts/cams';
import { caps, mainbearings } from './parts/caps';
import { camwheels, crankwheel, guiderail, tensioner, tensionrails, timingchain } from './parts/chain';
import { coolantpipe, thermostat, waterpump } from './parts/cooling';
import { cover, covergasket, oilcap, oilreturn, separator } from './parts/cover';
import { crank } from './parts/crank';
import { exhaustgaskets, frontmanifold, rearmanifold } from './parts/exhaust';
import { clutch, flywheel } from './parts/flywheel';
import { injectors, rail } from './parts/fuel';
import { gasket, headbolts } from './parts/gasket';
import { head } from './parts/head';
import { airpipe, idlevalve } from './parts/idle';
import { coils, plugs } from './parts/ignition';
import { filterelement, oilfilter } from './parts/oilfilter';
import { oilpipes, oilpump, pumpchain } from './parts/oilpump';
import { dipstick, pan, pancover, pangasket } from './parts/pan';
import { pins, pistons, rings } from './parts/pistons';
import { airmeter, boots, funnels, inlet, plenum } from './parts/plenum';
import { rodbearings, rods } from './parts/rods';
import { starter } from './parts/starter';
import { linkage, throttlemotor, throttles } from './parts/throttles';
import { timingcase } from './parts/timingcase';
import { exhaustvalves, fingers, fingershafts, intakevalves, shims, springs } from './parts/valves';
import { accumulator, vanos, vanospistons, vanospump, vanosshafts, vanossolenoids } from './parts/vanos';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'bmw',
  accent: 0x5b9dff,
  backdrop: { inner: '#1b2a4a', mid: '#101a30', outer: '#070b16' },
  view: [48, 18],
  heroes: ['throttles', 'crank', 'vanos', 'fingers'],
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
    jets,
    rearseal,
    mounts,
    damper,
    flywheel,
    clutch,
    pan,
    pangasket,
    pancover,
    oilpump,
    pumpchain,
    oilpipes,
    dipstick,
    oilfilter,
    filterelement,
    starter,
    timingchain,
    crankwheel,
    camwheels,
    guiderail,
    tensionrails,
    tensioner,
    timingcase,
    vanos,
    vanospistons,
    vanosshafts,
    vanospump,
    vanossolenoids,
    accumulator,
    gasket,
    headbolts,
    head,
    intakevalves,
    exhaustvalves,
    springs,
    fingers,
    fingershafts,
    shims,
    intakecam,
    exhaustcam,
    camcaps,
    sensorwheels,
    cover,
    covergasket,
    oilcap,
    separator,
    oilreturn,
    coils,
    plugs,
    injectors,
    rail,
    throttles,
    linkage,
    throttlemotor,
    idlevalve,
    airpipe,
    boots,
    plenum,
    funnels,
    inlet,
    airmeter,
    frontmanifold,
    rearmanifold,
    exhaustgaskets,
    waterpump,
    thermostat,
    coolantpipe,
    ribbedbelt,
    acbelt,
    belttensioner,
    alternator,
    steeringpump,
    compressor,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
