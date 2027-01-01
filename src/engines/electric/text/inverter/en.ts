import type { ElectricText } from '../../catalog';

export const inverter = {
  phaseseal: {
    name: 'Phase opening seal',
    material: 'Silicone rubber',
    what: 'A flat rubber frame around the opening between inverter and bearing shield.',
    purpose:
      'The three phase bars pass through it. The frame keeps water and dust out of both housings, although they are two separate parts.',
    note: 'Most drives lead these currents through thick orange cables with six sealed ends. Here one seal does it, but it sits out of sight.',
    wear: [
      ['Water drops in the connection chamber', 'a seal that was pinched or used again.'],
      ['Insulation warning after heavy rain', 'a leak at this joint.'],
    ],
    service: [
      'Volkswagen SSP 811213: the joint between inverter and motor is watertight and can be replaced separately.',
    ],
  },
  busbars: {
    name: 'Phase bars',
    material: 'Copper in a plastic carrier',
    what: 'Three copper bars of different length. They lead from the power module down through the floor of the inverter to the motor.',
    purpose: 'They carry up to 450 A. Wide copper keeps the loss small, and the carrier holds the bars apart.',
    note: 'A starter cable carries such currents for a second. These bars do it on every hill, so each joint must be clean and tight.',
    wear: [
      ['Motor runs rough or shuts down', 'a loose bar.'],
      ['Discolored copper at a screw', 'a hot joint.'],
    ],
  },
  currentsensors: {
    name: 'Current sensors',
    material: 'Plastic, iron core',
    what: 'Three rings around the phase bars inside the inverter, one for each phase.',
    purpose:
      'They measure the current without touching the copper. The control board compares it with the wanted value thousands of times a second.',
    note: 'An engine can only estimate its torque from air and fuel. Here torque follows from the current, so it is known at every moment.',
    wear: [
      ['Shudder at low speed', 'one sensor with a wrong value.'],
      ['Sudden stop of the drive', 'a missing signal, so the inverter shuts down.'],
    ],
  },
  invertercase: {
    name: 'Inverter housing JX1',
    material: 'Die-cast aluminum',
    what: 'The metal tray on top of the motor. Capacitor, power module and boards are screwed into it.',
    purpose:
      'It protects the electronics, keeps radio noise in, and is bolted to the motor. Coolant enters at the front and leaves through the floor.',
    note: 'An engine has its computer in a dry place in the car. This one rides on the axle, in salt and spray, so every opening is sealed.',
    wear: [
      ['Insulation warning after a flood', 'water in the housing.'],
      ['Green crust on plugs', 'a damaged seal.'],
    ],
    service: [
      'Volkswagen SSP 811213: no component inside the inverter JX1 can be replaced. The workshop changes it as a whole.',
    ],
  },
  inverterbolts: {
    name: 'Inverter bolts',
    material: 'Steel',
    what: 'Four bolts through the feet of the inverter into posts on the motor.',
    purpose:
      'They hold the inverter and connect its metal with the motor. This path to ground is part of the protection against electric shock.',
    note: 'Only four bolts here, but never the first step: before them come the high-voltage plug, the coolant and the phase screws.',
    wear: [
      ['Buzzing from the top of the motor', 'a loose bolt.'],
      ['Fault in the ground connection', 'paint or rust below a foot.'],
    ],
  },
  cooler: {
    name: 'Inverter cooler',
    material: 'Die-cast aluminum',
    what: 'A flat aluminum box below the power module, with a pipe from the inlet and another one down to the motor.',
    purpose:
      'Coolant flows through it and touches the base of the module directly. So the heat of the switches leaves within a moment.',
    note: 'The chips are smaller than a fingernail but give off as much heat as a fan heater. A plain metal plate could not carry that away.',
    wear: [
      ['Power limited soon after starting', 'a blocked cooler or no coolant flow.'],
      ['White deposits inside', 'the wrong coolant was used.'],
    ],
  },
  moduleseal: {
    name: 'Power module seal',
    material: 'Silicone rubber',
    what: 'A rubber ring between the cooler and the base of the power module.',
    purpose:
      'It keeps the coolant in its box. Right above it, the chips work with high voltage, so this seal must never leak.',
    note: 'The cylinder head gasket is the nearest relative in an engine: a leak there mixes coolant with oil. Here it would meet electricity.',
    wear: [
      ['Insulation warning with a full inverter of moisture', 'a failed seal.'],
      ['Coolant traces below the module', 'uneven pressure of its screws.'],
    ],
  },
  screen: {
    name: 'Shield plate',
    material: 'Aluminum sheet',
    what: 'A thin metal sheet between the two boards, with a window for their plug.',
    purpose:
      'It stops electric noise. The switches below change hundreds of volts in a moment, and the processor above must not be disturbed.',
    note: 'Spark plug leads disturb radios in a similar way. Here the source of the noise sits a few centimeters from the computer.',
    wear: [
      ['Random faults without a clear cause', 'a plate that is loose or missing.'],
      ['Rattle from the inverter', 'a lost screw.'],
    ],
  },
  invertercover: {
    name: 'Inverter lid',
    material: 'Aluminum sheet',
    what: 'The flat lid on top of the inverter, with ribs that spread from its middle.',
    purpose:
      'It closes the housing against water and electric noise. Below it are parts with up to 450 V, so it is not meant to be opened.',
    note: 'After switching off, the large capacitor below keeps its charge for a while. So waiting and measuring come before any work.',
    wear: [
      ['Bent edge', 'someone has used a lever instead of removing all bolts.'],
      ['Hum in the radio', 'poor contact between lid and housing.'],
    ],
    service: [
      'Volkswagen SSP 811213: the capacitor is discharged within 5 seconds, or within 2 minutes to less than 60 V if that fails.',
    ],
  },
  lidseal: {
    name: 'Lid seal',
    material: 'Rubber with metal threads',
    what: 'A thin seal around the edge of the inverter, below the lid.',
    purpose:
      'It keeps water out. Its metal threads also connect lid and housing all around, so electric noise cannot escape through the gap.',
    note: 'A valve cover needs its gasket against oil only. This one has a second task that cannot be seen: it must conduct.',
    wear: [
      ['Moisture below the lid', 'an old seal or a twisted one.'],
      ['Radio noise after a repair', 'an ordinary seal was fitted.'],
    ],
  },
  lidbolts: {
    name: 'Lid bolts',
    material: 'Steel',
    what: 'Many small bolts around the edge of the inverter lid.',
    purpose:
      'They press the lid down evenly. With a bolt every few centimeters, no gap is wide enough for water or radio waves.',
    note: 'A lid that only had to keep out water would need half as many. Volkswagen does not plan for this lid to be opened in the workshop.',
    wear: [
      ['Missing bolt', 'an earlier repair, so look for moisture.'],
      ['Rusty bolt head', 'salt water has damaged the coating.'],
    ],
  },
  dcsocket: {
    name: 'Battery socket',
    material: 'Copper pins, orange plastic',
    what: 'The orange socket on the side of the inverter. Two thick copper pins sit deep inside, out of reach of fingers.',
    purpose:
      'Direct current from the battery enters here, and returns when the car brakes. The two bars behind it lead to the filter.',
    note: 'Orange marks high voltage on every electric car. An engine has nothing like it: its 12 V battery cannot push current through your body.',
    wear: [
      ['Melted plastic at a pin', 'a plug that was not fully seated.'],
      ['Green or white deposits', 'water has entered the plug.'],
    ],
    service: ['Volkswagen SSP 811213: the inverter works with 150 to 475 V and up to 450 A.'],
  },
  connectors: {
    name: 'High-voltage cables',
    material: 'Copper, orange insulation',
    what: 'Two thick orange cables with their plug. They run under the car to the battery and are drawn up to where they are cut.',
    purpose:
      'They carry the whole power of the drive, up to 150 kW. The plug has a lock, so it cannot be pulled by accident.',
    note: 'Never unplug them yourself. A trained person first switches the system off, locks it against switching on, and measures that no voltage is left.',
    wear: [
      ['Insulation warning', 'a cut or crushed cable.'],
      ['Scratched or dented orange cover', 'report it, because bent cables must not be used again.'],
    ],
    service: [
      'Volkswagen recall 93EA: only qualified high-voltage technicians may switch the system off. People with a pacemaker must not work on it.',
      'Volkswagen recall 93EA: never put tools on high-voltage cables, lean on them or bend them sharply.',
    ],
  },
  signalplug: {
    name: 'Signal plug',
    material: 'Plastic, gold-plated pins',
    what: 'The black plug on the front of the inverter, with a lever that pulls it tight.',
    purpose:
      'It brings 12 V and the data wires of the car. Through them, the inverter learns what the driver wants and reports its state.',
    note: 'If this plug is pulled, the drive is off, but the high voltage is not necessarily gone. It never replaces switching the system off properly.',
    wear: [
      ['No contact with the inverter on the tester', 'no 12 V, or a loose plug.'],
      ['Lever that does not close', 'bent pins, so do not use force.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
