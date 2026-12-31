import type { AudiText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cast Iron Block',
    material: 'Gray cast iron with walls 3 mm thin',
    what: 'The backbone of the engine. It holds four bores 88 mm apart, the coolant around them, five walls for the crankshaft and a tunnel for a balance shaft on each side.',
    purpose:
      'Combustion pushes the head up and the crankshaft down. The block holds the two together: the force runs from the head bolts through the five walls into the main bearing caps. Coolant carries away the heat of the bores.',
    note: 'Iron is heavier than aluminum, but it is strong enough for high boost without separate liners. To save weight, Audi casts the walls only about 3 mm thick. The coarse oil separator is cast on as well.',
    wear: [
      ['Blue smoke and rising oil consumption', 'worn bores or stuck piston rings let oil through.'],
      ['Coolant disappears without a puddle', 'a leaking head gasket, or a crack between two bores.'],
    ],
    service: ['The front cover and the rear flange are joined to it with liquid sealant (920243).'],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel, hardened journals',
    what: 'The shaft that turns the push of the pistons into rotation. The outer two crankpins point up while the inner two point down.',
    purpose:
      'Each combustion pushes on a crankpin 46.4 mm away from the axis, and this lever makes the torque. Oil reaches the rods through holes drilled inside the shaft.',
    note: 'At the front, fine teeth on the end face carry the sleeve with the chain wheels. One bolt through the vibration damper clamps everything together.',
    wear: [
      ['Deep knocking under load', 'worn main bearings, often after low oil pressure.'],
      ['Oil drips between engine and gearbox', 'the seal at the rear end has hardened.'],
    ],
  },
  mainbearings: {
    name: 'Main Bearing Shells',
    material: 'Steel with a soft layer free of lead',
    what: 'Ten half shells around the five main journals, and thin washers at the middle one.',
    purpose: 'The crankshaft floats in them on a film of oil and never touches metal. The washers hold it endways.',
    note: 'Two layers without lead must survive many starts, because the engine switches off at traffic lights. The upper shells have a groove for the oil.',
    wear: [
      ['Low oil pressure at hot idle', 'the gap in the bearings has grown.'],
      ['Metal glitter in the oil', 'the bearing layer is wearing off.'],
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Cast iron, bolted from below and from the side',
    what: 'Five strong bridges that hold the crankshaft in the block from below. Each has two large bolts from below and one smaller bolt from either side.',
    purpose:
      'Combustion tries to push the crankshaft out of the block with a force of several tonnes. The caps take it up and pass it on to the block. A thin bearing shell with a film of oil lies between cap and shaft.',
    note: 'The bolts from the side tie the caps to the skirt of the block. Without them, the caps would rock at high boost. The BMW holds its caps with only two bolts each.',
    wear: [
      ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
      ['Crankshaft can be moved lengthwise', 'worn thrust washers at the middle bearing.'],
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Cast aluminum, coated skirts',
    what: 'Four pistons with a shallow bowl in the crown and pockets for the valves.',
    purpose:
      'Gas pressure pushes on the crown and goes through the pin into the rod. The bowl turns the spray of the injector toward the spark plug.',
    note: 'Audi gave them a little more play in the bore, so that they rub less while the engine is cold. A coat on the skirt protects them.',
    wear: [
      ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
      ['Broken land between two rings', 'knocking, often at low speed with full boost.'],
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Steel with a diamond-like coat, snap rings',
    what: 'Four hollow, glossy black pins that join the pistons to the rods, with a snap ring at each end.',
    purpose: 'All of the force of combustion passes through them. They turn freely both in the piston and in the rod.',
    note: 'Most engines need a bronze bushing in the rod. Here the coat, called DLC, is so hard and slippery that the pin runs directly in the steel.',
    wear: [
      ['Light double knock at idle', 'worn pin or worn eye of the rod.'],
      ['Deep scratch in the bore', 'a snap ring has come out.'],
    ],
    service: ['The rod has no bushing that could be replaced (920243).'],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Steel and cast iron, oil ring in three pieces',
    what: 'Two rings that seal the gas and one that scrapes off oil, on each piston.',
    purpose:
      'Gas pressure presses the top ring against the bore. The oil ring consists of two thin steel plates and a spring that pushes both outward.',
    note: 'Early versions of this engine family were known for burning oil. The ring in three pieces was introduced with this version and holds the oil back better.',
    wear: [
      ['Oil level drops quickly', 'the oil ring is stuck with carbon.'],
      ['Weak compression in one cylinder', 'broken ring, worn bore, or a leaking valve.'],
    ],
    service: [
      'Fit the three pieces of the oil ring with their joints turned by 120° from each other (920163).',
      'The colored ends of the spring must both be visible and must not overlap (920163).',
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, big ends cracked apart',
    what: 'Four rods between pistons and crankshaft. The big end is broken in two on purpose, so rod and cap fit together without any gap.',
    purpose:
      'They turn the up and down motion into rotation. With high boost, the push of combustion is far stronger than the pull at the top.',
    note: 'The upper end is shaped like a wedge: narrow above the pin, where little pulls on it, and wide below, where the gas pushes.',
    wear: [
      ['Knocking that follows the engine speed', 'worn rod bearing. Do not drive on.'],
      ['Bent rod', 'coolant or fuel in the cylinder.'],
    ],
    service: ['Each cap fits only its own rod, in one direction. Mark both before you take them apart.'],
  },
  rodbearings: {
    name: 'Rod Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Eight half shells between the big ends of the rods and the crankpins.',
    purpose:
      'They carry the push of combustion on a film of oil, which comes through the crankshaft from the main bearings.',
    note: 'This bearing suffers first when oil runs low. A turbo engine loads it hardest at low speed with full boost.',
    wear: [
      ['Clear knocking under load', 'worn shells.'],
      ['Copper color in the oil filter', 'the top layer is gone.'],
    ],
  },
  balancers: {
    name: 'Balance Shafts',
    material: 'Steel shafts, partly in needle bearings',
    what: 'Two shafts with off-center weights, one on each side of the block. A chain drives them, and a pair of gears makes one of them turn the other way.',
    purpose:
      'They spin at twice the speed of the crankshaft, up to about 12,000 rpm. Their weights go down when the pistons pull up, and cancel the shaking. Sideways, the two shafts push against each other and cancel out.',
    note: 'The BMW with six cylinders needs none of this. Here, needle bearings carry part of the load, which saves fuel. The rear end of one shaft also drives the coolant pump.',
    wear: [
      ['Humming or shaking from 3,000 rpm', 'shafts installed out of step after a repair.'],
      ['Whining from the front of the block', 'a worn needle bearing.'],
    ],
    service: [
      'Their position decides whether they calm or shake the engine. Set them by the marks in Audi’s repair manual.',
    ],
  },
  balancebearings: {
    name: 'Balance Shaft Bearings',
    material: 'Steel needles in plastic cages, plain bushings',
    what: 'Three bearings for each balance shaft: two with needles, and a plain one at the front.',
    purpose: 'They hold the shafts at up to 12,000 rpm. The needles roll instead of sliding, which costs less power.',
    note: 'Audi introduced the needles with this generation. Which of the places have them is an estimate in this model.',
    wear: [
      ['Whining from the side of the block', 'worn needles.'],
      ['Metal in the oil filter', 'a cage has broken.'],
    ],
    service: ['Audi says only that the shafts run “partly” in needle bearings (920243).'],
  },
  damper: {
    name: 'Vibration Damper',
    material: 'Steel hub, rubber, iron ring with grooves',
    what: 'The heavy pulley on the front end of the crankshaft. The ribbed belt runs over it.',
    purpose:
      'Each combustion twists the crankshaft a little. The rim on its layer of rubber swings against that and calms it.',
    note: 'Its bolt does two jobs: it holds the pulley, and it clamps the wheels of all chains to the crankshaft.',
    wear: [
      ['Pulley wobbles', 'the rubber has come loose.'],
      ['Squeal from the belt', 'worn grooves or oil on them.'],
    ],
    service: [
      'When it is off, the chain wheels are no longer clamped. On the sister engine Volkswagen secures them at once with the tool T10531.',
    ],
  },
  flywheel: {
    name: 'Dual-Mass Flywheel',
    material: 'Steel, long springs in grease',
    what: 'Two heavy steel discs at the rear of the crankshaft, with long curved springs between them. The outer ring of teeth meshes with the starter.',
    purpose:
      'The crankshaft pushes in jolts, two for every turn. The springs swallow them, so that the second disc and the gearbox turn evenly. A wheel with 60 teeth, two of them missing, shows the speed sensor its position.',
    note: 'Four strong pushes at low speed shake a gearbox more than the six smaller ones of the BMW. Without the two discs, driving at 1,600 rpm with full torque would rattle and drone.',
    wear: [
      ['Rattle when switching off', 'worn springs or too much play between the discs.'],
      ['Shudder when pulling away', 'grease on the clutch or a tired flywheel.'],
    ],
  },
  rearflange: {
    name: 'Rear Seal Flange',
    material: 'Aluminum, rubber seal',
    what: 'The lid over the rear end of the crankshaft, with a round seal in the middle.',
    purpose:
      'The lip of the seal runs on the crankshaft and keeps the oil in the engine, away from the clutch or converter.',
    note: 'Flange and block are joined by liquid sealant, not by a gasket.',
    wear: [
      ['Oil at the joint to the gearbox', 'worn seal.'],
      ['Clutch slips', 'oil from here has reached it.'],
    ],
    service: ['Sealed with liquid sealant (920243). Clean and dry both faces first.'],
  },
  jets: {
    name: 'Piston Cooling Jets',
    material: 'Steel tubes on small bodies',
    what: 'Four nozzles low in the block, one for each piston.',
    purpose:
      'They spray oil at the underside of the piston crown. That keeps it cooler and prevents knocking at high load.',
    note: 'They have an oil gallery of their own, which a valve can shut off. A cold engine then warms up faster.',
    wear: [
      ['Knocking at high load', 'a blocked or bent jet.'],
      ['Warning and at most 4,000 rpm', 'no oil pressure in the gallery of the jets.'],
    ],
    service: [
      'They open at 0.9 bar when valve N522 has no current (920243).',
      'In this version they must be aligned exactly when they are fitted (920163).',
    ],
  },
  upperpan: {
    name: 'Upper Oil Pan',
    material: 'Die-cast aluminum, aluminum bolts',
    what: 'A stiff frame under the block. It carries the oil pump and the valve for the oil pressure.',
    purpose:
      'It closes the crankcase and stiffens the whole engine, because it is bolted to the main bearing caps as well.',
    note: 'Its bolts are aluminum too, which saves weight. Such bolts are normally used only once.',
    wear: [
      ['Oil along the joint with the block', 'damaged sealant.'],
      ['Droning at certain speeds', 'loose bolts.'],
    ],
    service: ['Sealed with liquid sealant and held by aluminum bolts (920243). Use new bolts.'],
  },
  baffle: {
    name: 'Honeycomb Insert',
    material: 'Plastic',
    what: 'A plate with many cells between the crankshaft and the oil.',
    purpose: 'It calms the oil that the crankshaft whips around, and keeps it near the pump in fast curves.',
    note: 'The drain of the fine oil separator ends in it. A valve there shuts when the oil sloshes, so that none is sucked up.',
    wear: [
      ['Oil light in fast curves', 'low oil level, or a broken insert.'],
      ['Oil in the intake pipes', 'the drain valve does not close.'],
    ],
  },
  lowerpan: {
    name: 'Lower Oil Pan',
    material: 'Plastic, rubber gasket, steel bolts',
    what: 'The light tub at the lowest point of the engine, with the drain plug and the sensor for the oil level.',
    purpose: 'It holds the oil from which the pump draws. Ribs keep the plastic from humming.',
    note: 'The drain plug is plastic too and turns like a bayonet. This engine has a rubber gasket here, not sealant.',
    wear: [
      ['Drops after an oil change', 'the old drain plug was used again.'],
      ['Crack after hitting something', 'plastic does not dent. Replace the pan.'],
    ],
    service: [
      '5.2 liters of oil with filter change, approved to VW 502 00 or VW 504 00 (Audi’s 2017 table for CYMC).',
      'First oil change after 10,000 miles or 1 year, whichever comes first (Audi USA, 2017).',
    ],
  },
  oilpump: {
    name: 'Oil Pump',
    material: 'Die-cast aluminum, driven by its own chain',
    what: 'A gear pump in the oil pan with a pickup and a strainer. One of its two gears can slide sideways, so the teeth overlap more or less.',
    purpose:
      'It sends oil to the bearings, the camshafts, the chain tensioners and the turbo. The less the gears overlap, the less oil they move. The pump therefore delivers only as much as the engine needs.',
    note: 'It knows two levels of pressure. At low speed and load the lower one is enough and saves fuel. For more, the computer switches a valve, and the pressure rises.',
    wear: [
      ['Red oil light', 'stop at once. Too little oil, a clogged strainer or a worn pump.'],
      ['Rattling chain and low pressure', 'sludge in the strainer.'],
    ],
    service: ['Audi’s manual 920243 shows it taken apart. It gives no wear limits.'],
  },
  pickup: {
    name: 'Oil Pickup',
    material: 'Plastic tube, fine mesh',
    what: 'A tube that leads from the oil pump to the deepest place of the pan.',
    purpose: 'The pump draws all of the oil through it. A mesh at its mouth holds back larger dirt.',
    note: 'Its mouth must always be below the oil. Audi therefore raised the amount of oil between the two marks in this version.',
    wear: [
      ['Low pressure at high speed', 'sludge in the mesh.'],
      ['Foam in the oil', 'a crack in the tube lets in air.'],
    ],
  },
  pressurevalve: {
    name: 'Oil Pressure Valve N428',
    material: 'Solenoid valve',
    what: 'A small valve near the front of the upper pan. Its exact place in this model is an estimate.',
    purpose:
      'It leads oil to the control piston of the pump, and so switches between the low and the high pressure level.',
    note: 'The computer uses the low level at light load to save fuel, and the high one for power.',
    wear: [
      ['Oil pressure always high', 'valve without current or stuck.'],
      ['Fault code for the oil pressure', 'dirt in the valve or a broken wire.'],
    ],
    service: ['On the sister engine it comes off before the lower timing cover.'],
  },
  bracket: {
    name: 'Auxiliaries Bracket',
    material: 'Die-cast aluminum',
    what: 'A strong bracket on the intake side with many channels inside.',
    purpose:
      'It carries the oil filter, the oil cooler and the belt tensioner. Oil from the pump passes through it to the filter and back to the block.',
    note: 'Three electrical parts screw into it: the switches F22 and F378 for the oil pressure, and the valve N522 for the piston jets.',
    wear: [
      ['Oil on the side of the block', 'the seal under the bracket leaks.'],
      ['Oil light at idle', 'a switch or its plug is faulty. Measure the pressure first.'],
    ],
    service: ['F378 switches at 0.5 to 0.8 bar, F22 at 2.3 to 3.0 bar (920243).'],
  },
  oilfilter: {
    name: 'Oil Filter',
    material: 'Steel can with folded paper',
    what: 'A black can on top of the bracket, with a hexagon for the wrench.',
    purpose:
      'All oil passes through its paper before it reaches the bearings. A valve keeps the oil in the channels while the engine rests.',
    note: 'You change it from above. As it comes loose, a drain opens and the oil runs back into the pan, so nothing spills.',
    wear: [
      ['Oil at the edge of the can', 'old seal left behind, or filter not tight.'],
      ['Rattle after each start', 'the valve in the filter leaks.'],
    ],
    service: ['Change it with every oil change.'],
  },
  oilcooler: {
    name: 'Oil Cooler',
    material: 'Stacked aluminum plates',
    what: 'A block of thin plates on the bracket. Oil and coolant flow between them in turn.',
    purpose:
      'It takes heat out of the oil at high load. After a cold start, the rotary valves send coolant to it only once the engine is warm.',
    note: 'Oil and coolant never meet, although less than a millimeter of metal lies between them.',
    wear: [
      ['Oil in the coolant', 'a plate has cracked.'],
      ['Coolant drips from the bracket', 'aged seals.'],
    ],
  },
} satisfies Partial<AudiText['parts']>;
