import type { ShipText } from '../../catalog';

export const running = {
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel',
    what: 'Forged rods between the crankpins and the crossheads, with a wide bearing seat at either end.',
    purpose: 'They pass the force of the pistons to the cranks and turn the straight movement into a circle.',
    note: 'A rod never touches the cylinder. Only the crosshead moves straight, and the rod swings below it.',
    wear: [
      ['Knock at every turn', 'a worn crankpin bearing.'],
      ['Bearing edge sticks out', 'the shell has moved.'],
    ],
  },
  bigends: {
    name: 'Crankpin Bearing Caps',
    material: 'Forged steel, bearing metal',
    what: 'The lower halves of the large bearings around the crankpins, each with four long studs.',
    purpose: 'They keep the rod on the crank when the piston is pulled up, and hold the lower shell.',
    note: 'The gas always pushes the rod onto the crank, so the cap carries little. The upper shell wears first.',
    wear: [
      ['White metal on the crankcase floor', 'a damaged shell.'],
      ['One nut is loose', 'check all studs of the cap.'],
    ],
    service: [
      'Service letter SL2013-572: the eyebolt for lifting the cap must touch it all around. Check its thread before every use.',
      'Service letter SL09-509: guiding life 96,000 hours. Do not open it without a reason.',
    ],
  },
  xbearings: {
    name: 'Crosshead Bearing Caps',
    material: 'Forged steel, bearing metal',
    what: 'Caps over the crosshead pins, in one piece, with a wide gap for the foot of the piston rod.',
    purpose: 'They hold the rod on the crosshead pin when the piston is braked at the top.',
    note: 'This bearing only swings to and fro, so its oil film is thin. The lower half is therefore as wide as possible.',
    wear: [
      ['Dull gray, rough surface', 'water in the oil.'],
      ['Torn bearing metal', 'too little oil at the start.'],
    ],
    service: [
      'Service letter SL09-509: guiding life 64,000 hours. Check the clearance once a year.',
      'Project guide S50MC-C8: alarm at 0.2 % water in the oil. At 0.35 % the surface of the bearing starts to suffer.',
    ],
  },
  crossheads: {
    name: 'Crosshead Pins',
    material: 'Forged steel, polished',
    what: 'Thick polished pins where the piston rod ends and the connecting rod begins, one for each cylinder.',
    purpose:
      'They join the straight movement above with the swinging one below, and pass on the full force of the gas.',
    note: 'A car engine has the same joint inside the piston. Outside the cylinder it stays cool and clean.',
    wear: [
      ['Scratches along the pin', 'dirt in the oil.'],
      ['Warm after running', 'poor lubrication.'],
    ],
    service: [
      'Service letter SL12-552: inspect crosshead and crankpin bearings at every third piston overhaul if their wear is not monitored.',
    ],
  },
  shoes: {
    name: 'Guide Shoes',
    material: 'Cast steel with white metal',
    what: 'Two thick plates on the ends of every crosshead pin, lined with white metal on the sliding faces.',
    purpose: 'They slide up and down in the guides of the frame box and take the sideways push of the slanted rod.',
    note: 'In a car engine the piston skirt does this work and rubs the cylinder. Here the liner is spared.',
    wear: [
      ['Worn metal on one side', 'a crosshead out of line.'],
      ['Sensors report that one shoe sits lower', 'a worn bearing below it.'],
    ],
    service: [
      'Project guide S50MC-C8: two sensors per cylinder watch the lowest position of the shoes and so the wear of the bearings.',
    ],
  },
  telescopes: {
    name: 'Telescopic Oil Pipes',
    material: 'Steel, bronze sleeve',
    what: 'Two pipes per cylinder that slide into each other. One hangs from the frame, the other moves with the crosshead.',
    purpose: 'They bring oil to the moving crosshead, which shares it out to its bearing, the crankpin and the piston.',
    note: 'No hose could stretch two meters 127 times a minute. Here one pipe slides inside the other.',
    wear: [
      ['Warm piston oil on one cylinder', 'a worn sleeve that leaks.'],
      ['Scratches along the pipe', 'dirt in the oil.'],
    ],
  },
  pistonrods: {
    name: 'Piston Rods',
    material: 'Forged steel, hardened surface',
    what: 'Smooth steel rods between the pistons and the crossheads, held on the pins by four screws each.',
    purpose: 'They carry the force of the gas down through the stuffing box, and oil flows through their hollow core.',
    note: 'The rod moves only straight up and down, so a tight seal around it is possible.',
    wear: [
      ['Scratches along the rod', 'hard dirt in the stuffing box.'],
      ['Black oil on the rod', 'worn rings in the stuffing box.'],
    ],
    service: [
      'Project guide S50MC-C8: the rod is 195 mm thick. A spare piston with its rod weighs 930 kg and is 2,855 mm long.',
      'For lifting with tools and stuffing box, the guide states 975 kg.',
    ],
  },
  coolpipes: {
    name: 'Cooling Oil Pipes',
    material: 'Steel',
    what: 'Thin pipes inside the hollow piston rods, fixed at the top with a flange.',
    purpose: 'Oil rises inside the pipe to the hot piston crown and flows back down in the gap around it.',
    note: 'Large engines once used water to cool pistons. A leak into the oil was then a serious danger.',
    wear: [
      ['Piston oil is too hot', 'a cracked pipe lets oil take the short way.'],
      ['Rattle in the rod', 'a loose pipe.'],
    ],
  },
  pistons: {
    name: 'Piston Crowns',
    material: 'Heat-resistant steel, chromed grooves',
    what: 'The upper parts of the pistons: steel crowns with four ring grooves, chambers for oil below.',
    purpose: 'They take the heat and pressure of the fire, while oil sprayed from below keeps the metal from burning.',
    note: 'A high edge above the first ring keeps the fire away from it. That gave this engine long service times.',
    wear: [
      ['Hollows burned into the top', 'bad fuel valves.'],
      ['Oil in the crankcase smells burnt', 'a cracked crown.'],
    ],
    service: [
      'Service letter SL09-509: overhaul every 16,000 hours, pressure test at every second one. Guiding life 60,000 hours. Welding up is allowed twice.',
    ],
  },
  skirts: {
    name: 'Piston Skirts',
    material: 'Cast iron with a bronze band',
    what: 'Short rings of cast iron, screwed to the crowns from below, with a band of bronze around them.',
    purpose: 'They guide the piston in the liner. New liners touch the soft bronze first and wear in gently.',
    note: 'They are very short, because the crosshead already takes the side forces. In a car engine the skirt must be long.',
    wear: [
      ['Bronze worn away', 'the crosshead is out of line.'],
      ['Scratches on one side', 'a cylinder with too little oil.'],
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Cast iron with a coating',
    what: 'Four rings in the grooves of every piston. The top one has a special gas-tight joint, the others slanted cuts.',
    purpose: 'They seal the fire from the scavenge space and press the cylinder oil into a thin film on the liner.',
    note: 'The top ring lets a little gas through small grooves, so that the load is shared with the rings below.',
    wear: [
      ['Black marks across a ring', 'hot gas blows past it.'],
      ['Broken or stuck ring', 'too much or too little cylinder oil.'],
    ],
    service: [
      'Service letter SL09-509: renew them every 16,000 hours, together with the piston overhaul.',
      'Service letter SL09-509: the intervals apply to pistons with a high edge above the first ring.',
    ],
  },
  stuffing: {
    name: 'Stuffing Box Housings',
    material: 'Cast iron, in two halves',
    what: 'Round housings in the floor between cylinder and crankcase, one around every piston rod.',
    purpose:
      'They separate the dirty scavenge space from the clean oil of the crankcase, although the rod moves through them.',
    note: 'This barrier is the reason why the engine can burn cheap heavy fuel without spoiling its oil.',
    wear: [
      ['A lot of oil from the drain pipe', 'worn scraper rings.'],
      ['Air blows into the crankcase', 'worn sealing rings.'],
    ],
    service: ['Service letter SL09-509: check it every 16,000 hours, when the piston is pulled.'],
  },
  stuffrings: {
    name: 'Stuffing Box Rings',
    material: 'Bronze, steel lamellas',
    what: 'Sets of ring segments inside the housing, held against the rod by springs around them.',
    purpose: 'The upper ones scrape off sludge, the middle ones seal the air, and the lower ones scrape oil back down.',
    note: 'The rings are cut into pieces, so they can be changed around a rod that stays in place.',
    wear: [
      ['Scratched rod', 'sludge between the segments.'],
      ['Segments touch each other', 'the ring is worn out.'],
    ],
    service: [
      'Service letter SL09-509: renew the lamellas every 32,000 hours.',
      'Service letter SL2016-624: the top scraper ring can be changed from the crankcase. The straight type without grooves drains less oil.',
    ],
  },
} satisfies Partial<ShipText['parts']>;
