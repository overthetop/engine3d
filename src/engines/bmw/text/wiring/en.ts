import type { BmwText } from '../../catalog';

export const wiring: BmwText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A control unit of the type MS S54 with two processors, each working with 32 bits. All signal wires end at its plugs.',
    signal:
      'One processor handles air, throttles and ignition. The other handles fuel mixture and emissions, and watches for misfires. Both use the same signals, up to 8,000 rpm.',
    fault: 'The engine does not start, or runs on default values with reduced power.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A coil with a magnet at the rear of the block. It looks at a steel wheel on the last counterweight, with room for 60 teeth, of which two are missing.',
    signal: 'Each of the 58 teeth makes one wave of alternating voltage. The gap tells the computer where piston 1 is.',
    fault: 'Without this signal there is no spark and no fuel. The starter turns, but nothing happens.',
  },
  cam: {
    name: 'Camshaft position sensors',
    what: 'Two Hall sensors at the rear of the cylinder head, one behind each camshaft.',
    signal:
      'The wheel on the intake camshaft has 6 lugs and the one on the exhaust camshaft 7. Each lug switches the voltage, so the computer sees how far VANOS has turned the camshaft.',
    fault: 'Long cranking, weak pulling and a fault code for VANOS, which then stays in its rest position.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A brass probe in the pipe that returns the hot coolant from the cylinder head.',
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 300 Ω at 80 °C. The computer feeds it with 5 V and reads what is left over.',
    fault: 'Hard starting, high fuel consumption, or a radiator fan that never stops.',
  },
  air: {
    name: 'Air mass meter',
    what: 'A hot film in the stream of air behind the air filter, with a small probe for the air temperature.',
    signal:
      'The film is held 180 °C above the temperature of the air. The more air passes, the more current that takes, and this gives the mass of air directly.',
    fault: 'Rough idle and less power, often because of oil or dust on the film.',
  },
  position: {
    name: 'Throttle position sensor',
    what: 'A potentiometer on the end of the shaft that turns all six throttles.',
    signal:
      'A wiper on a resistor track gives about 0.5 V with closed throttles and 4.5 V when they are wide open. A second sensor in the throttle motor must agree.',
    fault: 'A warning light and a gentle emergency mode, because the computer no longer trusts the throttle angle.',
  },
  oillevel: {
    name: 'Oil level and temperature sensor',
    what: 'A heated probe in the deep part of the oil pan. It has no moving pieces.',
    signal:
      'It is warmed briefly and then cools down. Oil cools it faster than air does, so the time shows the level. In between it reports the oil temperature.',
    fault: 'No level reading on the dashboard. The redline lights may also stay on, as if the oil were cold.',
  },
  oilpressure: {
    name: 'Oil pressure switch',
    what: 'A simple contact, screwed into the housing of the oil filter.',
    signal:
      'The contact is closed without pressure and lights the red warning lamp. A few tenths of a bar are enough to open it.',
    fault: 'A lamp that glows without reason, or oil on the plug. Check the pressure with a gauge before driving on.',
  },
  knock: {
    name: 'Knock sensors',
    what: 'Three rings of piezo ceramic, bolted to the block. Each listens to two neighboring cylinders.',
    signal:
      'Knocking makes the block ring at several thousand vibrations per second, and the ceramic turns that into a tiny voltage. The computer then fires that cylinder later.',
    fault:
      'Less power, since the ignition stays late as a precaution. A sensor that sits loose or on dirt hears nothing.',
  },
  lambda: {
    name: 'Oxygen sensors before the converters',
    what: 'One heated probe in each exhaust manifold, where the gas of three cylinders comes together.',
    signal:
      'The ceramic tip gives about 0.1 V with too much air and 0.9 V with too much fuel. The computer steers the mixture back and forth around the ideal.',
    fault: 'Higher consumption, rough idle and a smell of fuel. Old sensors react slowly.',
  },
  lambdacat: {
    name: 'Oxygen sensors after the converters',
    what: 'A second probe behind each catalytic converter. It checks what the converter has done with the gas.',
    signal:
      'Behind a healthy converter the voltage hardly moves. If it swings like that of the first sensor, the converter no longer works.',
    fault: 'An engine warning light. The car usually drives as before.',
  },
  injectors: {
    name: 'Injectors',
    what: 'Six solenoid valves with four fine holes each, one above every intake port.',
    signal:
      'The computer grounds one injector at a time. It opens for about 2 to 20 thousandths of a second, against a fuel pressure of 5 bar.',
    fault: 'One cylinder drops out: a shaking idle, less power and a fault code for that cylinder.',
  },
  coils: {
    name: 'Ignition coils',
    what: 'Six coils, each pushed directly onto its spark plug. There are no long ignition cables.',
    signal:
      'About 8 A flow through the primary winding. When the computer cuts them off, the secondary winding jumps to some 30,000 V, and the plug sparks.',
    fault: 'Misfires under load. Swapping two coils shows whether the fault moves with them.',
  },
  vanos: {
    name: 'VANOS solenoid valves',
    what: 'Four valves in one block at the front edge of the VANOS unit, two for each camshaft. One lets oil in, the other lets it out.',
    signal:
      'The computer pulses the current many times per second. The valves let oil at 100 bar to one side of a piston or to the other.',
    fault: 'Rattling, uneven idle and a flat spot at medium speed. Often only the seals or a plug are to blame.',
  },
  throttle: {
    name: 'Throttle motor',
    what: 'An electric motor with a gear, below cylinders 4 and 5. It turns the shaft of all six throttles.',
    signal:
      'Two wires drive it in both directions, three more report its angle. It opens the throttles completely in about 0.11 s.',
    fault: 'A warning light and reduced power, mostly from worn plastic gears.',
  },
  idle: {
    name: 'Idle air valve',
    what: 'A rotary valve below the throttles of cylinders 2 and 3. It lets air past them through a separate pipe.',
    signal:
      'Two windings pull a rotary slide in opposite directions. The ratio of their pulses sets the opening, and with it an idle speed near 900 rpm.',
    fault: 'The engine stalls at traffic lights or idles too fast. Cleaning the valve often helps.',
  },
  starter: {
    name: 'Starter connections',
    what: 'A heavy cable straight from the battery, and a thin wire that tells the solenoid to engage.',
    signal:
      'The thin wire carries a few amps. The cable, 35 mm² thick, then feeds several hundred amps, so any poor contact costs cranking speed.',
    fault: 'Only a click, or slow cranking. Often it is a loose nut or a corroded cable, not the motor.',
  },
  alternator: {
    name: 'Alternator connections',
    what: 'A thick cable to the battery plus and one thin wire for the regulator.',
    signal: 'It charges at about 14 V. Through the thin wire the computer sees whether it is charging.',
    fault: 'The battery light comes on, and the battery runs flat within an hour or so.',
  },
  vehicle: {
    name: 'Vehicle connector',
    what: 'The plug between the engine harness and the rest of the car.',
    signal:
      'It brings fused battery supply. Two twisted data wires carry messages to the dashboard and the stability control, at 500,000 bits per second.',
    fault: 'Without supply the engine is dead. With a data fault it often runs, but warning lights come on.',
  },
};
