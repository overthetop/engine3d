import type { ShipText } from '../../catalog';

export const cylinder = {
  liners: {
    name: 'Cylinder Liners',
    material: 'Alloyed cast iron',
    what: 'Six tall tubes in which the pistons run, with a ring of slanted ports near the lower end.',
    purpose: 'They guide the piston rings and let fresh air in through the ports as soon as the piston uncovers them.',
    note: 'The ports are slanted, so the air spins as it rises. That cleans the cylinder and later mixes the fuel.',
    wear: [
      ['Dull spots with deep scratches', 'scuffing. Raise the oil feed at once.'],
      ['Ridge at the top', 'normal wear. Measure it at every overhaul.'],
    ],
    service: [
      'Service letter SL09-509: overhaul every 16,000 hours, guiding life 60,000 hours.',
      'Service letter SL2012-566: check with a feeler gauge that the lifting tool touches the liner all around.',
      'Project guide S50MC-C8: a liner with its cooling jacket weighs 1,818 kg and is 2,185 mm long.',
    ],
  },
  cooljackets: {
    name: 'Cooling Jackets',
    material: 'Cast iron',
    what: 'Short jackets around the upper ends of the liners, sealed with rubber rings above and below.',
    purpose: 'Water flows through the narrow gap and cools only the hottest part of the liner, close to the fire.',
    note: 'The lower part stays dry on purpose: a liner that is too cold would let acid from the fuel eat it.',
    wear: [
      ['Water runs from the small hole', 'a leaking rubber ring.'],
      ['Gas bubbles in the cooling water', 'a cracked liner or cover.'],
    ],
    service: [
      'Service letter SL2025-778: before work on a liner, close off water and starting air with at least two barriers. A lock alone does not count.',
    ],
  },
  pcrings: {
    name: 'Piston Cleaning Rings',
    material: 'Heat-resistant steel',
    what: 'A thin ring in the top of each liner, a little narrower than the cylinder itself.',
    purpose: 'It scrapes hard deposits off the edge of the piston crown before they can rub the oil off the liner.',
    note: 'It looks like a worn step, but it belongs there. The piston rings never reach it.',
    wear: [
      ['Shiny marks on the liner', 'deposits on the crown.'],
      ['Ring sits loose', 'check its groove.'],
    ],
    service: [
      'Service letter SL2016-620: the ring stays with its liner for life. Mark it, and put it back in exactly the same position.',
    ],
  },
  covers: {
    name: 'Cylinder Covers',
    material: 'Forged steel',
    what: 'Thick steel discs that close the cylinders at the top, with openings for five valves each.',
    purpose:
      'They hold the pressure of the fire and carry exhaust valve, fuel valves, starting valve and indicator cock.',
    note: 'The combustion space is turned into the cover, so the joint to the liner sits low, away from the flame.',
    wear: [
      ['Gas hisses at the joint', 'a damaged sealing ring.'],
      ['Burned grooves beside a fuel valve', 'worn nozzles.'],
    ],
    service: [
      'Service letter SL09-509: guiding life 96,000 hours. Burned grooves may be welded up two or three times.',
      'Project guide S50MC-C8: with its valves a cover weighs 1,196 kg, and 1,700 kg with the lifting tools.',
    ],
  },
  coverstuds: {
    name: 'Cover Studs',
    material: 'High-tensile steel',
    what: 'Eight long studs around every cylinder, which stand in the cylinder frame and end above the cover.',
    purpose: 'They press cover, liner and cylinder frame together against the full pressure of the fire.',
    note: 'Hydraulic tools stretch all eight at once, then the nuts are turned by hand. No wrench could do this evenly.',
    wear: [
      ['Gas leaks on one side', 'uneven tension.'],
      ['Nut cannot be turned after stretching', 'dirt or rust on the thread. Keep the caps on.'],
    ],
  },
  indicators: {
    name: 'Indicator Cocks',
    material: 'Steel, brass',
    what: 'Small valves in the covers with a screw thread, on the exhaust side of every cylinder.',
    purpose: 'Here the crew measures the pressure during a full turn, and blows out the cylinders before every start.',
    note: 'The curve it shows is the best picture of a cylinder’s health: pressure, timing and leaks at one glance.',
    wear: [
      ['Cock leaks gas', 'a burned seat.'],
      ['Water sprays out before the start', 'a leak in the cylinder. Do not start.'],
    ],
    service: [
      'Service letter SL09-509: overhaul every 12,000 hours.',
      'Service letter SL2018-658: after taking one off, always fit new seals.',
    ],
  },
  waterin: {
    name: 'Cooling Water Inlet',
    material: 'Steel',
    what: 'The water main along the exhaust side, with a valve and a branch to every cooling jacket.',
    purpose: 'It brings fresh water to the cylinders and can shut off a single one for repairs.',
    note: 'The water flows upward through jacket, cover and exhaust valve, so that air bubbles leave by themselves.',
    wear: [
      ['One cylinder gets too hot', 'its valve is partly closed.'],
      ['Water level in the tank falls', 'a leak at a jacket.'],
    ],
    service: [
      'Project guide S50MC-C8: 83 m³ of water per hour at full power. The engine itself holds 550 kg of water.',
    ],
  },
  waterout: {
    name: 'Cooling Water Outlet',
    material: 'Steel',
    what: 'The upper water main, with a compensator, a valve and a thermometer for every cylinder.',
    purpose: 'It collects the hot water from the exhaust valves and leads it back to the cooler and the pumps.',
    note: 'The outlets show how hard each cylinder works. They should all have nearly the same temperature.',
    wear: [
      ['One branch is hotter than the others', 'low water flow or an overloaded cylinder.'],
      ['Pressure swings', 'gas or air in the water.'],
    ],
  },
  lubricators: {
    name: 'Cylinder Lubricators',
    material: 'Steel, electronically controlled',
    what: 'Small boxes beside the cylinders, each with a pump and thin pipes to points all around the liner.',
    purpose: 'They push a little fresh oil between the piston rings at just the right moment.',
    note: 'This oil burns with the fuel and never returns. Its lime also makes the acid from the sulfur harmless.',
    wear: [
      ['Dry, rough liner', 'a blocked pipe or too low a feed.'],
      ['White deposits on the piston', 'too much oil.'],
    ],
    service: [
      'Project guide S50MC-C8: on average 0.7 g of oil per kWh, one injection every 2 to 20 turns.',
      'Service letter SL09-509: check the accumulators every 8,000 hours, overhaul every 32,000.',
    ],
  },
  lubestation: {
    name: 'Cylinder Oil Pump Station',
    material: 'Steel, two electric motors',
    what: 'A small tank with two electric pumps, a heater and filters on the front of the frame box.',
    purpose: 'It keeps the cylinder oil warm and under pressure, ready for all six lubricators.',
    note: 'One pump runs and the other waits. If the pressure falls, the second one starts by itself.',
    wear: [
      ['Both pumps run', 'a leak or a clogged filter.'],
      ['Oil too thick', 'a failed heater.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
