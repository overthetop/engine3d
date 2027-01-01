import type { SubmarineText } from '../../catalog';

export const fluids = {
  oilpump: {
    name: 'Lubricating Oil Pump',
    material: 'Cast iron, steel gears',
    what: 'A strong gear pump in the middle of the accessory cover.',
    purpose: 'It draws oil from the pan and presses it through strainer and cooler to all bearings and pistons.',
    note: 'The oil does two jobs. It lubricates the bearings, and it also cools the twenty pistons.',
    wear: [
      ['Pressure falls when hot', 'a worn pump or worn bearings.'],
      ['Pump screams', 'it draws air.'],
    ],
    service: ['Engineman 3 (1957): the pump is driven from the flexible gear, through a shaft and an internal gear.'],
  },
  strainer: {
    name: 'Oil Strainer',
    material: 'Steel, fine screen',
    what: 'A tall round housing beside the accessory cover, between the pump and the engine.',
    purpose: 'Its screen catches metal and carbon before they can reach the bearings and pistons.',
    note: 'It is also the best witness of the engine: whatever breaks inside shows up here first.',
    wear: [
      ['Pressure drop rises within minutes', 'a bearing or piston is failing. Stop at once.'],
      ['Pressure drop rises over hours', 'normal dirt. Clean it.'],
    ],
    service: [
      'Coast Guard report 1978: a failed bearing clogs the strainer within one to three minutes.',
      'Coast Guard report 1978: look for metal at every cleaning, and never run with a torn screen.',
    ],
  },
  lowerheader: {
    name: 'Lower Oil Header',
    material: 'Steel and copper tube',
    what: 'A long pipe beside the lower crankshaft, with a branch to every main bearing.',
    purpose:
      'Oil enters at the control end, feeds the lower bearings, and climbs at the other end to the upper header.',
    note: 'The upper crankshaft gets its oil only after the lower one. Watch the pressure at the far end.',
    wear: [
      ['One bearing runs hot', 'a blocked branch.'],
      ['Low pressure everywhere', 'a broken branch pipe.'],
    ],
    service: [
      'Engineman 3 (1957) shows this path: inlet near the accessory drive, lower header, vertical pipe at the blower end, upper header.',
    ],
  },
  upperheader: {
    name: 'Upper Oil Header',
    material: 'Steel and copper tube',
    what: 'A long pipe beside the upper crankshaft, with a branch over every main bearing.',
    purpose:
      'It feeds the upper bearings. From there the oil flows through the crankshaft and the rods into the upper pistons.',
    note: 'All of this oil falls back through the engine, past the cylinders, until it reaches the pan, over 2 m below.',
    wear: [
      ['Upper bearings fail first', 'low pressure at the end of this pipe.'],
      ['Oil spray under a lid', 'a cracked branch.'],
    ],
    service: ['Engineman 3 (1957): oil from the upper pistons drains into the space around the upper crankshaft.'],
  },
  freshpump: {
    name: 'Fresh Water Pump',
    material: 'Cast iron',
    what: 'A centrifugal pump at the foot of the control end, on the right, driven by its own gear.',
    purpose: 'It drives clean water around a closed circuit through the engine and a cooler.',
    note: 'Two circuits keep salt away from the engine. The fresh water never leaves the boat.',
    wear: [
      ['Water drips from the shaft', 'a worn seal.'],
      ['Engine gets hot at full load', 'a corroded wheel or air in the water.'],
    ],
    service: ['Engineman 3 (1957): both water pumps mesh directly with the flexible gear and sit on opposite sides.'],
  },
  seapump: {
    name: 'Sea Water Pump',
    material: 'Bronze',
    what: 'The twin of the fresh water pump on the left side, made of bronze.',
    purpose: 'It draws sea water from outside and presses it through the coolers for water and oil.',
    note: 'Salt water eats iron. Bronze lasts longer, and blocks of zinc in the circuit dissolve in its place.',
    wear: [
      ['Weak stream at the outlet', 'weed in the sea strainer.'],
      ['Green crust on the casing', 'a leaking seal.'],
    ],
  },
  waterheader: {
    name: 'Water Outlet Header',
    material: 'Steel and copper tube',
    what: 'A pipe along the left side, with a branch from every cylinder.',
    purpose: 'It collects the hot water from the liners and leads it out to the cooler.',
    note: 'It is the last passage in the engine. The hottest water flows here, and its temperature tells the most.',
    wear: [
      ['One branch is cooler than the others', 'a blocked jacket.'],
      ['Bubbles in the water', 'gas from a cracked liner.'],
    ],
    service: [
      'Engineman 3 (1957): in this engine the header is the last passage the water flows through, not the first.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
