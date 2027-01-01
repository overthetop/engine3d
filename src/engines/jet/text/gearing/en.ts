import type { JetText } from '../../catalog';

export const gearing = {
  radialshaft: {
    name: 'Radial Drive Shaft',
    material: 'Hardened steel',
    what: 'A thin shaft with a bevel gear at each end. It runs from the core outward through a hollow strut.',
    purpose:
      'It brings power from the core to the gearboxes. For the start it works the other way round, and the starter turns the core through it.',
    note: 'It turns faster than anything else in the engine. In a car, a belt at the crankshaft has this duty.',
    wear: [
      ['The core does not turn at the start', 'a sheared shaft, or a broken starter.'],
      ['Steel flakes in the oil', 'pitted teeth on the bevel gears.'],
    ],
  },
  tgb: {
    name: 'Transfer Gearbox',
    material: 'Cast aluminum',
    what: 'A small housing on the side of the frame, at the outer end of the radial shaft.',
    purpose:
      'Two bevel gears inside turn the motion by a right angle, from the radial shaft to a shaft that runs forward.',
    note: 'It allows the large gearbox to sit on the fan case, where the air is cool and every unit is easy to reach.',
    wear: [
      ['Oil at the joint', 'a worn sealing ring.'],
      ['Chips on its detector', 'wear of the bevel gears.'],
    ],
  },
  horizontalshaft: {
    name: 'Horizontal Drive Shaft',
    material: 'Hardened steel',
    what: 'The short shaft between the two gearboxes, with a bevel gear at its rear.',
    purpose:
      'It carries the power of the core forward into the accessory gearbox. Splines let it move a little as the case bends.',
    note: 'It sits in a tube with oil and is never seen from outside. Remove the transfer gearbox to reach it.',
    wear: [
      ['Play between the gearboxes', 'worn splines.'],
      ['Hum that changes with the core speed', 'a damaged bevel gear.'],
    ],
  },
  gearbox: {
    name: 'Accessory Gearbox',
    material: 'Cast aluminum',
    what: 'A curved housing on the left side of the fan case, with flanges on both faces.',
    purpose:
      'It drives all the units that the engine and the aircraft need: generator, pumps and the small alternator. Each can be changed by itself.',
    note: 'Everything here is driven by gears in an oil mist. The belts of a car engine would not last at these speeds.',
    wear: [
      ['Oil dripping from the lowest point', 'a worn seal where a unit is bolted on.'],
      ['Chips on the detector', 'a worn gear or bearing. Find the source first.'],
    ],
    service: [
      'FAA AD 2022-02-03: affected gearboxes had to be replaced by ones with a dynamic oil seal by December 31, 2024, or at an earlier shop visit.',
    ],
  },
  geartrain: {
    name: 'Accessory Gear Train',
    material: 'Hardened steel',
    what: 'Seven spur gears side by side in the gearbox, each in its own bearings.',
    purpose: 'They pass the motion on from gear to gear and give every unit the speed it needs.',
    note: 'The number of teeth sets the speed. The large gear turns the hydraulic pump slowly, the small one turns the alternator very fast.',
    wear: [
      ['Steel flakes in the oil', 'pitted teeth.'],
      ['One unit stands still while the others run', 'a sheared shaft.'],
    ],
    service: [
      'EASA certificate E.004: for one turn of the core, the generator drive makes 0.565 turns and the hydraulic pump drive 0.256. The teeth of the model follow these ratios.',
      'FAA AD 2015-18-04: on engines with the listed gearshafts of 73 and 41 teeth, check the chip detectors every 500 flight hours. If gearshaft material is found, remove the shaft within 75 flight hours.',
    ],
  },
  crankcover: {
    name: 'Hand-Cranking Pad Cover',
    material: 'Aluminum, rubber ring',
    what: 'A small cover with its own seal on the face of the gearbox.',
    purpose:
      'Under it, a mechanic can turn the core slowly by hand. That brings each blade past the borescope, one by one.',
    note: 'A small part with a big effect: without the cover, or with a bad seal, the engine loses all its oil in flight.',
    wear: [
      ['Oil around the cover', 'a damaged ring, or loose bolts.'],
      ['Oil level falls fast after an inspection', 'the cover was not refitted correctly.'],
    ],
    service: [
      'FAA AD 2022-02-03: after every refitting, a second person must check the cover. The FAA counted 42 events with total loss of oil.',
    ],
  },
  chipdetectors: {
    name: 'Magnetic Chip Detectors',
    material: 'Steel, magnet',
    what: 'Small plugs with a magnet, screwed into the gearbox where the oil comes back.',
    purpose:
      'The magnet catches steel flakes from gears and bearings. So a mechanic sees the wear long before something breaks.',
    note: 'Each oil path has its own plug. The place where flakes appear tells which bearing or gear is wearing.',
    wear: [
      ['Fine gray paste', 'normal wear. Clean it and note it down.'],
      ['Flakes or slivers', 'a gear or bearing is breaking up.'],
    ],
    service: ['FAA AD 2015-18-04: on affected engines, check the detectors of both gearboxes every 500 flight hours.'],
  },
  lubeunit: {
    name: 'Lubrication Unit',
    material: 'Aluminum, steel gears',
    what: 'A block of several pumps on one shaft, with a filter.',
    purpose:
      'One pump sends the oil to bearings and gears. The others suck it back from there, hot and full of air, and return it to the tank.',
    note: 'It needs more return pumps than supply pumps, because foam takes up more room than oil. A car engine lets its oil simply drip back.',
    wear: [
      ['Low oil pressure at all speeds', 'a worn pump, or a leak before the bearings.'],
      ['Filter warning', 'carbon from a hot bearing chamber.'],
    ],
    service: [
      'EASA certificate E.004: the oil pressure must be at least 90 kPa (13 psi). Less is allowed for no more than 10 seconds.',
    ],
  },
  oiltank: {
    name: 'Oil Tank',
    material: 'Steel',
    what: 'A tank on the right side of the fan case, with a filler cap and a sight glass.',
    purpose: 'It holds the oil supply of the engine. Inside, the oil that comes back is separated from its air.',
    note: 'The oil never touches burning fuel, so it stays clean for a very long time. It is topped up, not changed as in a car.',
    wear: [
      ['Level falls quickly', 'a leaking seal at one of the bearings.'],
      ['Oil smells of fuel', 'a leak in the heat exchanger.'],
    ],
    service: [
      'EASA certificate E.004: the oil may reach 140 °C, and up to 155 °C for 45 minutes. Before the start it must be warmer than −40 °C (type II) or −54 °C (type I).',
      'EASA certificate E.004: use only oils approved in CFM service bulletin 79-0001.',
    ],
  },
  oilcooler: {
    name: 'Oil-to-Fuel Heat Exchanger',
    material: 'Aluminum, steel tubes',
    what: 'A short cylinder beside the fuel pump, full of thin tubes.',
    purpose:
      'Oil and fuel flow past each other, divided by thin walls. The fuel cools the oil, and the oil warms the fuel.',
    note: 'One unit solves two problems. The fuel takes the heat back into the engine, and ice in cold fuel melts.',
    wear: [
      ['Fuel in the oil', 'a cracked tube. Do not run the engine.'],
      ['High oil temperature', 'tubes clogged by carbon.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
