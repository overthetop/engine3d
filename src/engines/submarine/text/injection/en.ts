import type { SubmarineText } from '../../catalog';

export const injection = {
  fuelpump: {
    name: 'Fuel Supply Pump',
    material: 'Cast iron, steel gears',
    what: 'A small gear pump on the accessory cover, with its own two gears behind it.',
    purpose: 'It lifts fuel from the tank and presses it through the filter to the injection pumps.',
    note: 'Surface ships burn fuel from tanks that empty. A submarine fills its tanks with sea water from below, so filters matter more.',
    wear: [
      ['Engine dies under load', 'too little fuel, often a suction leak.'],
      ['Drips at the shaft', 'a worn seal.'],
    ],
    service: ['Engineman 3 (1957): the pump is driven from the flexible gear through an idler gear.'],
  },
  fuelfilter: {
    name: 'Twin Fuel Filter',
    material: 'Steel, filter cloth',
    what: 'Two small round housings side by side on the front cover.',
    purpose: 'They hold back dirt and water, which would ruin the fine surfaces of pumps and nozzles.',
    note: 'A lever switches from one side to the other. The crew can clean a filter while the engine keeps running.',
    wear: [
      ['Fuel pressure falls', 'a clogged element. Switch over.'],
      ['Water in the glass', 'salt water from the tank.'],
    ],
  },
  camshafts: {
    name: 'Camshafts',
    material: 'Case-hardened alloy steel, hollow',
    what: 'Two long shafts in the upper crankcase, left and right of the crankshaft. Each has one cam per cylinder.',
    purpose: 'The cams press down on the tappets and work the injection pumps. There are no valves to open.',
    note: 'They turn as fast as the crankshaft. In a four-stroke engine they would turn at half speed.',
    wear: [
      ['One cylinder gets weaker', 'a worn cam or roller.'],
      ['Timing differs from left to right', 'a stretched chain.'],
    ],
    service: [
      'Engineman 3 (1957): the shafts are made in sections. Marks on the flanges show which ones belong together, and fitted bolts join them.',
    ],
  },
  chain: {
    name: 'Timing Chain and Sprockets',
    material: 'Alloy steel',
    what: 'A double roller chain at the control end, behind the front cover.',
    purpose: 'It carries the rotation of the upper crankshaft to both camshafts, without any slip.',
    note: 'It drives only the injection. A broken chain stops the engine, but no piston can hit a valve.',
    wear: [
      ['Rattle behind the front cover', 'a loose chain.'],
      ['Late injection', 'a stretched chain.'],
    ],
    service: [
      'Engineman 3 (1957): the chain runs over the crankshaft sprocket, under two timing sprockets, over both camshaft sprockets, and under the tightener.',
    ],
  },
  tightener: {
    name: 'Chain Tightener and Timing Lever',
    material: 'Forged steel',
    what: 'Three small sprockets. Two sit on a movable lever, and one below tightens the chain.',
    purpose: 'Moving the lever shifts both camshafts against the crankshaft, and so sets the start of injection.',
    note: 'One lever sets twenty pumps at once. Shims under each pump then correct the small differences.',
    wear: [
      ['Chain jumps', 'a seized tightener.'],
      ['Timing wanders', 'a loose lock nut on the lever.'],
    ],
    service: [
      'Engineman 3 (1957): the lever sets the timing of both camshafts, and the tightener keeps the right slack in the chain.',
    ],
  },
  tappets: {
    name: 'Pump Tappets',
    material: 'Steel, hardened rollers',
    what: 'Twenty housings that pass through the deck below the camshafts, each with a roller and a push rod.',
    purpose: 'The roller follows the cam. The push rod hands its stroke down to the plunger of the injection pump.',
    note: 'They also cross the air space, so their seals must hold back both oil and air.',
    wear: [
      ['Oil on the outside in the air space', 'a leaking seal ring.'],
      ['Ticking at one cylinder', 'a flat spot on the roller.'],
    ],
    service: [
      'Coast Guard report 1978: oil on the housings in the air space shows a leak. Older engines can be given a rubber ring there.',
    ],
  },
  pumps: {
    name: 'Injection Pumps',
    material: 'Steel, lapped plungers',
    what: 'Twenty small high-pressure pumps in the injection space, two for each cylinder.',
    purpose: 'Each presses an exact drop of fuel through a short pipe into its nozzle.',
    note: 'Two pumps per cylinder fire at the same moment from both sides. If one fails, the cylinder still works.',
    wear: [
      ['Fuel leaks along the rack', 'a worn plunger or a damaged lapped face.'],
      ['One cylinder stays cold', 'a stuck plunger or delivery valve.'],
    ],
    service: [
      'Coast Guard report 1978: take out one or two pumps and look at plunger edge, port holes, rack teeth and delivery valve. They show the state of all.',
    ],
  },
  racks: {
    name: 'Fuel Control Rods',
    material: 'Steel',
    what: 'Two long rods beside the pumps, joined at the front by a shaft across the engine.',
    purpose: 'They turn all the plungers together and set how much fuel each stroke delivers.',
    note: 'Every pump has its own collar on the rod, so the cylinders can be balanced one by one.',
    wear: [
      ['Speed hunts', 'rods that stick or have play.'],
      ['Uneven exhaust temperatures', 'a collar out of adjustment.'],
    ],
    service: ['Coast Guard report 1978: a rack position beyond its normal curve means that the engine is overloaded.'],
  },
  pipes: {
    name: 'Injection Pipes',
    material: 'Thick-walled steel',
    what: 'Short bent pipes from each pump to its nozzle.',
    purpose: 'They carry the fuel at high pressure, without swelling or giving way.',
    note: 'All have the same length. A longer pipe would delay its nozzle, and the cylinder would burn unevenly.',
    wear: [
      ['Fine fuel mist', 'a crack at the sleeve of the nozzle end.'],
      ['Nut keeps dripping', 'a damaged cone. Tightening it more does not help.'],
    ],
    service: [
      'Coast Guard report 1978: use two wrenches, one on the nozzle fitting and one on the nut, or the gasket suffers.',
    ],
  },
  fuelrail: {
    name: 'Fuel Supply Pipes',
    material: 'Copper',
    what: 'A thin pipe along each row of pumps, joined at the front.',
    purpose: 'They keep all twenty pumps filled with filtered fuel at low pressure.',
    note: 'The ring form feeds every pump from both ends, so that the last one gets as much as the first.',
    wear: [
      ['Engine misses after filter service', 'air in the pipe.'],
      ['Smell of fuel', 'a loose union.'],
    ],
  },
  injectors: {
    name: 'Fuel Nozzles',
    material: 'Hardened steel',
    what: 'Two nozzles per cylinder, facing each other across the middle of the liner.',
    purpose: 'They turn the fuel into fine mist between the two piston crowns, just as these come closest.',
    note: 'In most diesels a single nozzle sprays from above. These two spray sideways and meet in the middle.',
    wear: [
      ['Black smoke', 'a dripping or worn nozzle.'],
      ['Fuel at the nozzle nut', 'a failed copper gasket.'],
    ],
    service: [
      'Coast Guard report 1978: fit a freshly annealed gasket and tighten it in one sweep. If it leaks while running, more tightening makes it worse.',
      'Coast Guard report 1978: the small drain fitting needs only a snug turn. Its thread strips easily.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
