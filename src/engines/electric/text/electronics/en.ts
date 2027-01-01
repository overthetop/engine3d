import type { ElectricText } from '../../catalog';

export const electronics = {
  capacitor: {
    name: 'DC link capacitor C25',
    material: 'Plastic film, resin',
    what: 'A black block in the floor of the inverter. It lies between the battery and the switches.',
    purpose:
      'It stores charge and smooths the current. The switches draw it in thousands of hard pulses, which the battery should not feel.',
    note: 'This block can keep a deadly charge after the battery is off. That is why a second measurement of the voltage is required here.',
    wear: [
      ['Fault code for a capacitor that was not discharged', 'wait, and let a specialist measure.'],
      ['Swollen block', 'overheating, so the inverter has to be replaced.'],
    ],
    service: [
      'Volkswagen SSP 811213: because the capacitor is built in, a second check for zero voltage is required after switching off.',
    ],
  },
  bleeder: {
    name: 'Discharge resistor',
    material: 'Ceramic in an aluminum case',
    what: 'A small ribbed block in the floor of the inverter, with two wires to the capacitor.',
    purpose:
      'It slowly empties the capacitor whenever the system is off, without any computer. So it still works after a crash.',
    note: 'It always takes a tiny bit of power, even while driving. That is the price for protection that needs neither switch nor software.',
    wear: [
      ['Voltage falls too slowly after switching off', 'a broken resistor or wire.'],
      ['Dark spot around the block', 'it has become too hot.'],
    ],
    service: ['Volkswagen SSP 811213: without active discharge, the voltage falls below 60 V within 2 minutes.'],
  },
  powermodules: {
    name: 'Power module A37',
    material: 'Semiconductors on copper',
    what: 'A flat block on the cooler with six electronic switches, two for each phase. Every switch consists of several small chips side by side.',
    purpose:
      'It cuts the direct current of the battery into pulses. Their width changes all the time, so that three smooth alternating currents flow in the motor.',
    note: 'The valves of an engine open up to 60 times a second at full speed. These switches do it thousands of times, and without any wear of moving parts.',
    wear: [
      ['Loud bang, then no drive', 'a switch has burnt through.'],
      ['Less power when hot', 'poor cooling of the module.'],
    ],
    service: ['Volkswagen SSP 811213: the power module A37 is part of the inverter JX1 and cannot be replaced alone.'],
  },
  driverboard: {
    name: 'Driver board',
    material: 'Circuit board',
    what: 'A green board right above the power module. Rows of pins connect it with the switches below.',
    purpose:
      'It turns the weak commands of the computer into strong pulses for the switches. It also insulates the 12 V side from the high voltage.',
    note: 'It watches every switch as well. If one carries too much current, the board opens it within millionths of a second, faster than any fuse.',
    wear: [
      ['Shutdown with a fault in one phase', 'a failed driver or switch.'],
      ['Burnt spot on the board', 'follow-up damage of a switch.'],
    ],
  },
  boardlink: {
    name: 'Board connector',
    material: 'Plastic, brass pins',
    what: 'A tall plug that joins both boards through the window in the shield plate.',
    purpose: 'It passes the switching commands down, and the values of current and temperature up.',
    note: 'Two boards with a metal plate between them are quieter than a single large one. In return, they need this plug, and it must sit straight.',
    wear: [
      ['Inverter does not respond', 'bent pins after someone opened it.'],
      ['Fault only when cold', 'a cracked solder joint.'],
    ],
  },
  controlboard: {
    name: 'Control board J841',
    material: 'Circuit board',
    what: 'The upper board with the processor. It lies directly below the lid.',
    purpose:
      'It reads rotor angle, currents and temperatures, and calculates when each switch has to close. It reports to the car over data wires.',
    note: 'An engine computer makes a few decisions for every combustion. This one sets the currents anew about ten thousand times a second.',
    wear: [
      ['Warning lamp for the drive and reduced power', 'read the fault memory first.'],
      ['Short pause in the drive, then it returns', 'known software faults, so check for updates.'],
    ],
    service: [
      'Volkswagen SSP 811213: J841 is part of the inverter and cannot be replaced alone.',
      'Volkswagen recall 97ZZ: wrong internal measurements could switch the inverter off. The remedy is new software.',
    ],
  },
  filterboard: {
    name: 'Input filter',
    material: 'Film capacitors, iron core',
    what: 'A board with white and blue capacitors and a black iron ring, right behind the battery socket.',
    purpose:
      'It keeps the noise of the switches away from the long cables. Otherwise they would act as an antenna and disturb radio and data wires.',
    note: 'The high-voltage cables of this car have no metal braid. So the filters in every device must do the whole job.',
    wear: [
      ['Noise in the radio while speeding up', 'a damaged filter.'],
      ['Insulation warning although all cables are fine', 'one of the capacitors leaks current.'],
    ],
    service: [
      'Volkswagen SSP 811213: the high-voltage wires are not shielded, and filters in the components suppress the noise.',
    ],
  },
  harness: {
    name: 'Drive wiring harness',
    material: 'Copper wires, ribbed plastic conduit, sealed plugs',
    what: 'The bundle of thin wires that joins the inverter with the motor sensors and the car. It starts at the black plug on the front.',
    purpose:
      'It carries signals and 12 V, never high voltage. The thick orange cables have a way of their own, because their fast-changing current would disturb the weak signals.',
    note: 'Nothing here has to time a spark or an injection, so the harness is very short. One sensor counts more than all others: without the rotor angle, the motor cannot turn.',
    wear: [
      ['Drive drops out over bumps', 'a chafed wire or a loose pin, often at the position sensor.'],
      ['Green crust on the pins', 'water has passed a damaged plug seal.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
