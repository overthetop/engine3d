import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { motion } from './motion';
import { heaters, intakemanifolds, intaketubes, turbos } from './parts/air';
import { cambearings, camhousings, camshafts, camsleeves } from './parts/camshafts';
import { crankcase, mainbearings, maincaps, oilseal, tierods } from './parts/case';
import {
  coolerframes,
  coolerscreens,
  deflectors,
  endshrouds,
  enginecoolers,
  topshroud,
  transcoolers,
} from './parts/cooling';
import { accessorygear, adapter, crank, damper, flywheel } from './parts/crank';
import { adjustcovers, basenuts, cylinders, draintubes, rockercovers } from './parts/cylinders';
import { fireextinguisher, generator, generatordrive, starter, starterdrive } from './parts/electrics';
import { dustejector, exhaustmanifolds, exhaustoutlets, exhaustpipes } from './parts/exhaust';
import { fanclutches, fanhousings, fans, fanshafts, fantowers, fanvanes } from './parts/fans';
import {
  injectionpump,
  injectiontubes,
  injectors,
  linkage,
  primaryfilter,
  pumpbase,
  returnhoses,
  separator,
  supplypump,
} from './parts/fuel';
import { accessoryhousing, accessoryshaft, advance, camgears, quillshafts } from './parts/gears';
import { damperhousing, fillertube, filtercover, oilfilters, oilhoses, oilvalves } from './parts/oil';
import { pins, pistons, rings, rodbearings, rods, sprayers } from './parts/pistons';
import { oilpump, pan, panbaffle } from './parts/sump';
import { exhaustvalves, intakevalves, retainers, rockerarms, rockershafts, springs } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'tank',
  accent: 0xc3cf6a,
  backdrop: { inner: '#2a2d22', mid: '#1a1c16', outer: '#0c0d0a' },
  view: [40, 20],
  mmPerUnit: 200,
  heroes: ['cylinders', 'crank', 'turbos', 'fans'],
  bankDeg: dims.bankDeg,
  catalog,
  motion,
  parts: {
    crankcase,
    maincaps,
    tierods,
    mainbearings,
    crank,
    damper,
    accessorygear,
    oilseal,
    flywheel,
    adapter,
    rods,
    rodbearings,
    pins,
    pistons,
    rings,
    sprayers,
    basenuts,
    cylinders,
    intakevalves,
    exhaustvalves,
    springs,
    retainers,
    rockerarms,
    rockershafts,
    rockercovers,
    adjustcovers,
    camshafts,
    cambearings,
    camsleeves,
    draintubes,
    camhousings,
    camgears,
    quillshafts,
    accessoryshaft,
    advance,
    accessoryhousing,
    fanshafts,
    fantowers,
    fanclutches,
    fans,
    fanhousings,
    fanvanes,
    topshroud,
    coolerframes,
    enginecoolers,
    transcoolers,
    coolerscreens,
    deflectors,
    endshrouds,
    pan,
    panbaffle,
    oilpump,
    damperhousing,
    oilfilters,
    filtercover,
    oilvalves,
    oilhoses,
    fillertube,
    supplypump,
    primaryfilter,
    separator,
    injectionpump,
    pumpbase,
    injectiontubes,
    injectors,
    returnhoses,
    linkage,
    intakemanifolds,
    intaketubes,
    heaters,
    exhaustmanifolds,
    exhaustpipes,
    turbos,
    exhaustoutlets,
    dustejector,
    starter,
    starterdrive,
    generator,
    generatordrive,
    fireextinguisher,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
