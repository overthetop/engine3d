import type { TankText } from '../../catalog';

export const airElectric = {
  intakemanifolds: {
    name: 'Intake Manifolds',
    material: 'Cast aluminum',
    what: 'A box with six pipes on the outside of each bank.',
    purpose: 'It spreads the air from the turbocharger evenly to the six cylinders of its bank.',
    note: 'There is no cooler for the air, as in newer diesels. The intake valves stand on the cool side, away from the exhaust.',
    wear: [
      ['Whistle under load', 'a leaking gasket.'],
      ['Oil inside', 'the seal of a turbocharger.'],
    ],
    service: ['Manifolds: WP 0108. Cover the openings at once, so that nothing falls in.'],
  },
  intaketubes: {
    name: 'Intake Tubes',
    material: 'Aluminum, rubber hoses',
    what: 'An elbow and a hose from each turbocharger to its manifold.',
    purpose: 'They carry the pressed air forward. The rubber lets engine and turbocharger move.',
    note: 'Both banks have their own path, so a leak weakens only one side.',
    wear: [
      ['Black smoke, low power', 'a hose that slipped off.'],
      ['Dust in the intake', 'a loose clamp on the inlet side.'],
    ],
    service: ['After work on the intake, do the induction leak test of WP 0037.'],
  },
  heaters: {
    name: 'Intake Heaters',
    material: 'Cast aluminum, spark plug',
    what: 'A tube with a small burner in front of each manifold. Above it are a fuel nozzle and a spark plug.',
    purpose: 'For a cold start it burns a little fuel in the air of the engine, and so warms it.',
    note: 'Car diesels have glow plugs in the cylinders. This engine warms all its air with a flame instead.',
    wear: [
      ['Hard start in the cold', 'no spark or no fuel at the heater.'],
      ['White smoke after starting', 'a fuel valve that does not close.'],
    ],
    service: [
      'Spark test, WP 0023: the spark must jump a gap of 1/4 in (6 mm), bright and bluish white.',
      'The ignition coil gives a dangerous voltage. Never touch its lead while it works.',
    ],
  },
  exhaustmanifolds: {
    name: 'Exhaust Manifolds',
    material: 'Nickel alloy steel',
    what: 'Two pipes in the V for each bank, for three cylinders each.',
    purpose: 'They lead the burned gas to the turbocharger. Bellows let the hot pipes grow.',
    note: 'The pulses of three cylinders do not disturb each other. So the turbine gets more out of the gas.',
    wear: [
      ['Soot in the V', 'a leaking gasket or a cracked bellows.'],
      ['Hissing at each stroke', 'a loose nut.'],
    ],
    service: ['Nuts, WP 0174: 275 in-lb (31 Nm). Bracket 400–425 in-lb (45–48 Nm).'],
  },
  exhaustpipes: {
    name: 'Exhaust Pipes',
    material: 'Nickel alloy steel',
    what: 'Two pipes on each side, from the V round the last cylinder to the turbocharger.',
    purpose: 'They keep the pulses of the front and rear cylinders apart, right up to the turbine.',
    note: 'The smoke device of the tank sprays fuel in near here. The model leaves it out.',
    wear: [
      ['Glowing pipe, low power', 'late injection or a blocked turbine.'],
      ['Soot at a flange', 'a burned gasket.'],
    ],
    service: ['Exhaust manifolds and pipes: WP 0107.'],
  },
  turbos: {
    name: 'Turbochargers',
    material: 'Cast steel and aluminum',
    what: 'Two turbochargers at the rear corners, one for each bank.',
    purpose:
      'The exhaust gas turns the turbine, and the wheel on the same shaft presses 2,000 cubic feet (57 m³) of air a minute into the engine.',
    note: 'It has no flap and no moving vanes to limit the boost, unlike the turbochargers of the cars here. The sizes are matched instead.',
    wear: [
      ['Black smoke and low power', 'a stiff shaft or dirty wheels.'],
      ['Blue smoke, oil in the intake', 'worn seals.'],
    ],
    service: [
      'End play 0.0015–0.0060 in (0.04–0.15 mm). Behind the compressor wheel 0.0190–0.0220 in (0.48–0.56 mm).',
      'Nut of the compressor wheel, WP 0174: 600–660 in-lb (68–75 Nm). Drain tube 225–250 in-lb (25–28 Nm).',
    ],
  },
  exhaustoutlets: {
    name: 'Exhaust Outlets',
    material: 'Steel, with a dust nozzle',
    what: 'An elbow behind each turbine that turns the exhaust to the rear.',
    purpose: 'In each one the fast gas draws air from a small pipe, and with it the dust of the air cleaners.',
    note: 'It works like a jet pump, without any moving part. A car has nothing like it, as its air is never so dusty.',
    wear: [
      ['Air cleaners fill too fast', 'a blocked nozzle.'],
      ['Soot round the elbow', 'a loose clamp.'],
    ],
    service: ['Dust ejector system: WP 0083. Exhaust parts: WP 0107.'],
  },
  dustejector: {
    name: 'Dust Ejector Tubes',
    material: 'Aluminum, hoses',
    what: 'A tube along each edge of the deck, from the air cleaners to the exhaust.',
    purpose: 'It carries the coarse dust away, before it gets to the filters.',
    note: 'Dust is the worst enemy of a tank engine. It grinds down rings and cylinders.',
    wear: [
      ['Dust warning lamp', 'a full detector strip, or a leak in the intake.'],
      ['Filters full after a short drive', 'a leaking hose here, or a worn nozzle in the exhaust.'],
    ],
    service: ['Caps in the exhaust pipes keep gas and water from flowing back (WP 0004). Tubes and hoses: WP 0083.'],
  },
  starter: {
    name: 'Starter Motor',
    material: 'Steel housing, copper windings',
    what: 'An electric motor for 24 V at the left rear, with a solenoid on top.',
    purpose:
      'The solenoid pushes a pinion into the starter gears, and the motor turns the crankshaft until the engine fires. Then a one-way clutch lets go.',
    note: 'It works like the starter of a car, but it drives a gear of its own in the gear chamber, and not the rim of the flywheel.',
    wear: [
      ['Click but no turning', 'weak batteries or a bad contact.'],
      ['No response at all', 'the low voltage module blocks it; check the batteries.'],
    ],
    service: [
      'It turns 11.846 times for each turn of the crankshaft.',
      'Tag all its cables before you take them off (WP 0049).',
    ],
  },
  starterdrive: {
    name: 'Starter Gears',
    material: 'Hardened steel',
    what: 'An idler and a gear on the left of the gear chamber.',
    purpose: 'They pass the torque of the starter to the large gear of the crankshaft.',
    note: 'They turn with the engine all the time, in oil. Only the pinion of the starter moves in and out.',
    wear: [
      ['Starter spins, engine does not', 'the one-way clutch of the starter.'],
      ['Whine at the left rear', 'a worn idler.'],
    ],
    service: [
      'Backlash of the idler 0.004–0.009 in (0.10–0.23 mm), wear limit 0.012 in (0.30 mm). Repair: WP 0157.',
      'Nut of the starter gear, WP 0174: 300–325 lb-ft (407–441 Nm).',
    ],
  },
  generator: {
    name: 'Generator',
    material: 'Aluminum, oil-cooled',
    what: 'The large generator at the right rear, for 28 V and 650 A.',
    purpose:
      'It supplies radio, turret, lamps and batteries of the tank. It has no brushes, and the oil of the engine cools it.',
    note: 'It gives about 18 kW, as much as a dozen car alternators.',
    wear: [
      ['Needle stays in the yellow field', 'a broken cable, the regulator or the generator.'],
      ['Generator very hot', 'a blocked oil hose.'],
    ],
    service: [
      'It turns 3.2 times as fast as the crankshaft.',
      'Oil pressure in the generator at idle, WP 0021: 100 ± 10 psi (6.9 bar).',
      'Nuts of the adapter 33–38 lb-ft (45–52 Nm), band clamp 50 in-lb (5.6 Nm).',
    ],
  },
  generatordrive: {
    name: 'Generator Gears',
    material: 'Hardened steel',
    what: 'An idler and a small gear on the right of the gear chamber.',
    purpose: 'They take the drive from the crankshaft, and turn the generator at up to 7,700 rpm.',
    note: 'No belt could pass on so much power for long in the heat of a tank.',
    wear: [
      ['Generator stands still, engine runs', 'a broken shaft or coupling.'],
      ['Whine at the right rear', 'a worn idler.'],
    ],
    service: ['Generator drive repair: WP 0156. Test on the engine: WP 0039.'],
  },
  fireextinguisher: {
    name: 'Fire Extinguisher Tube',
    material: 'Steel tube',
    what: 'A thin tube along the V with four small nozzles.',
    purpose:
      'It belongs to the fire extinguisher of the vehicle. If there is a fire, it spreads the agent over the engine.',
    note: 'Fuel, oil and a red-hot exhaust lie close together here. So the engine has this built in.',
    wear: [
      ['Nozzle blocked', 'dirt or paint; blow it through.'],
      ['Tube rubs on a hose', 'a missing clamp.'],
    ],
    service: ['Tube replacement: WP 0097.'],
  },
  harness: {
    name: 'Wiring Harness',
    material: 'Black cables with number bands',
    what: 'The cables and plugs of the engine, led along the coolers and the oil pan to plugs on the deck.',
    purpose:
      'It connects sensors, starter, generator and heaters with the tank. One pull of a few plugs sets the engine free.',
    note: 'No computer runs this engine. With the fuel on and the engine turning, it needs no current at all.',
    wear: [
      ['False reading on a gauge', 'swapped wires or a broken one.'],
      ['Starter dead, lamps bright', 'a bad plug on the deck.'],
    ],
    service: [
      'The wires have number bands, such as 54A for the fuel shut-off. The diagrams are in WP 0056.',
      'Disconnect the three battery ground cables first. Some wires are live even with the master switch off.',
    ],
  },
} satisfies Partial<TankText['parts']>;
