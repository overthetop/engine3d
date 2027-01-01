import type { RearDriveText } from '../../catalog';

export const gearhousing = {
  gearcase: {
    name: 'Gear housing, motor side',
    material: 'Die-cast aluminum',
    what: 'The central casting between the motor and the inverter. Its flat face carries the motor, and the gears turn behind it.',
    purpose:
      'It keeps the three shafts in line and leads the forces of motor and gears into the car. Oil pump, filter and heat exchanger are bolted to it.',
    note: 'Everything else hangs on this one part. The other electric drive on this page carries its inverter on top of the motor instead.',
    wear: [
      ['Oil along the joint', 'failed sealant or loose bolts.'],
      ['Oil around the right shaft', 'a worn axle seal.'],
    ],
    service: [
      '“Drive Unit - Rear (3DU) (Remove and Install)”: the whole unit leaves the car downward, together with the rear subframe.',
      '“Ground Strap - Rear Drive Unit” and the mount pages cover what is bolted to this casting.',
    ],
  },
  casesealant: {
    name: 'Sealant of the gear housing',
    material: 'Liquid sealant, cured',
    what: 'A thin bead of sealant between both halves of the gear housing, with a second loop around the tunnel of the phases.',
    purpose: 'It keeps the gear oil inside and water outside. The inner loop keeps oil away from the copper bars.',
    note: 'A liquid bead fills tiny marks in the metal that a ready-made gasket would bridge. It is destroyed every time the joint is opened.',
    wear: [
      ['Oil film along the joint', 'a gap in the bead.'],
      ['Oil in the phase tunnel', 'the inner loop leaks.'],
    ],
  },
  gearcover: {
    name: 'Gear housing, inverter side',
    material: 'Die-cast aluminum',
    what: 'The second half of the gear housing. A wide machined frame on its outer face carries the inverter and closes it.',
    purpose:
      'It holds the outer ends of all shafts and keeps the oil in. It also takes up heat from the resistors on the control board.',
    note: 'Oil splashes on one side of this wall, and electronics for 350 V sit on the other. The seals between them matter more than in any gearbox of an engine.',
    wear: [
      ['Oil around the left shaft', 'a worn axle seal.'],
      ['Moisture in the inverter', 'a damaged gasket or a scratched frame.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: clean this face before the inverter goes on, and make sure no old gap pad sticks to it.',
    ],
  },
  casebolts: {
    name: 'Bolts of the gear housing',
    material: 'Zinc-plated steel',
    what: 'The row of bolts around the edge that pulls both halves of the gear housing together.',
    purpose: 'They press the joint evenly, so that the sealant stays tight while the gears push the halves apart.',
    note: 'The gears push sideways because their teeth are slanted. These bolts hold that push all the time, forward while driving and backward while braking.',
    wear: [
      ['Oil between the halves', 'bolts that have lost their grip.'],
      ['Creaking under load', 'a bolt is missing or broken.'],
    ],
  },
  axleseals: {
    name: 'Axle seals',
    material: 'Rubber lip, steel ring and spring',
    what: 'Two ring seals, one on each side, where the wheel shafts leave the gear housing.',
    purpose: 'A soft lip runs on the turning shaft and keeps the oil in. A small ring of spring wire presses it on.',
    note: 'These seals turn only as fast as the wheels. They are the most common place for an oil leak that can be fixed without opening the unit.',
    wear: [
      ['Oil on the inside of a wheel or on the boot', 'a worn seal lip.'],
      ['Leak soon after new shafts', 'the lip was cut while the shaft went in.'],
    ],
    service: [
      '“Seal - Axle - Rear Drive Unit - LH”: pull the shaft, take the seal out with a seal puller, and tap the new one in evenly until it is flush with the casting.',
    ],
  },
  baffle: {
    name: 'Oil shroud',
    material: 'Heat-resistant plastic',
    what: 'A light plastic shell around the final gear. It is open only where the small gear meets the large one.',
    purpose:
      'It keeps the big gear from churning through the oil, which would cost range. Oil thrown off the teeth runs along the shell to the bearings.',
    note: 'A gear that wades through oil works like a stirrer and turns energy into heat. This simple part saves energy on every trip.',
    wear: [
      ['Rattle or scraping near the wheels', 'a loose or broken shroud.'],
      ['Slightly higher consumption', 'too much oil after a service has the same effect.'],
    ],
  },
  breather: {
    name: 'Breather',
    material: 'Plastic cap with a membrane',
    what: 'The small black cap on top of the gear housing, above the counter shaft.',
    purpose:
      'It lets air in and out as the oil warms up and cools down, and keeps water away. Without it, pressure would push oil past the seals.',
    note: 'Engines breathe through their intake. This gearbox is closed except for this cap, so a blocked one shows up as a leak somewhere else.',
    wear: [
      ['Oil at several seals at once', 'a blocked breather.'],
      ['Milky oil after driving through water', 'a cracked cap.'],
    ],
    service: [
      '“Breather - Rear Drive Unit”: the rear subframe has to come out first. Check the wheel alignment rules afterward.',
    ],
  },
  fillplug: {
    name: 'Oil fill plug',
    material: 'Plated steel, rubber ring',
    what: 'The plug low on the motor side of the gear housing, beside the oil filter.',
    purpose: 'Fresh oil is filled in here with a pump. The ring under its head seals the hole.',
    note: 'There is no dipstick. The right level depends on the amount, and on the oil pump running while the oil goes in.',
    wear: [
      ['Oil drops below the filter', 'the ring of the plug is worn.'],
      ['Oil too low after a service', 'it was filled with the pump standing still.'],
    ],
    service: [
      '“Gearbox Fluid - Rear Drive Unit (3DU) (Drain and Refill)”: let the oil pump run while filling, until the plug is back in.',
      'The ring is not sold alone: if it is damaged, fit a new plug. Look up the oil type and amount for this unit under “Fluids and Capacities”.',
    ],
  },
  oilfilter: {
    name: 'Oil filter',
    material: 'Steel can, filter paper',
    what: 'The black can below the motor, screwed to the gear housing beside the oil pump.',
    purpose:
      'All oil passes through it before it reaches stator, rotor and bearings. It holds back the fine metal dust of the gears.',
    note: 'It looks like the filter of an engine, but there is no soot here. It is not part of the regular service, and comes off when the unit is opened.',
    wear: [
      ['Low oil flow warning', 'a clogged filter.'],
      ['Much glitter in the old filter', 'a gear or bearing is breaking up.'],
    ],
    service: [
      '“Filter - Oil - Rear Drive Unit”: always fit a new one. Its 14 flats need a socket of 63.5 mm.',
      'Put a pan below, oil runs out. Wet the new ring with gearbox oil before screwing it on.',
    ],
  },
  oilpump: {
    name: 'Electric oil pump',
    material: 'Aluminum, steel, electronics',
    what: 'A small pump with its own motor and electronics, pushed into the gear housing from below the motor. Two bolts hold it.',
    purpose:
      'It sends the oil in a circle: through filter and heat exchanger, then through stator and rotor, and over the gears.',
    note: 'It runs only as fast as needed, even while the car stands. The pump of an engine turns whether oil is needed or not.',
    wear: [
      ['Overheating warning under hard use', 'a weak pump.'],
      ['Buzzing with the car standing', 'normal while the oil is still hot.'],
    ],
    service: [
      '“Oil Pump - Rear Drive Unit (3DU)”: remove the filter first. The opening of the pump is also where the oil drains.',
      'Never run the pump dry. Disconnect the 12 V supply first, and reinstall the software of the car before you test the new pump.',
    ],
  },
  pumpseals: {
    name: 'Seals of the oil pump',
    material: 'Rubber rings',
    what: 'Three rubber rings on the neck of the oil pump, hidden inside the gear housing.',
    purpose: 'They keep the suction side, the pressure side and the outside apart from each other.',
    note: 'A damaged inner ring cannot be seen from outside: the pump then sends part of its oil straight back to its inlet.',
    wear: [
      ['Oil drops below the pump', 'the outer ring leaks.'],
      ['Low oil pressure with a good pump', 'one of the inner rings is cut.'],
    ],
    service: [
      '“Oil Pump - Rear Drive Unit (3DU)”: if one of the three rings is damaged, replace all three. Oil them before fitting.',
    ],
  },
  heatexchanger: {
    name: 'Heat exchanger',
    material: 'Brazed aluminum plates',
    what: 'A stack of thin plates on the gear housing, above the right wheel shaft. Oil ports are at its back, coolant ports at its front.',
    purpose:
      'Oil flows between every second pair of plates, coolant between the others. The heat passes through the metal without the two ever mixing.',
    note: 'In winter it works the other way round as well: the motor makes heat on purpose, and the coolant carries it to the battery or the cabin.',
    wear: [
      ['Milky oil', 'a leak between the plates lets coolant into the oil.'],
      ['Motor power limited too early', 'plates blocked by dirt or old coolant.'],
    ],
    service: [
      '“Heat Exchanger - Rear Drive Unit (3DU)”: the rear subframe comes out first. Two or three bolts hold it, depending on the year.',
      'Push and pull each coolant hose after fitting it, to check that it has locked.',
    ],
  },
  coolerseals: {
    name: 'Seals of the heat exchanger',
    material: 'Rubber rings',
    what: 'Two rubber rings between the heat exchanger and the gear housing, one around each oil port.',
    purpose: 'They seal the hot oil that passes between both parts under pressure.',
    note: 'There is no pipe or hose for oil anywhere on this unit. These two rings replace both, and with them most places that could leak.',
    wear: [
      ['Oil running down below the heat exchanger', 'a hardened or pinched ring.'],
      ['Oil mist behind the motor', 'a ring that was fitted dry and rolled out of its groove.'],
    ],
    service: [
      '“Heat Exchanger - Rear Drive Unit (3DU)”: check the rings, and wet them lightly with clean gearbox oil.',
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
