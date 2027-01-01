import { buildHarness } from '../../modeling/harness/build';
import { crankAt } from '../../motion/crank';
import { twoStroke } from '../../motion/two-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims, MM_PER_UNIT } from './dims';
import {
  bellows,
  blowers,
  cooler,
  coolerbox,
  exhaust,
  flaps,
  gasinlet,
  mistcatcher,
  scavenge,
  supports,
} from './parts/air';
import { bedplate, holdbolts, lubepipe, mains, mainshells, oilpan, thrust } from './parts/bedplate';
import {
  actuators,
  cambearings,
  camshaft,
  exrollers,
  fuelmain,
  fuelpipes,
  fuelrollers,
  plungers,
  pumps,
  puncture,
  regshaft,
  reversing,
} from './parts/camshaft';
import { guidebars, tightener } from './parts/chaindrive';
import { covers, coverstuds, indicators, injectors, startvalves } from './parts/covers';
import { chain, chainwheels, crank, damper, turninggear, wheel } from './parts/crank';
import { camcovers, jacket, lubestation, lubricators, tierods } from './parts/cylinderframe';
import { airsprings, cages, hppipes, hydcyls, seats, valves } from './parts/exhaustvalve';
import { chaincase, doors, forecover, frame, relief } from './parts/frame';
import { console, gallery } from './parts/gallery';
import { cooljackets, liners, pcrings, waterin, waterout } from './parts/liners';
import { coolpipes, pistonrods, pistons, rings, skirts, stuffing, stuffrings } from './parts/pistons';
import { bigends, crossheads, rods, shoes, telescopes, xbearings } from './parts/rods';
import { distributor, mainstart, startmain } from './parts/startair';
import { rotor, silencer, turbo } from './parts/turbo';
import { createPose } from './pose';
import { bore } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'ship',
  accent: 0x4fd3c4,
  backdrop: { inner: '#17303a', mid: '#0e1d25', outer: '#070f14' },
  view: [40, 14],
  mmPerUnit: MM_PER_UNIT,
  heroes: ['pistons', 'crossheads', 'valves', 'turbo'],
  catalog,
  motion: twoStroke(dims, {
    boreR: dims.boreR,
    bore,
    ends: (phase, cylinder) => [crankAt(dims, phase, cylinder).pin + dims.pinToCrown, dims.headY],
  }),
  parts: {
    frame,
    bedplate,
    oilpan,
    holdbolts,
    tierods,
    doors,
    relief,
    chaincase,
    forecover,
    mains,
    mainshells,
    thrust,
    crank,
    damper,
    rods,
    bigends,
    xbearings,
    crossheads,
    shoes,
    telescopes,
    pistonrods,
    coolpipes,
    pistons,
    skirts,
    rings,
    chain,
    chainwheels,
    tightener,
    guidebars,
    wheel,
    turninggear,
    jacket,
    camcovers,
    stuffing,
    stuffrings,
    gallery,
    console,
    lubepipe,
    liners,
    cooljackets,
    pcrings,
    covers,
    coverstuds,
    indicators,
    seats,
    valves,
    cages,
    airsprings,
    hydcyls,
    hppipes,
    actuators,
    exrollers,
    camshaft,
    cambearings,
    lubricators,
    lubestation,
    waterin,
    waterout,
    pumps,
    plungers,
    puncture,
    fuelrollers,
    reversing,
    regshaft,
    fuelpipes,
    injectors,
    fuelmain,
    startmain,
    mainstart,
    distributor,
    startvalves,
    scavenge,
    flaps,
    coolerbox,
    cooler,
    mistcatcher,
    blowers,
    supports,
    exhaust,
    bellows,
    gasinlet,
    turbo,
    rotor,
    silencer,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
