import type { M264Text } from '../../catalog';

export const ancillaries = {
  separator: {
    name: 'Oil Separator',
    material: 'Plastic with a maze inside',
    what: 'A flat black box at the front of the block, below the intake manifold. A valve sits on its face.',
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
    what: 'Two hoses for the gas of the crankcase. One leads from the separator to the intake manifold, one from the cover to the air pipe.',
    purpose:
      'At part load the vacuum in the manifold draws the gas in. Under boost it takes the other way, to the pipe before the compressor.',
    note: 'A heater in the longer hose stops water from freezing in winter. A frozen hose would press the oil out of the seals.',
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
    name: 'Coolant Pump',
    material: 'Aluminum cover with a bearing',
    what: 'The pump at the front on the exhaust side. Its plate closes a pocket in the timing cover.',
    purpose:
      'It keeps the coolant moving from the block through the head to the radiator and back. The ribbed belt drives it.',
    note: 'A belt drive is simple and always runs with the engine. Some rivals use an electric pump or one that can be switched off.',
    wear: [
      ['Coolant at the front', 'a worn shaft seal.'],
      ['Grinding noise', 'the bearing is worn.'],
    ],
  },
  pumpwheel: {
    name: 'Coolant Pump Wheel',
    material: 'Steel shaft, plastic wheel',
    what: 'The turning piece of the coolant pump: pulley, shaft and a wheel with curved vanes.',
    purpose:
      'The vanes throw the coolant outward and so make the flow. The pump turns about twice as fast as the crankshaft.',
    note: 'The wheel turns hidden in the cover. If a vane breaks, the pump looks intact from outside, but the engine gets hot.',
    wear: [
      ['Engine overheats at idle', 'broken vanes.'],
      ['Pulley wobbles', 'a worn bearing.'],
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Plastic housing, wax element with heater',
    what: 'A housing on the intake side of the block, with a thick neck for the hose to the radiator.',
    purpose:
      'It keeps the way to the radiator closed until the engine is warm. Then it opens and holds the temperature steady.',
    note: 'On the M274 a heater lets the computer choose between about 98 and 108 °C. Warmer oil is thinner, which saves fuel at low load.',
    wear: [
      ['Engine never gets warm', 'the thermostat stays open.'],
      ['Engine overheats', 'it stays closed.'],
    ],
  },
  coolantpipes: {
    name: 'Coolant Pipes',
    material: 'Plastic and rubber',
    what: 'Pipes along the intake side. They join the thermostat, the coolant pump, the oil cooler and the heater of the car.',
    purpose: 'They lead the coolant around the engine on short ways. Plastic pipes are light and do not rust.',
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
    purpose:
      'It drives the compressor of the air conditioning, the alternator and the coolant pump from the crankshaft.',
    note: 'The belt bends both ways: its back runs on two smooth rollers. If it breaks, both charging and cooling stop.',
    wear: [
      ['Squealing when starting', 'a worn belt or a weak tensioner.'],
      ['Cracks across the ribs', 'an old belt.'],
    ],
  },
  tensioner: {
    name: 'Belt Tensioner',
    material: 'Aluminum arm, spring, plastic roller',
    what: 'A roller on a sprung arm. It presses on the smooth back of the ribbed belt.',
    purpose:
      'It keeps the belt tight while the belt gets longer and the load changes. Friction inside stops the arm from swinging.',
    note: 'It sits behind the crankshaft pulley, where the belt is loose. To change the belt, the arm is pushed back with a wrench.',
    wear: [
      ['Belt flutters', 'the spring or its damper is tired.'],
      ['Chirping', 'a dry bearing in the roller.'],
    ],
  },
  guidepulley: {
    name: 'Guide Pulley',
    material: 'Plastic on a ball bearing',
    what: 'A smooth roller between alternator and coolant pump. The back of the belt runs on it.',
    purpose: 'It bends the belt so that it wraps further around the alternator and the pump. This prevents slipping.',
    note: 'The M274 manual lists one such pulley in its belt drive. It has no spring and never changes its place.',
    wear: [
      ['Whirring from the front', 'a worn bearing.'],
      ['Belt runs to the side', 'the roller is tilted.'],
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
