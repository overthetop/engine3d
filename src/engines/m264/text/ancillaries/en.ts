import type { M264Text } from '../../catalog';

export const ancillaries = {
  separator: {
    name: 'Oil Separator',
    material: 'Plastic with a maze inside',
    what: 'A flat black box that closes a large opening in the side of the block, below the intake manifold. A valve sits on its face.',
    purpose:
      'Some gas always blows past the pistons. The maze catches the oil mist in it, and the oil runs back to the pan.',
    note: 'The M274 manual names the same place, at the front left of the block. At part load the gas goes to the manifold through the valve.',
    wear: [
      ['High oil consumption with blue smoke', 'a torn valve inside.'],
      ['Whistling and rough idle', 'the box draws in outside air.'],
    ],
  },
  breather: {
    name: 'Vent Hoses',
    material: 'Rubber and plastic',
    what: 'Three hoses for the gas of the crankcase: to the intake manifold, to the oil filler neck, and from the cover to the air pipe.',
    purpose:
      'At part load the vacuum in the manifold draws the gas in. Under boost it takes the other way, to the pipe before the compressor.',
    note: 'A heater in the front hose stops water from freezing in winter. A frozen hose would press the oil out of the seals.',
    wear: [
      ['Oil leaks in several places', 'a blocked hose.'],
      ['Rough idle', 'a hose has slipped off.'],
    ],
    service: [
      'On the M274 the connector of the full-load line breaks when it is removed. Have a new one ready (StarTuned 2021).',
    ],
  },
  purgevalve: {
    name: 'Purge Valve',
    material: 'Solenoid valve in a plastic line',
    what: 'A small magnet valve on the line from the fuel tank to the intake manifold.',
    purpose:
      'Gasoline vapor from the tank collects in a filter with charcoal. The valve lets it flow into the engine, where it burns.',
    note: 'The valve ticks quietly while it works. This is normal and often confused with a fault of the injectors.',
    wear: [
      ['Hard starting after filling up', 'the valve stays open.'],
      ['Fault code for the tank system', 'the valve does not close tightly.'],
    ],
  },
  coolantpump: {
    name: 'Electric Coolant Pump',
    material: 'Aluminum housing, 12-volt motor',
    what: 'A round pump low at the front of the exhaust side. An electric motor turns its wheel, so no belt leads to it.',
    purpose:
      'It moves the coolant from the block through the head to the radiator and back. The computer sets its speed as needed.',
    note: 'On a cold start it can stand still, so the engine warms up sooner. After a fast drive it goes on running and cools the turbocharger.',
    wear: [
      ['Yellow or red coolant warning', 'the pump has failed or its plug is corroded.'],
      ['Engine overheats, but the belt is fine', 'this pump has its own motor, so test its supply.'],
    ],
    service: ['The Mercedes catalog lists part 264 200 03 01 for the 264.920. It replaces 264 200 01 00.'],
  },
  pumpbracket: {
    name: 'Coolant Pump Bracket',
    material: 'Die-cast aluminum',
    what: 'An arm with ribs on the front corner of the block. The coolant pump hangs on it.',
    purpose: 'It holds the pump and the thermostat housing at the right place and keeps their hoses free of strain.',
    note: 'Rubber bushings at the bolts keep the hum of the electric motor out of the block. The catalog lists the arm as 264 203 17 00.',
    wear: [
      ['Humming at idle', 'a worn bushing.'],
      ['Coolant at a hose neck', 'a bent bracket pulls on the hose.'],
    ],
  },
  thermostat: {
    name: 'Thermostat Module',
    material: 'Plastic housing with an electric drive',
    what: 'A black housing with many necks in front of the coolant pump. All large coolant hoses start here.',
    purpose:
      'It keeps the way to the radiator closed until the engine is warm. Then it opens and holds the temperature steady.',
    note: 'On the M274 the computer chooses between about 98 and 108 °C. Warmer oil is thinner, which saves fuel at low load. How this drive works inside is an assumption.',
    wear: [
      ['Engine never gets warm', 'the thermostat stays open.'],
      ['Engine overheats', 'it stays closed.'],
    ],
  },
  coolanthoses: {
    name: 'Front Coolant Hoses',
    material: 'Rubber with a fabric layer',
    what: 'Two thick molded hoses that cross the front of the engine, from the thermostat to the intake side.',
    purpose: 'One brings hot coolant from the cylinder head, the other supplies the pipes to the heater.',
    note: 'They cross because the pump sits on the exhaust side and the outlet of the head on the intake side. Molded bends keep them from kinking.',
    wear: [
      ['Falling coolant level', 'a soft or cracked hose end.'],
      ['Hose stays flat after cooling down', 'the cap of the coolant tank is blocked.'],
    ],
  },
  coolantpipes: {
    name: 'Coolant Pipes',
    material: 'Plastic',
    what: 'Two long pipes below the intake manifold. They lead along the block to the heater at the rear.',
    purpose:
      'They bring hot coolant to the heater of the car and take it back. Plastic pipes are light and do not rust.',
    note: 'Heat makes plastic brittle over the years. The ways of these pipes are an estimate that joins the parts sensibly.',
    wear: [
      ['Coolant under the manifold', 'a brittle pipe or an old seal.'],
      ['Cold cabin', 'air in the pipes.'],
    ],
    service: [
      'Fill the system with a vacuum tool. A bulletin asks for it on other cars with this engine (LI20.00-P-074205).',
    ],
  },
  ribbedbelt: {
    name: 'Ribbed Belt',
    material: 'Rubber with cords',
    what: 'A long flat belt at the front with ribs along its inner side.',
    purpose: 'It drives the compressor of the air conditioning and the alternator from the crankshaft.',
    note: 'The belt bends both ways: its back runs on two smooth rollers. If it breaks, the battery is no longer charged, but the electric coolant pump goes on for a while.',
    wear: [
      ['Squealing when starting', 'a worn belt or a weak tensioner.'],
      ['Cracks across the ribs', 'an old belt.'],
    ],
  },
  tensioner: {
    name: 'Belt Tensioner',
    material: 'Aluminum arm, spring, plastic roller',
    what: 'A roller on a sprung arm, between the alternator and the guide pulley. It presses on the smooth back of the belt.',
    purpose:
      'It keeps the belt tight while the belt gets longer and the load changes. Friction inside stops the arm from swinging.',
    note: 'It sits where the belt is loose, after the alternator. Versions with a 48-volt starter generator need two such rollers, because there the belt also pulls the engine.',
    wear: [
      ['Belt flutters', 'the spring or its damper is tired.'],
      ['Chirping', 'a dry bearing in the roller.'],
    ],
  },
  guidepulley: {
    name: 'Guide Pulley',
    material: 'Plastic on a ball bearing',
    what: 'A smooth roller close to the crankshaft pulley. The back of the belt runs on it.',
    purpose: 'It bends the belt so that it wraps further around the crankshaft pulley. This prevents slipping.',
    note: 'The M274 manual lists one such pulley in its belt drive. It has no spring and never changes its place.',
    wear: [
      ['Whirring from the front', 'a worn bearing.'],
      ['Belt runs to the side', 'the roller is tilted.'],
    ],
  },
  accessorybracket: {
    name: 'Accessory Bracket',
    material: 'Die-cast aluminum',
    what: 'A plate with ribs on the front corner of the intake side. Alternator, compressor and both rollers are bolted to it.',
    purpose: 'It holds all belt-driven parts in exactly one plane and leads the pull of the belt into the block.',
    note: 'One casting instead of several small brackets keeps the tolerances low. The belt then runs quietly. The shape follows photos of a real engine.',
    wear: [
      ['Belt wears on one edge', 'a loose or bent bracket.'],
      ['Rumble under electrical load', 'a loose bolt of the alternator.'],
    ],
  },
  alternator: {
    name: 'Alternator',
    material: 'Aluminum housing, copper windings',
    what: 'The generator on the intake side at the front. The ribbed belt turns it more than twice as fast as the crankshaft.',
    purpose: 'It makes the current for the car and charges the battery. Slots in the housing let cooling air pass.',
    note: 'Other cars with this engine have a 48-volt starter generator here. The US data for the GLE 350 name none, so this model shows a usual alternator.',
    wear: [
      ['Battery light comes on', 'a worn regulator or a broken belt.'],
      ['Whining that changes with the load', 'a faulty diode.'],
    ],
  },
  compressor: {
    name: 'Air Conditioning Compressor',
    material: 'Aluminum, pistons inside',
    what: 'The compressor of the air conditioning, low on the intake side at the front.',
    purpose:
      'It compresses the refrigerant of the air conditioning. A tilting plate inside changes the stroke of its pistons and so the cooling.',
    note: 'A valve sets the tilt of the plate, so no clutch has to switch on and off. The engine feels no jerk.',
    wear: [
      ['Air conditioning does not cool', 'too little refrigerant or a stuck valve.'],
      ['Loud rattle', 'a broken driver plate at the pulley.'],
    ],
  },
  starter: {
    name: 'Starter Motor',
    material: 'Steel housing, electric motor',
    what: 'The electric motor low at the rear of the intake side. Its small gear meets the toothed rim of the driveplate.',
    purpose:
      'It turns the engine until it runs by itself. A magnet first pushes the gear into the rim, then switches the current.',
    note: 'With start-stop it works many times a day, so it is stronger than those of older cars. Mercedes does not name its type for the GLE 350.',
    wear: [
      ['Only a click', 'a weak battery or a worn contact.'],
      ['Spins without turning the engine', 'the small gear does not engage.'],
    ],
  },
  harness: {
    name: 'Engine Wiring Harness',
    material: 'Copper, plastic tubes and plugs',
    what: 'All the cables of the engine, bundled in black tubes, with the sensors, plugs and the engine computer.',
    purpose: 'It carries signals from the sensors to the computer and current to the valves, coils and motors.',
    note: 'The devices follow the M274 manual and what Mercedes has published on the M264. Colors, pins and the way of the cables are typical, not those of the car.',
    wear: [
      ['Faults that come and go', 'a chafed cable or a loose plug.'],
      ['Several fault codes at once', 'a broken ground or supply wire.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
