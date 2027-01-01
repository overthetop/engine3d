import type { ElectricText } from '../../catalog';

export const stator = {
  stator: {
    name: 'Stator core',
    material: 'Stacked electrical steel',
    what: 'The iron part that stands still around the rotor. Hundreds of thin sheets form a tube with slots inside, 48 in this model.',
    purpose:
      'It guides the magnetic field of the windings to the rotor. The teeth between the slots take the turning force and pass it to the housing.',
    note: 'At 16,000 rpm the field changes direction over a thousand times a second. Thin insulated sheets keep the stray currents and the heat small.',
    wear: [
      ['Scraping once per turn', 'a failed bearing lets the rotor touch the core.'],
      ['Dark, burnt spots between the teeth', 'a short circuit in the windings.'],
    ],
  },
  liners: {
    name: 'Slot liners',
    material: 'Insulating paper',
    what: 'Thin folded papers that line every slot of the stator. Their edges stand out a little at both ends.',
    purpose:
      'They keep the copper away from the iron. Even a pinhole would let the high voltage reach the metal of the motor.',
    note: 'An ignition coil insulates far higher voltages, but for a moment only. These papers must hold for the whole life of the car, in heat and vibration.',
    wear: [
      ['Insulation warning that returns when hot', 'a damaged or aged liner.'],
      ['Insulation fault after overheating', 'paper and enamel have become brittle.'],
    ],
    service: [
      'Volkswagen SSP 811213: the cluster warns in yellow below 510 kΩ of insulation resistance, and in red below 90 kΩ.',
    ],
  },
  windings: {
    name: 'Hairpin windings',
    material: 'Enameled flat copper, 7 kg',
    what: 'Stiff copper bars in the slots of the stator. They are pushed in like hairpins, then bent and welded at the free end.',
    purpose:
      'Three alternating currents flow through them, one after another. Together they make a magnetic field that runs around and pulls the rotor along.',
    note: 'Flat bars fill a slot better than round wire, so more copper fits. A single bar cannot be replaced: the whole stator has to be changed.',
    wear: [
      ['Smell of burnt varnish', 'overheated insulation.'],
      ['Shudder and very high current in one phase', 'a short circuit between turns.'],
    ],
    service: ['RWTH Aachen study of the APP 310: 7.02 kg of copper, and welded ends that stand 49 mm above the core.'],
  },
  leads: {
    name: 'Phase leads and star bar',
    material: 'Copper, orange coating',
    what: 'Three copper bars lead from the windings to the terminals. A fourth one joins the other ends of all three phases.',
    purpose:
      'The leads bring in the current. At the star bar the three currents always add up to zero, so no wire back is needed.',
    note: 'In the starter of an engine, brushes pass the current to a turning part. Here the windings stand still, so solid bars are enough and nothing wears.',
    wear: [
      ['One phase without current', 'a cracked weld or a loose screw.'],
      ['Brown coating near a screw', 'a poor contact that runs hot.'],
    ],
  },
  terminals: {
    name: 'Phase terminal block',
    material: 'Plastic, brass, steel screws',
    what: 'A black block with three screws in the bearing shield. Here the bars of the inverter meet the leads of the windings.',
    purpose:
      'It presses copper on copper, so that hundreds of amperes cross without heat, and it insulates the joints from the housing.',
    note: 'This is the point where motor and inverter are separated. Before anyone touches it, zero voltage must have been measured, because the capacitor above may still be charged.',
    wear: [
      ['Melted plastic around one screw', 'a joint with too little pressure.'],
      ['Jerking under load', 'a loose phase.'],
    ],
    service: [
      'The tightening torque is in the repair manual of Volkswagen. It is not public, so it is not shown here.',
    ],
  },
  resolver: {
    name: 'Rotor position sensor G713',
    material: 'Copper coils, plastic ring',
    what: 'A ring of small coils around the end of the rotor shaft. It works without touching the shaft.',
    purpose:
      'It reports the exact angle of the rotor. The inverter needs it to place the magnetic field a little ahead of the magnets.',
    note: 'A crankshaft sensor only counts passing teeth and needs a moving engine. This one knows the angle at standstill, which a car without clutch must have.',
    wear: [
      ['No drive, or jerking when starting off', 'no signal or a wrong one.'],
      ['Fault after replacing the sensor', 'its position was not taught again.'],
    ],
    service: [
      'Volkswagen SSP 811213: an inductive sensor with a sender wheel on the rotor, wired directly to the inverter JX1.',
    ],
  },
  tempsensor: {
    name: 'Winding temperature sensor G712',
    material: 'Thermistor, steel clip',
    what: 'A small probe between two coils of the stator. Its wires run to the inverter through the chamber of the bearing shield.',
    purpose:
      'It warns of overheating. The inverter lowers the current before the enamel on the copper or the magnets are harmed.',
    note: 'An engine measures the heat of its coolant. Here the sensor sits at the hot spot itself, as copper heats up within seconds.',
    wear: [
      ['Reduced power although the motor is cold', 'a broken wire or failed sensor.'],
      ['Reduced power on long climbs', 'real overheating, so check the coolant flow.'],
    ],
    service: ['Volkswagen SSP 811213: its resistance falls with heat, and the power is reduced from about 160 °C.'],
  },
  sensorloom: {
    name: 'Sensor wires and plug',
    material: 'Copper wires, plastic plug',
    what: 'Thin wires in the chamber of the bearing shield. They join both motor sensors to one black plug with a red lock.',
    purpose:
      'They carry signals of a few volts close beside bars with hundreds of volts. Their route and clips keep the two apart.',
    note: 'The wires are short, because the inverter sits right on top. On most engines, such signals travel through a meter of harness first.',
    wear: [
      ['Fault that comes and goes on rough roads', 'a plug that was not locked.'],
      ['Both sensor signals missing at once', 'this plug or its wires.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
