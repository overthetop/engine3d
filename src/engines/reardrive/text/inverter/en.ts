import type { RearDriveText } from '../../catalog';

export const inverter = {
  sensorlid: {
    name: 'Lid of the position sensor',
    material: 'Plastic, rubber ring',
    what: 'The round black lid in the middle of the motor end cover, held by six small bolts.',
    purpose: 'It covers the position sensor and the end of the shaft, and holds the plug of the sensor.',
    note: 'Behind it there is oil mist but no high voltage. Still, switch off the high voltage first: everything here belongs to the same unit.',
    wear: [
      ['Oil at the lid', 'a worn ring.'],
      ['Water in the plug', 'a cracked lid.'],
    ],
  },
  resolver: {
    name: 'Rotor position sensor',
    material: 'Electrical steel, copper coils',
    what: 'A fixed ring with twelve small coils around the sender wheel.',
    purpose:
      'The waves of the wheel change the signal of the coils. From this the inverter knows the angle of the rotor and places the field just ahead of it.',
    note: 'It has no contacts and nothing in it wears out. The crank sensor of an engine works in a similar way, but far less finely.',
    wear: [
      ['Jerking or no drive at all', 'a broken wire or loose plug.'],
      ['Less power after a repair', 'the zero angle was not set again.'],
    ],
  },
  resolverplug: {
    name: 'Plug of the position sensor',
    material: 'Plastic, brass pins',
    what: 'A small plug on the round lid, with six pins.',
    purpose: 'It carries the weak signals of the position sensor to the harness, sealed against oil and water.',
    note: 'Six wires for one sensor: one pair feeds it, and two pairs bring back the signals. They are screened against the noise of the motor.',
    wear: [
      ['Drive drops out over bumps', 'a loose pin.'],
      ['Several sensor faults after washing', 'water in the plug.'],
    ],
  },
  phasecover: {
    name: 'Phase cover',
    material: 'Orange plastic, rubber rings',
    what: 'The narrow orange cover on the side of the gear housing. Its three plugs close the holes to the phase bolts.',
    purpose: 'It keeps water, oil and fingers away from the joint between motor and inverter.',
    note: 'Orange always means high voltage in a car. This cover is the only way to the joint, and it must come off before the inverter can.',
    wear: [
      ['Insulation warning', 'water behind the cover.'],
      ['Cover does not sit flush', 'a ring has rolled out of its groove.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: the warning label is destroyed when you reach the two bolts, so have a new one ready.',
      'Work here only after the high voltage is switched off and zero voltage is measured.',
    ],
  },
  phaseseals: {
    name: 'Rings of the phase cover',
    material: 'Rubber rings',
    what: 'Six rubber rings, two on each plug of the phase cover.',
    purpose: 'They seal the three holes in the gear housing in two steps.',
    note: 'Two rings in a row are rare in a car. Behind these, a little water would be enough to stop the whole car.',
    wear: [
      ['Insulation warning in wet weather', 'a missing or damaged ring.'],
      ['White traces at the holes', 'water has passed the outer ring.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: count all 6 rings on the cover. If one is missing, look for it in the holes and fit a new cover.',
    ],
  },
  phasebolts: {
    name: 'Phase bolts',
    material: 'Zinc-plated steel',
    what: 'Three bolts behind the phase cover, one for each phase.',
    purpose:
      'They press the copper bars of the motor onto those of the inverter. Several hundred amperes pass each joint.',
    note: "A joint that is slightly loose gets hot, and heat loosens it further. That is why Tesla's torque matters here more than anywhere else.",
    wear: [
      ['Shuddering and a fault in one phase', 'a loose or missing bolt.'],
      ['Scorched copper', 'a joint that has overheated.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: clean the contact faces with alcohol.',
      'A bolt that falls into the housing has to be found before you go on.',
    ],
  },
  phasebars: {
    name: 'Phase bars',
    material: 'Copper, orange insulation',
    what: 'Three flat copper bars that lead from the motor past the gears to the inverter.',
    purpose: 'They carry the three alternating currents, at full power many hundreds of amperes.',
    note: 'Cables would take more room and lose more energy. In X-ray you can see the currents pulse in all three.',
    wear: [
      ['Oil in the inverter', 'the seals of the plastic frame leak.'],
      ['Insulation warning', 'damaged orange sleeves.'],
    ],
  },
  invertercase: {
    name: 'Inverter housing',
    material: 'Die-cast aluminum',
    what: 'A flat tray that hangs on the outside of the gear housing. Its electronics face the gears, and coolant flows behind its floor.',
    purpose:
      'It carries the electronics and takes away their heat. Oval pins behind the power modules give the coolant more surface.',
    note: 'There is no lid to open: the gear housing itself closes the tray. So the electronics can be seen only after the whole inverter is off.',
    wear: [
      ['Insulation warning after rain', 'water has passed the gasket or a plug.'],
      ['Power falls soon after setting off', 'too little coolant, or air at the pins.'],
    ],
    service: [
      "“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: save its data with Tesla's Toolbox first, and set up the new one afterward. Wear a grounding strap against static electricity.",
      'It comes out downward. Never lay it on its copper lugs, and do not touch the board.',
      'Finish with the “Inverter Air Leak Test” and the “Inverter Coolant Leak Test”.',
    ],
  },
  inverterbolts: {
    name: 'Inverter bolts',
    material: 'Zinc-plated steel',
    what: 'Twelve bolts around the rim of the inverter, put in from outside.',
    purpose: 'They press the inverter on its gasket and on the gear housing, which also takes up heat.',
    note: 'Two pins align the inverter. The bolts beside them go first, so that it cannot shift on its gasket.',
    wear: [
      ['Water in the inverter', 'a loose bolt or unevenly pressed gasket.'],
      ['Radio noise', 'poor contact between inverter and housing.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: fit 12 new bolts. Start with the two next to the alignment pins.',
    ],
  },
  inverterseal: {
    name: 'Inverter gasket',
    material: 'Thin sheet metal, rubber bead',
    what: 'A thin frame of sheet metal with a rubber bead, between the inverter and the gear housing.',
    purpose:
      'It keeps water and dust away from the electronics, and joins both housings so well that no radio noise escapes.',
    note: 'The metal sets how far the rubber is squeezed, and it conducts. A plain rubber ring could do neither.',
    wear: [
      ['Moisture in the inverter', 'a gasket that was used twice.'],
      ['Failed leak test', 'a hair or chip under the bead.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: it may be used only once. Fit a new one every time.',
    ],
  },
  coolantplate: {
    name: 'Coolant plate',
    material: 'Aluminum',
    what: 'The dark ribbed plate on the outside of the inverter, with the yellow warning sign.',
    purpose: 'It closes the channel where coolant flows along the pins. Ribs keep it flat under pressure.',
    note: 'It looks like a lid, but behind it there is only coolant. The electronics lie on the other side of the floor.',
    wear: [
      ['Coolant below the inverter', 'a damaged seam.'],
      ['Power limited when hot', 'deposits in the channel.'],
    ],
    service: ['“Inverter Coolant Leak Test” shows whether the channel is tight.'],
  },
  sicmodules: {
    name: 'Silicon carbide modules',
    material: 'Silicon carbide chips, copper, resin',
    what: 'Twenty-four small black modules in two rows. For each phase, four side by side connect to plus and four to minus.',
    purpose:
      'They switch the battery voltage on and off thousands of times a second. The length of the pulses shapes the three smooth currents for the motor.',
    note: 'Silicon carbide loses far less energy in switching than ordinary silicon. Many small modules also spread the heat better than three big ones.',
    wear: [
      ['Sudden stop with a fault message', 'a module has failed and the inverter has shut down.'],
      ['Faults only when hot', 'a poor thermal joint below a module.'],
    ],
    service: [
      'Recall in China, April 2022: in some early cars, a weak module could fail while driving. Tesla updates the software and replaces the inverter where needed.',
    ],
  },
  busbars: {
    name: 'DC busbars',
    material: 'Copper sheet, insulating film',
    what: 'Two thin copper sheets, one above the other, with orange film between them.',
    purpose: 'They bring plus and minus from the capacitor to all 24 modules.',
    note: 'The currents in the two sheets flow in opposite directions, so their magnetic fields cancel out. That prevents voltage spikes, which could destroy the modules.',
    wear: [
      ['Reduced power and a smell of burning', 'an overheated welded joint.'],
      ['Insulation warning', 'damaged film between the sheets.'],
    ],
  },
  phaselugs: {
    name: 'Phase lugs',
    material: 'Copper',
    what: 'Three wide copper bars that gather the current of each phase and stand up through slots in the board.',
    purpose: 'Their free ends reach into the gear housing, where the phase bolts join them to the motor.',
    note: 'They stick out of the inverter and bend easily. An inverter that is put down on them can be ruined before it is ever fitted.',
    wear: [
      ['Inverter does not slide into place', 'a bent lug.'],
      ['Burnt spot on the board beside a lug', 'a loose phase bolt.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: clean the lugs with alcohol, and guide all three into their slots together.',
    ],
  },
  currentsensors: {
    name: 'Current sensors',
    material: 'Iron rings, Hall chips',
    what: 'Two black iron rings around the outer two of the three phase lugs.',
    purpose: 'They measure the current from its magnetic field, without touching the copper.',
    note: 'Two sensors are enough for three phases: the currents always add up to zero, so the board works out the third one.',
    wear: [
      ['Immediate shutdown with a fault message', 'a failed sensor.'],
      ['Slight shudder at low speed', 'a sensor that drifts.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
