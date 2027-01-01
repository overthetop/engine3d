import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { casebolts, caseplugs, leftcase, oiljets, rightcase } from './parts/cases';
import { crank, pinionbearing, rodbearings, rods, shaftseal, timken } from './parts/crank';
import { basegaskets, cylinders, headgaskets, studs } from './parts/cylinders';
import { exhaustflanges, headers, muffler } from './parts/exhaust';
import { gearcase, gears, pulley, starter } from './parts/gearbox';
import { breather, covergasket, gearcover, pinion, pumpdrive } from './parts/gearcase';
import { guides, headbolts, heads, seats } from './parts/heads';
import { coil, releases, sparkplugs } from './parts/ignition';
import {
  aircover,
  airfilter,
  backplate,
  breatherhoses,
  fuelrail,
  injectors,
  intakeseals,
  manifold,
  throttlebody,
} from './parts/intake';
import { oilfilter, oillines, oilpump, pumpcover, pumpgears, pumpvalves } from './parts/oilpump';
import { pins, pistons, rings } from './parts/pistons';
import {
  chainshoe,
  clutch,
  clutchplates,
  compensator,
  innerprimary,
  primarychain,
  primarycover,
  rotor,
  stator,
} from './parts/primary';
import { rockerbase, rockercovers, rockergaskets } from './parts/rockerbox';
import {
  exhaustvalves,
  intakevalves,
  retainers,
  rockerarms,
  rockershafts,
  rockersupports,
  springs,
} from './parts/valves';
import { cambearing, camshaft, pushrodcovers, pushrods, tappetguides, tappets, tappetscreen } from './parts/valvetrain';
import { createPose } from './pose';
import { dims } from './dims';
import { wiring } from './wiring';

export default defineEngine({
  id: 'vtwin',
  accent: 0xff7a55,
  backdrop: { inner: '#2b2829', mid: '#1a191b', outer: '#0c0b0d' },
  view: [30, 13],
  heroes: ['cylinders', 'crank', 'camshaft', 'oilpump'],
  bankDeg: dims.bankDeg,
  catalog,
  motion,
  parts: {
    rightcase,
    leftcase,
    casebolts,
    caseplugs,
    crank,
    rods,
    rodbearings,
    pins,
    pistons,
    rings,
    timken,
    shaftseal,
    pinionbearing,
    oiljets,
    studs,
    basegaskets,
    cylinders,
    headgaskets,
    heads,
    headbolts,
    intakevalves,
    exhaustvalves,
    seats,
    guides,
    springs,
    retainers,
    rockerbase,
    rockergaskets,
    rockershafts,
    rockerarms,
    rockersupports,
    rockercovers,
    releases,
    camshaft,
    cambearing,
    tappets,
    tappetguides,
    tappetscreen,
    pushrods,
    pushrodcovers,
    pinion,
    breather,
    gearcover,
    covergasket,
    oilpump,
    pumpgears,
    pumpdrive,
    pumpvalves,
    pumpcover,
    oillines,
    oilfilter,
    manifold,
    intakeseals,
    throttlebody,
    injectors,
    fuelrail,
    backplate,
    airfilter,
    aircover,
    breatherhoses,
    sparkplugs,
    coil,
    exhaustflanges,
    headers,
    muffler,
    stator,
    rotor,
    compensator,
    primarychain,
    chainshoe,
    clutch,
    clutchplates,
    innerprimary,
    primarycover,
    gearcase,
    gears,
    pulley,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
