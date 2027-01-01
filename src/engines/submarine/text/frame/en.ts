import type { SubmarineText } from '../../catalog';

export const frame = {
  block: {
    name: 'Engine Frame',
    material: 'Welded steel plate',
    what: 'A tall welded box with one crankcase at the bottom, a second one at the top, and the cylinders in between.',
    purpose:
      'Gas pressure pushes the two crankshafts apart. The frame ties them together, so its plates are stretched at every power stroke.',
    note: 'Decks divide it into five spaces: lower crankcase, exhaust, injection, air and upper crankcase. Welded plate withstands shock better than a cast block.',
    wear: [
      ['Oil seeps along a weld', 'a crack, which has to be ground out and welded again.'],
      ['Bearings wear unevenly along the shaft', 'a distorted frame or loose foot bolts.'],
    ],
    service: ['NUREG/CR-4590 confirms a one-piece welded block for this engine.'],
  },
  topcover: {
    name: 'Top Cover',
    material: 'Steel sheet',
    what: 'The long rounded roof of the engine. It closes the upper crankcase over its whole length.',
    purpose:
      'It keeps the oil of the upper crankshaft inside. Oil from the upper pistons also collects in this space and drains down.',
    note: 'On an engine with cylinder heads, valves would sit here. This one has a complete crankshaft under its roof.',
    wear: [
      ['Oil on the outside of the frame', 'a hardened gasket or loose bolts.'],
      ['Oil mist at the joint', 'the blower no longer keeps the crankcase under vacuum.'],
    ],
  },
  toplids: {
    name: 'Inspection Lids',
    material: 'Steel sheet, rubber gasket',
    what: 'Five flat lids in the slope of the top cover, each with a handle and a row of bolts.',
    purpose: 'Through them a mechanic looks at the upper crankpins and bearings without lifting the whole cover.',
    note: 'Lower bearings are checked through doors in the side. The upper ones need these lids, because they lie above head height.',
    wear: [
      ['Oil runs down the cover', 'a gasket that was not replaced.'],
      ['Whistling at a lid', 'air is sucked in past a worn seal.'],
    ],
  },
  covers: {
    name: 'Crankcase Doors',
    material: 'Steel plate, spring-loaded relief valves',
    what: 'Doors along both sides of the lower crankcase, one for every cylinder. Each carries a red relief valve.',
    purpose:
      'They open the way to the lower crankpins and main bearings. If oil mist explodes, the red valves let the pressure out and close at once.',
    note: 'A closed valve matters as much as an open one: fresh air drawn in after a blast can cause a second explosion.',
    wear: [
      ['Oil mist blows out at a valve', 'a bearing or piston is overheating. Stop the engine.'],
      ['Oil drips from a door', 'a damaged gasket.'],
    ],
    service: [
      'Navy information sheet 2.2: after a suspected crankcase explosion, open no cover for at least 30 minutes, not even the dipstick.',
    ],
  },
  sidecovers: {
    name: 'Injection Space Covers',
    material: 'Steel sheet, quick catches',
    what: 'Large plates above the exhaust covers. Each one closes the injection space of two cylinders.',
    purpose: 'Behind them lie the injection pumps, fuel pipes and nozzles, and the starting and relief valves.',
    note: 'Quick catches instead of bolts save time, because this is the space a mechanic opens most often.',
    wear: [
      ['Smell of fuel', 'a leak inside. It is a fire hazard, because the hot exhaust runs just below.'],
      ['Cover rattles', 'a loose catch.'],
    ],
    service: [
      'Coast Guard report 1978: fuel that leaks in this space is a fire hazard. Repair it before the next start.',
    ],
  },
  drivecover: {
    name: 'Vertical Drive Covers',
    material: 'Steel plate',
    what: 'Tall, narrow covers on both sides of the frame at the generator end.',
    purpose: 'They give access to the shaft that joins the two crankshafts, and to its spring coupling in the middle.',
    note: 'Other engines have a flywheel housing here. This one hides a gear shaft as tall as a person.',
    wear: [
      ['Oil at the lower edge', 'a worn gasket.'],
      ['Metal dust on the inside', 'worn gear teeth or bearings in the vertical drive.'],
    ],
  },
  frontcover: {
    name: 'Front Cover',
    material: 'Steel plate',
    what: 'The high plate at the control end. It carries the gauges, the controls and the air start distributor.',
    purpose:
      'It closes the upper crankcase and the timing chain toward the front, and holds the seals of the shafts that pass through it.',
    note: 'Nearly everything the crew touches is fixed to it, so many small parts come off before it does.',
    wear: [
      ['Oil below the fuel control shaft', 'a worn shaft seal.'],
      ['Oil drips at the bolts', 'covers fitted without sealant.'],
    ],
    service: [
      'Coast Guard report 1978 (turbocharged version): most leaks at the front were cured with sealant and careful fitting. The seal of the fuel control shaft failed most often.',
      'The upper crankshaft cannot come out while this cover is on.',
    ],
  },
  accover: {
    name: 'Accessory Drive Cover',
    material: 'Cast iron',
    what: 'A flat box at the foot of the control end, with the pumps and the governor bolted to it.',
    purpose: 'It covers the gears on the end of the lower crankshaft and centers the shafts of the pumps against them.',
    note: 'A small hand-hole cover on its face lets you look at the gears without taking the box off.',
    wear: [
      ['Whine that rises with speed', 'gears with too much or too little play.'],
      ['Oil around a pump flange', 'a damaged seal at the pump shaft.'],
    ],
  },
  pan: {
    name: 'Oil Pan',
    material: 'Welded steel',
    what: 'A deep trough under the whole length of the engine, with a sloping floor.',
    purpose: 'It collects the oil that runs back from the bearings and pistons. From here the pump draws it in again.',
    note: 'Plates across the pan keep the oil from rushing to one end when the boat dives or climbs.',
    wear: [
      ['Level rises by itself', 'cooling water or fuel is getting into the oil.'],
      ['Oil foams', 'the level is too high and the cranks dip into it.'],
    ],
    service: [
      'Coast Guard report 1978 (turbocharged version): a lower oil level, marked for the normal tilt of the ship, cut the oil use to about half.',
    ],
  },
  holdbolts: {
    name: 'Foundation Bolts',
    material: 'High-strength steel, steel chocks',
    what: 'Long bolts along both edges of the frame, each with a fitted steel block underneath.',
    purpose:
      'They press the engine onto its bed in the boat, and take up the jolts of the sea and of nearby explosions.',
    note: 'The blocks are ground to size one by one, so that the long frame rests without any twist.',
    wear: [
      ['Nut can be turned easily', 'a stretched bolt.'],
      ['Rust-colored dust beside a block', 'the block moves and wears.'],
    ],
  },
  suction: {
    name: 'Oil Suction Pipe',
    material: 'Steel, perforated strainer',
    what: 'A pipe that reaches from the oil pump into the pan and ends in a long strainer tube.',
    purpose: 'It leads oil from the calm middle of the pan to the pump and holds back coarse dirt.',
    note: 'The long strainer draws from a wide area. Oil still covers it when the boat is tilted.',
    wear: [
      ['Oil pressure trembles', 'air is getting in at a flange.'],
      ['Pressure falls slowly over days', 'a clogged strainer.'],
    ],
  },
  lowercaps: {
    name: 'Lower Main Bearing Caps',
    material: 'Forged steel',
    what: 'Steel bridges under the lower crankshaft, one at every main bearing.',
    purpose:
      'They carry the shaft from below. The gas pushes it down, so these caps take the full load of each power stroke.',
    note: 'In most engines the caps only hold the shaft against small forces. Here they stand in the direct path of the gas pressure.',
    wear: [
      ['Shiny marks on the joint face', 'the cap has moved, its bolts are loose.'],
      ['One bearing always runs hot', 'a cap that was fitted at the wrong place.'],
    ],
  },
  lowershells: {
    name: 'Lower Main Bearing Shells',
    material: 'Aluminum alloy, cast',
    what: 'Two half rings around each journal of the lower crankshaft, kept in place by a dowel.',
    purpose:
      'The shaft floats in them on a thin film of oil. Their soft metal takes in dirt, so that the journal stays smooth.',
    note: 'Each shell is solid aluminum alloy. Many smaller diesels use thin steel shells with a soft layer.',
    wear: [
      ['Bright flakes in the strainer', 'a shell is breaking up. Stop the engine.'],
      ['Dark, scratched surface', 'dirty oil.'],
    ],
    service: [
      'Coast Guard report 1978: two engines lost their bearings, one through a torn oil strainer and one because it ran without oil.',
    ],
  },
  uppercaps: {
    name: 'Upper Main Bearing Caps',
    material: 'Forged steel',
    what: 'Steel bridges over the upper crankshaft, one at every main bearing, directly under the top cover.',
    purpose:
      'They hold the upper shaft down in the frame. The gas pushes this shaft upward, so they carry the full load too.',
    note: 'An oil pipe ends in every cap. It has to be taken off before the bolts can be reached.',
    wear: [
      ['Knock at the top of the engine', 'too much clearance in one bearing.'],
      ['Cap does not sit flat', 'a dowel was not in its hole.'],
    ],
  },
  uppershells: {
    name: 'Upper Main Bearing Shells',
    material: 'Aluminum alloy, cast',
    what: 'Two half rings around each journal of the upper crankshaft, kept in place by a dowel.',
    purpose: 'They carry the upper shaft on a film of oil and pass part of the oil on into the drilled crankshaft.',
    note: 'They stand at the far end of the oil supply. Too little pressure shows here first.',
    wear: [
      ['Low pressure at the upper header only', 'worn upper shells or a blocked riser.'],
      ['Shell turns with the shaft', 'it ran dry and seized.'],
    ],
  },
  thrust: {
    name: 'Thrust Bearings',
    material: 'Bronze',
    what: 'Two pairs of flat rings, one at each crankshaft, right beside the gear of the vertical drive.',
    purpose: 'They keep the shafts from shifting lengthwise, so that the bevel gears always mesh at the right depth.',
    note: 'Bevel gears push each other apart along their shafts. That is why the thrust bearings sit next to them.',
    wear: [
      ['Crankshaft moves when pried lengthwise', 'worn thrust rings.'],
      ['Vertical drive howls', 'the gears have shifted out of mesh.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
