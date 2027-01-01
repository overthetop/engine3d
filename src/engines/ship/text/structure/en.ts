import type { ShipText } from '../../catalog';

export const structure = {
  frame: {
    name: 'Frame Box',
    material: 'Welded steel plate',
    what: 'The welded box between bedplate and cylinders, with a room for every crank and the guides of the crossheads.',
    purpose: 'It carries the cylinders and takes the sideways push of every crosshead on its guide planes.',
    note: 'It can be low and simple because long tie rods take the firing force. A car engine carries it in the block itself.',
    wear: [
      ['Oil stains along a weld', 'a crack that needs a surveyor.'],
      ['Marks on a guide plane', 'dirt in the oil or a tight guide shoe.'],
    ],
    service: ['Project guide S50MC-C8: the frame box weighs 53.2 t when it is shipped on its own.'],
  },
  bedplate: {
    name: 'Bedplate',
    material: 'Welded steel plate, cast steel bearing supports',
    what: 'The lowest part of the engine: two long girders, joined by a cross girder under every main bearing.',
    purpose: 'It holds the crankshaft in line and passes the weight and the thrust of the propeller to the ship.',
    note: 'Its lower bearing halves are part of the structure, so the crankshaft can only be lifted upward, out of the open bedplate.',
    wear: [
      ['Crankshaft deflection that has changed', 'a worn bearing or loose chocks.'],
      ['Cracks beside a bearing support', 'loose tie rods or bolts.'],
    ],
    service: ['Project guide S50MC-C8: the bedplate weighs 31.7 t.'],
  },
  oilpan: {
    name: 'Oil Pan',
    material: 'Welded steel plate',
    what: 'A flat steel pan under the bedplate, with two round outlets to the oil tank in the ship’s bottom.',
    purpose: 'It catches the oil from all bearings and lets it run down into the tank, where dirt and air settle.',
    note: 'The engine keeps almost no oil in itself. A car engine stores all of it in the pan.',
    wear: [
      ['Oil stands in the pan', 'a blocked strainer in an outlet.'],
      ['White metal flakes in the strainer', 'a bearing is breaking up.'],
    ],
    service: [
      'Project guide S50MC-C8: the oil outlets of the six-cylinder engine are at cylinders 2 and 6.',
      'Service letter SL09-509: clean the bottom tank about every 32,000 hours, usually in dry dock.',
    ],
  },
  holdbolts: {
    name: 'Holding-Down Bolts and Chocks',
    material: 'High-tensile steel, epoxy resin',
    what: 'Two rows of long bolts through the foot of the bedplate, with cast resin chocks between engine and ship.',
    purpose: 'They press the engine onto its seat, and the side and end chocks stop it from moving with the propeller.',
    note: 'The bolts are long and thin on purpose: they stretch like springs, so they stay tight while the ship bends.',
    wear: [
      ['Fretting dust around a chock', 'the bolt has lost its tension.'],
      ['Several loose bolts', 'broken chocks or a bent seating.'],
    ],
    service: ['Service letter SL09-509: retighten once a year. They last as long as the engine.'],
  },
  tierods: {
    name: 'Tie Rods',
    material: 'Forged alloy steel',
    what: 'Fourteen steel rods, over five meters long, that run from the top of the cylinder frame down into the bedplate.',
    purpose:
      'They clamp cylinder frame, frame box and bedplate together, so that the welded parts are never pulled apart.',
    note: 'Cast iron and welds carry pressure well but not pull. The rods keep both under pressure, even at the moment of firing.',
    wear: [
      ['Joint between the housings moves or leaks oil', 'a loose tie rod.'],
      ['One rod much looser than the others', 'a cracked rod or nut.'],
    ],
    service: [
      'Service letter SL09-509: retighten the rods and the bracing screws once a year, with the hydraulic tools.',
    ],
  },
  doors: {
    name: 'Crankcase Doors',
    material: 'Steel plate with rubber seal',
    what: 'One hinged door per cylinder on the operating side, large enough for a person to climb in.',
    purpose:
      'They give access to crank, connecting rod, crosshead and guides, and keep oil and mist inside while the engine runs.',
    note: 'Here the mechanic climbs into the engine. On a car engine, the same job needs the oil pan off.',
    wear: [
      ['Oil runs down below a door', 'a hard or damaged seal.'],
      ['Paint on a door blisters', 'a hot bearing behind it. Stop, and keep the door shut.'],
    ],
    service: ['Service letter SL09-512: all doors must close tightly before the engine is started.'],
  },
  relief: {
    name: 'Relief Valves',
    material: 'Cast iron, steel gauze',
    what: 'Round spring-loaded covers on the exhaust side of the frame box, each with a flame arrester of steel gauze.',
    purpose:
      'If oil mist explodes, they open at a small pressure, let the gas out, and close at once so that no air gets in.',
    note: 'The gauze takes the heat out of the flame, so that nobody beside the engine is burned.',
    wear: [
      ['Oil drips from the gauze', 'a worn sealing ring under the plate.'],
      ['Plate does not move by hand', 'paint or dirt. Clean it at once.'],
    ],
    service: [
      'Service letter SL09-512: never cover the flame arrester, and never paint it. Use type-approved valves only.',
    ],
  },
  chaincase: {
    name: 'Chain Casing',
    material: 'Welded steel plate',
    what: 'The casing at the rear end around the camshaft’s chain wheel, with large covers over the chain drive.',
    purpose:
      'It closes the chain drive, holds in the sprayed oil, and gives access for checking and tightening the chain.',
    note: 'The chain sits beside the flywheel end, where the crankshaft twists the least. That keeps valve timing steady.',
    wear: [
      ['Rattle behind the cover', 'a slack chain or a broken guide bar.'],
      ['Rubber crumbs under the cover', 'worn guide bars.'],
    ],
  },
  forecover: {
    name: 'Front Casing',
    material: 'Welded steel plate',
    what: 'The steel casing at the front end of the crankshaft, with two covers and a round lid over the shaft.',
    purpose: 'It closes the crankcase and surrounds the axial vibration damper on the front end of the shaft.',
    note: 'Where a car engine has belt pulleys, this one has nothing to drive: all pumps stand apart and run on electricity.',
    wear: [
      ['Oil at the round lid', 'a hard seal.'],
      ['Hum that grows with speed', 'damper without oil pressure.'],
    ],
  },
  lubepipe: {
    name: 'Main Lubricating Oil Pipe',
    material: 'Steel',
    what: 'The long pipe on the exhaust side of the bedplate, with a branch to every main bearing.',
    purpose:
      'It brings cooled and filtered oil to the main, thrust and crankpin bearings, the camshaft and the damper.',
    note: 'The pumps are not on the engine. They run before it starts and for a while after it stops.',
    wear: [
      ['Low pressure at all bearings', 'a dirty filter or a worn pump.'],
      ['One branch stays cold', 'it is blocked.'],
    ],
    service: [
      'Project guide S50MC-C8: 205 m³ of oil per hour for the whole engine at full power, and 45 °C after the cooler.',
    ],
  },
  gallery: {
    name: 'Platforms and Ladders',
    material: 'Steel, galvanized grating',
    what: 'Walkways with railings at two levels on the operating side and around the front, joined by steep ladders.',
    purpose:
      'The crew works from here: fuel pumps and covers from the upper one, camshaft and console from the lower one.',
    note: 'The engine is over 9 m tall, so its service places are on two floors. The platform on the exhaust side is left out to show the engine.',
    wear: [
      ['Loose grating', 'missing clips. Fix it before anyone steps on it.'],
      ['Slippery steps', 'an oil leak above.'],
    ],
    service: ['Outline drawing in the project guide: the platforms are 2,990 and 5,110 mm above the crankshaft.'],
  },
  console: {
    name: 'Engine Side Console',
    material: 'Steel cabinet',
    what: 'A cabinet with gauges, buttons, a handwheel and a lever on the lower platform at the front.',
    purpose: 'If the remote control fails, the crew takes over here: start, stop, reverse, and set the speed by hand.',
    note: 'The handwheel works on the fuel pumps without any electronics, so the ship can still reach a port.',
    wear: [
      ['Engine does not follow the handwheel', 'a disconnected or stiff regulating shaft.'],
      ['No reaction to start', 'the lever still gives control to the bridge.'],
    ],
  },
  jacket: {
    name: 'Cylinder Frame',
    material: 'Cast iron or welded steel',
    what: 'The large box on top of the frame that holds six liners, with the camshaft in a box at its side.',
    purpose: 'It carries the cylinders and keeps the fresh air around the ports at the lower end of the liners.',
    note: 'The six cylinders share this space. Oil that drips down collects here, and a fire can start in it.',
    wear: [
      ['Thick black sludge on the floor', 'leaking piston rings. Clean it before it burns.'],
      ['Paint on one side gets hot', 'a fire inside. Slow down and keep the doors closed.'],
    ],
    service: [
      'Service letter SL09-521: nobody may climb into a liner with a bore under 90 cm unless the cylinder cover is off.',
    ],
  },
  camcovers: {
    name: 'Inspection Covers',
    material: 'Steel plate',
    what: 'Rectangular covers over the camshaft and round ones over the scavenge space, one pair for each cylinder.',
    purpose: 'Behind the upper ones you check cams and rollers, and behind the lower ones pistons, rings and ports.',
    note: 'Through the small round opening you can look at the piston rings without taking the engine apart.',
    wear: [
      ['Oil below a cover', 'a damaged seal.'],
      ['Soot at a round cover', 'gas passes the piston rings.'],
    ],
    service: ['Service letter SL09-509: check the cylinders through the scavenge ports at least once a month.'],
  },
} satisfies Partial<ShipText['parts']>;
