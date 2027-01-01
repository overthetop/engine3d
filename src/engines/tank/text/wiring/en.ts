import type { TankText } from '../../catalog';

export const wiring: TankText['wiring'] = {
  unit: {
    name: 'Engine disconnect plug',
    what: 'The plug on the deck that joins the signal wires of the engine to the tank. There is no engine computer.',
    signal:
      'It only passes signals on. The manual marks its pins with letters, and these follow here with each device. The pin numbers of this drawing are only for counting.',
    fault: 'Several gauges dead at once. Look for bent or green pins.',
  },
  oilpressure: {
    name: 'Oil pressure transmitter',
    what: 'A sender on an elbow at the oil gallery of the crankcase, on the right.',
    signal: 'Circuit 36, pin F. The gauge should show at least 15 psi at 700 rpm, and 40 to 70 psi at 2,400 rpm.',
    fault: 'The gauge shows nothing or full scale. Check with a mechanical gauge before you open the engine.',
  },
  oillow: {
    name: 'Low oil pressure switch',
    what: 'A switch on a pipe reducer, in the side of the damper housing.',
    signal:
      'Circuit 509L, pin N. It closes at 11 ± 2 psi and lights the warning lamp, together with the switch for hot oil.',
    fault: 'Lamp on with good pressure: a faulty switch or a worn wire that touches metal.',
  },
  oiltemp: {
    name: 'Oil temperature transmitter',
    what: 'A probe in a bushing, in the side of the damper housing.',
    signal: 'Circuit 33, pin H. Normal oil temperature is 180 °F (82 °C), and the highest allowed is 250 °F (121 °C).',
    fault: 'A cold reading on a warm engine. Swapped wires also give false readings, so tag them.',
  },
  oilhot: {
    name: 'High oil temperature switch',
    what: 'A switch screwed into the side of the damper housing, next to the transmitter.',
    signal: 'Circuit 509L, pin N. It closes at 245 ± 5 °F (118 °C) and lights the same lamp as low oil pressure.',
    fault: 'Lamp on: read both gauges to see which of the two it is.',
  },
  dust: {
    name: 'Dust detector switches',
    what: 'A pressure switch on a bracket at each turbocharger.',
    signal:
      'Air from the intake passes a filter strip. If dust clogs the strip, the pressure changes, a small plunger pops up, and a lamp lights.',
    fault: 'Lamp on: clean the strip and look for a leak ahead of the turbocharger.',
  },
  water: {
    name: 'Water drain control',
    what: 'A small box on the fuel/water separator. Its two probes feel the water, and it opens the drain valve.',
    signal:
      'Circuit 531 and ground. In the test of WP 0042 it switches 24 V to the valve, and keeps it open for 18 ± 3 seconds.',
    fault: 'Water reaches the injection pump, or fuel drains all the time. Never pull the probes off the box.',
  },
  fuelstop: {
    name: 'Fuel shut-off',
    what: 'A solenoid in the injection pump that cuts the fuel, and so stops the engine.',
    signal: 'Circuit 54A, pin B, with 24 V. You can hear it click when the switch is used.',
    fault:
      'No click: the engine does not stop by the switch. Use the manual shut-off. WP 0013 says to replace the pump.',
  },
  heatercoil: {
    name: 'Heater ignition coils',
    what: 'One coil for the spark plug of each intake heater.',
    signal: 'Circuit 486 on pin A of the plug, and ground. 24 V come in. The output is high enough to hurt or kill.',
    fault: 'No bluish white spark over 1/4 inch: replace the coil and its lead.',
  },
  heatervalve: {
    name: 'Heater fuel valve',
    what: 'A solenoid valve at the front that lets fuel to both intake heaters.',
    signal:
      'Circuit 486, like the coils. It clicks when the heater switch is used. A second valve at the rear hangs on the harness of the transmission.',
    fault: 'No flame in the heaters, or fuel in the intake when the valve leaks.',
  },
  hours: {
    name: 'Hour meter',
    what: 'A counter on the deck that adds up the running time of the engine.',
    signal: 'Circuit 530 and ground. It runs as soon as the generator gives current.',
    fault: 'It stands still: check the generator first, then the wire, and the meter last.',
  },
  lowvoltage: {
    name: 'Low voltage module',
    what: 'A box on the deck that protects starter and batteries.',
    signal:
      'Circuit 14 asks for the start. Below 12.3 V it refuses. Its pins B and D, circuit 14A, go straight to the starter, and are not in this drawing.',
    fault: 'No cranking with weak batteries is normal. With good ones, check the plug and its ground.',
  },
  starter: {
    name: 'Starter',
    what: 'The motor at the left rear, with its solenoid on top.',
    signal:
      'Two cables of circuit 81 bring the current from the batteries, and two more lead it back. The thin wire, circuit 14A, switches the solenoid and comes from the low voltage module.',
    fault: 'It clicks but does not turn: bad contact or weak batteries.',
  },
  power: {
    name: 'Starter disconnect plugs',
    what: 'The plugs on the deck where the heavy cables of the starter end.',
    signal:
      'Pins B and E of one plug bring circuit 81, those of the other are ground. Two cables each share the current.',
    fault: 'Slow cranking and a hot plug: loose or burned contacts.',
  },
  generator: {
    name: 'Generator',
    what: 'The brushless generator at the right rear, for 28 V and 650 A. The regulator sits in the tank.',
    signal:
      'Circuit 1 feeds its field. Circuits 533 and 534 tell the regulator about voltage and current. A heavy cable carries the output.',
    fault: 'The needle stays in the yellow field. Check cables and regulator before you change the generator.',
  },
  transmission: {
    name: 'Transmission plug',
    what: 'The plug where the harness of the transmission joins that of the engine.',
    signal:
      'It passes on circuits 321 and 324 for oil pressure and temperature, 509L for the lamp, 486 for the rear heater valve, and 14 for the neutral switch.',
    fault: 'The engine does not crank in neutral: look at this plug too.',
  },
};
