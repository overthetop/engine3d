import type { RearDriveText } from '../../catalog';

export const electronics = {
  capacitor: {
    name: 'DC capacitor',
    material: 'Metal-coated plastic film, copper',
    what: 'The long black block beside the modules, with a row of copper terminals. It stores 550 µF at up to 430 V.',
    purpose:
      'It delivers the sharp pulses of current that the modules need, so that the battery sees only a steady flow.',
    note: 'It stays charged after switching off, so it must be empty before anyone works here. Only a measurement proves that, not the clock.',
    wear: [
      ['Whistling and falling power', 'an aged capacitor.'],
      ['Fault right after switching on', 'the voltage does not build up as expected.'],
    ],
    service: [
      '“Vehicle HV Disablement Procedure”: follow it completely, including the waiting time and the measurement of zero voltage.',
    ],
  },
  controlboard: {
    name: 'Control board',
    material: 'Fiberglass circuit board',
    what: 'The green board above the modules, facing the gears. The processor sits on one side, and six drivers sit right above the modules.',
    purpose:
      'It reads the wish of the driver, the rotor angle and the currents, and works out the best field thousands of times a second.',
    note: 'Nearly everything is on this single board, which saves plugs and cables. In return it cannot be replaced alone.',
    wear: [
      ['Several unrelated fault messages', 'moisture or corrosion at the plug.'],
      ['Drive cannot be switched on', 'a failed board or interrupted software update.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: the board lies open once the inverter is off. Touch nothing on it, and keep the wrist strap on.',
    ],
  },
  bleeder: {
    name: 'Discharge resistors',
    material: 'Ceramic resistors',
    what: 'A field of 24 small resistors on the control board, in six rows.',
    purpose: 'They empty the capacitor after the drive has been switched off, so that its charge cannot hurt anyone.',
    note: 'They turn the charge into heat within a short time. The metal wall of the gear housing takes it up through a soft pad.',
    wear: [
      ['Voltage falls too slowly', 'a broken resistor, so measure again before you touch anything.'],
      ['Dark spot on the board', 'the pad was missing or too small.'],
    ],
  },
  gappad: {
    name: 'Gap pad',
    material: 'Soft heat-conducting pad',
    what: 'A soft pink pad between the discharge resistors and the wall of the gear housing.',
    purpose: 'It fills the gap and leads the heat of the resistors into the metal.',
    note: 'Air conducts heat badly, so even a thin gap would let the resistors burn out. This cheap pad protects an expensive board.',
    wear: [
      ['Discharge fault after a repair', 'the pad was left out.'],
      ['Fault for a hot resistor', 'the old pad was used twice and no longer fills the gap.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: look for the old pad on the gear housing. The new one must cover the whole field of resistors.',
    ],
  },
  pyrofuse: {
    name: 'Pyrotechnic fuse',
    material: 'Plastic, copper, small charge',
    what: 'A small black cylinder on the control board, between two of the phase lugs.',
    purpose: 'In a fault, a tiny charge cuts a copper bar inside it and opens the circuit for good.',
    note: 'An ordinary fuse has to melt first. This one is fired by the computer, and acts within thousandths of a second.',
    wear: [
      ['No drive after a crash or short circuit', 'the fuse has fired, so the inverter must be replaced.'],
      ['Fault message for the firing circuit', 'a broken contact.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: an old inverter whose fuse has not fired is hazardous waste. Never throw it away or open it.',
    ],
  },
  dcheader: {
    name: 'High-voltage socket',
    material: 'Aluminum flange, copper, plastic',
    what: 'The orange socket on top of the inverter, with two copper blades that lead to the capacitor.',
    purpose: 'It brings the current of the battery into the inverter and seals the opening.',
    note: 'It can be replaced by itself. The plug above it fits only one way round, and a small loop notices whether it is fully in.',
    wear: [
      ['Insulation warning', 'water or dirt on the blades.'],
      ['Melted plastic', 'a loose contact that has overheated.'],
    ],
    service: ['“HV Header - Inverter - Rear Drive Unit” shows how to replace it.'],
  },
  hvcable: {
    name: 'High-voltage cable',
    material: 'Copper, orange insulation',
    what: 'The plug with its black handle and two thick orange cables to the battery.',
    purpose:
      'It brings in the direct current of the battery, up to several hundred amperes, and takes it back when the car brakes.',
    note: 'Orange always means high voltage. Never cut, bend sharply or pull on these cables.',
    wear: [
      ['Insulation warning', 'a chafed cable or water in the plug.'],
      ['High-voltage fault, and the car does not start', 'the plug is not fully seated.'],
    ],
    service: [
      '“HV Harness - HV Battery to Rear Drive Unit (3DU)”: switch off the high voltage first. Then pull the red tab and raise the black handle.',
      'The bolt of the cable bracket comes off before the plug.',
    ],
  },
  signalplug: {
    name: 'Signal plug',
    material: 'Plastic, lever lock',
    what: 'The black plug with a lever on top of the inverter.',
    purpose: 'It connects the inverter to the 12 V supply, the data network and the sensors.',
    note: 'It carries no high voltage. But pulling it does not make the unit safe: the capacitor and the cables may still be charged.',
    wear: [
      ['No drive and no data', 'the plug is not locked.'],
      ['Random faults in wet weather', 'green crust on the pins.'],
    ],
    service: [
      '“Inverter - Rear Drive Unit (3DU) (Remove and Replace)”: release the lock, then swing the lever. It must swing back fully when you refit it.',
    ],
  },
  harness: {
    name: 'Drive wiring harness',
    material: 'Copper wires, ribbed conduit, sealed plugs',
    what: 'The bundle of thin wires that joins the inverter with the sensors, the oil pump and the car. It runs along the motor and passes under it to the pump.',
    purpose: 'It carries signals and 12 V, never high voltage. Conduit keeps the wires clear of edges and hot metal.',
    note: 'There are only a few outside wires, because the current, voltage and module sensors sit right beside the control board.',
    wear: [
      ['Drive drops out over bumps', 'a chafed wire or a loose pin, often at the position sensor.'],
      ['Several sensors failing at once', 'a broken shared ground wire, or water in the black plug.'],
      ['Green crust on the pins', 'water has passed a damaged plug seal.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
