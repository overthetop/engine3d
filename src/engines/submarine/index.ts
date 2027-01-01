import { buildHarness } from '../../modeling/harness/build';
import { twoStroke } from '../../motion/two-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { cycle, dims } from './dims';
import { damper, drivegear, fuelfilter, fuelpump, governordrive } from './parts/accessory';
import { aircovers, receiver, separator } from './parts/air';
import { lowercaps, lowershells, thrust, uppercaps, uppershells } from './parts/bearings';
import { block, holdbolts } from './parts/block';
import { blower, blowercover, blowergear, blowerpinion, ducts, rotors, silencer, timinggears } from './parts/blower';
import { pan, suction } from './parts/bottom';
import { camshafts, fuelrail, injectors, pipes, pumps, racks, tappets } from './parts/camshafts';
import { chain, tightener } from './parts/chain';
import { accover, covers, drivecover, frontcover, sidecovers, topcover, toplids } from './parts/closures';
import { barring, controls, gauges, governor, overspeed } from './parts/control';
import { coupling } from './parts/coupling';
import { crank, ringgears, uppercrank } from './parts/crank';
import { belts, elbows, exhaust, exhaustcovers } from './parts/exhaust';
import { freshpump, lowerheader, oilpump, seapump, strainer, upperheader, waterheader } from './parts/fluids';
import { armature, brushes, cooler, generator, leads } from './parts/generator';
import { adapters, jackets, liners, seals } from './parts/liners';
import { lowerpins, lowerrings, pistons, upperpins, upperpistons, upperrings } from './parts/pistons';
import { lowerbigends, lowerpinshells, rods, upperbigends, upperpinshells, upperrods } from './parts/rods';
import { airvalve, distributor, reliefvalves, startair } from './parts/startair';
import { drivebearings, lowershaft, springs, uppershaft } from './parts/verticaldrive';
import { createPose } from './pose';
import { bore, ends } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'submarine',
  accent: 0x4fc3d9,
  backdrop: { inner: '#17302f', mid: '#0e1d1f', outer: '#070f11' },
  view: [48, 14],
  mmPerUnit: 500,
  heroes: ['pistons', 'crank', 'springs', 'rotors'],
  catalog,
  motion: twoStroke(cycle, { boreR: dims.boreR, bore, ends }),
  parts: {
    block,
    topcover,
    toplids,
    covers,
    sidecovers,
    drivecover,
    frontcover,
    accover,
    pan,
    holdbolts,
    suction,
    lowercaps,
    lowershells,
    uppercaps,
    uppershells,
    thrust,
    crank,
    uppercrank,
    ringgears,
    damper,
    rods,
    lowerbigends,
    lowerpinshells,
    upperrods,
    upperbigends,
    upperpinshells,
    pistons,
    lowerrings,
    lowerpins,
    upperpistons,
    upperrings,
    upperpins,
    liners,
    jackets,
    seals,
    adapters,
    belts,
    lowershaft,
    uppershaft,
    springs,
    drivebearings,
    drivegear,
    governordrive,
    fuelpump,
    camshafts,
    chain,
    tightener,
    tappets,
    pumps,
    racks,
    pipes,
    fuelrail,
    injectors,
    fuelfilter,
    receiver,
    aircovers,
    ducts,
    blower,
    blowercover,
    silencer,
    rotors,
    timinggears,
    blowergear,
    blowerpinion,
    separator,
    exhaust,
    exhaustcovers,
    elbows,
    startair,
    airvalve,
    distributor,
    reliefvalves,
    governor,
    overspeed,
    controls,
    gauges,
    oilpump,
    strainer,
    lowerheader,
    upperheader,
    freshpump,
    seapump,
    waterheader,
    coupling,
    barring,
    armature,
    generator,
    brushes,
    cooler,
    leads,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
