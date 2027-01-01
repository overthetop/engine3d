import type { VTwinText } from '../../catalog';

export const wiring: VTwinText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'The control unit for injection and ignition. It sits on the motorcycle, and here above the gearbox as an example.',
    signal:
      'It reads all sensors, and works out fuel and spark for each cylinder. The pin numbers of this drawing are only for counting. S&S uses a plug with 36 pins.',
    fault: 'The engine does not start, or stays in a safe mode. Check its supply, fuse and ground first.',
  },
  crank: {
    name: 'Crankshaft position sensor',
    what: 'A coil with a magnet, low at the front of the left crankcase half.',
    signal:
      'Each of the 30 teeth on the flywheel makes a pulse. The gap of two teeth shows where the pistons are. S&S asks for 90 to 120 in-lb at its screw.',
    fault: 'The engine turns but does not fire. Look for steel dust at the tip.',
  },
  map: {
    name: 'Manifold pressure sensor',
    what: 'A small pressure cell at the intake manifold, behind the throttle.',
    signal:
      'Its voltage rises with the pressure in the manifold, from about 1 V at idle to 4.5 V at full throttle. It is the main value for the amount of fuel.',
    fault: 'Rich running and black smoke, or poor pulling.',
  },
  throttle: {
    name: 'Throttle position sensor',
    what: 'A variable resistor on the end of the throttle shaft.',
    signal: 'About 0.5 V with the throttle closed, and up to 4.5 V when it is fully open.',
    fault: 'The engine stumbles when you open the throttle.',
  },
  air: {
    name: 'Intake air temperature sensor',
    what: 'A probe in the back plate of the air cleaner.',
    signal: 'Its resistance falls as the air gets warmer. The computer adds more fuel to cold, dense air.',
    fault: 'Small errors in the mixture, most of all in cold weather.',
  },
  headtemp: {
    name: 'Head temperature sensor',
    what: 'A probe in a boss of the front cylinder head, near the intake port.',
    signal: 'It replaces the coolant sensor of other engines. S&S asks for 10 to 12 ft-lb and some anti-seize.',
    fault: 'Hard starting when cold, or a rich mixture when warm.',
  },
  knock: {
    name: 'Knock sensor',
    what: 'A ring with a crystal, bolted to the rear cylinder head. S&S says that it only works there.',
    signal:
      'It makes a small voltage when the metal rings. If it hears knocking, the computer sets the spark later. S&S asks for 11 ft-lb.',
    fault: 'Less power, or knocking that nobody stops.',
  },
  lambdafront: {
    name: 'Oxygen sensor, front',
    what: 'A heated probe in the front exhaust pipe.',
    signal:
      'Its signal swings between about 0.1 and 0.9 V. The computer uses it to correct the fuel of the front cylinder. S&S asks for 30 to 44 ft-lb.',
    fault: 'More fuel used and uneven idle. Do not swap its plug with the rear one.',
  },
  lambdarear: {
    name: 'Oxygen sensor, rear',
    what: 'The same probe in the pipe of the rear cylinder.',
    signal: 'It works for the rear cylinder alone, as that one runs hotter and needs its own amount of fuel.',
    fault: 'The rear cylinder runs too rich or too lean. Look for leaks at the flange too.',
  },
  speed: {
    name: 'Vehicle speed sensor',
    what: 'A Hall sensor at the gearbox, above the teeth of a gear.',
    signal: 'It sends pulses while the motorcycle moves. The computer needs them to know when it may control the idle.',
    fault: 'Idle that goes up and down, or a speedometer that stands still. Clean steel dust off its tip.',
  },
  bank: {
    name: 'Bank angle sensor',
    what: 'A small box that notices when the motorcycle falls over. Its plug must point down.',
    signal: 'In a fall it makes the computer switch off fuel and spark.',
    fault: 'The engine does not start at all if the sensor is missing or mounted the wrong way.',
  },
  injectorfront: {
    name: 'Fuel injector, front',
    what: 'The valve that sprays fuel into the front intake port.',
    signal:
      'It gets 12 V from the relay. The computer connects the other wire to ground for a few thousandths of a second.',
    fault: 'The front cylinder misses. Check whether the plugs of front and rear are swapped.',
  },
  injectorrear: {
    name: 'Fuel injector, rear',
    what: 'The valve that sprays fuel into the rear intake port.',
    signal: 'It works like the front one, but at another time and with its own amount.',
    fault: 'The rear cylinder misses or gets too hot.',
  },
  coil: {
    name: 'Ignition coil',
    what: 'Two coils in one housing, one for each spark plug.',
    signal: 'It gets 12 V. When the computer cuts the current of a coil, its plug fires.',
    fault: 'One dead wire stops one cylinder. Without 12 V, neither of them fires.',
  },
  idle: {
    name: 'Idle air motor',
    what: 'A small stepper motor on the throttle body.',
    signal: 'It moves a cone in an air passage, step by step, and so keeps the idle at 950 to 1,050 rpm.',
    fault: 'Idle too high or too low. Carbon in the passage is the usual reason.',
  },
  releases: {
    name: 'Compression releases',
    what: 'The coils of the two small valves in the heads. They do not belong to the S&S wiring diagram.',
    signal: 'They get 12 V by a relay as long as the starter button is pressed.',
    fault: 'The starter turns slowly or stalls. Listen for a click at each head.',
  },
  starter: {
    name: 'Starter motor',
    what: 'The motor on the gearbox, with a thick cable from the battery. It is part of the motorcycle.',
    signal: 'It draws well over 100 A. The voltage of the battery should not fall below about 10 V.',
    fault: 'Only a click, or slow turning. Clean both ends of the cables first.',
  },
  regulator: {
    name: 'Alternator and regulator',
    what: 'The regulator of the alternator, on the left crankcase half here. It is part of the motorcycle.',
    signal: 'It turns the alternating current of the coils into about 14 V for the battery, and gives off heat.',
    fault: 'The battery goes flat or boils over. Measure at the battery at 3,000 rpm.',
  },
  vehicle: {
    name: 'Motorcycle plug',
    what: 'The connection to the rest of the motorcycle.',
    signal:
      'It brings 12 V that is always on, 12 V from the switch, and ground. Back go the relay, the warning lamp and the speed signal.',
    fault: 'Nothing works. Look at the fuse of 15 A, the relay and the ground first.',
  },
};
