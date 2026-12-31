import type { M47Text } from '../../catalog';

export const wiring: M47Text['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'The control unit for injection, boost and glowing. All signal wires of the engine end at its plugs.',
    signal:
      'It reads the pedal and the sensors, and works out the fuel for each cylinder. Then it opens the injectors and sets the vacuum valves.',
    fault: 'The engine does not start, or runs on default values with reduced power.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A Hall sensor in the cap of the rear oil seal. It looks at a wheel with marks and a gap on the crankshaft.',
    signal: 'Every tooth switches the voltage between about 0 and 5 V. The gap tells the computer where piston 1 is.',
    fault: 'The engine dies or does not start, although the starter turns.',
  },
  cam: {
    name: 'Camshaft position sensor',
    what: 'A Hall sensor in the cover, above a disc on the intake camshaft.',
    signal:
      'One pulse for each turn of the camshaft. It shows whether cylinder 1 or cylinder 4 is about to fire, because both pistons are at the top.',
    fault: 'Long cranking and a fault code. Once the engine runs, it often keeps running.',
  },
  airmass: {
    name: 'Air mass meter',
    what: 'A heated film in the pipe between the air filter and the turbo.',
    signal:
      'The more air flows past, the more current the film needs to stay hot. The computer limits the fuel so that there is no smoke, and sets the return of exhaust.',
    fault: 'Weak pulling and higher consumption. If it feels better with the plug pulled off, the meter is suspect.',
  },
  boost: {
    name: 'Boost pressure sensor',
    what: 'A pressure sensor on top of the intake manifold.',
    signal:
      'It gives about 0.5 to 4.5 V, rising with the pressure. The computer moves the vanes of the turbo until the pressure fits.',
    fault: 'Reduced power and a fault code for boost. Check for a split hose before you change the sensor.',
  },
  chargetemp: {
    name: 'Charge air temperature sensor',
    what: 'A probe in the pipe that brings the cooled air to the intake manifold.',
    signal:
      'Its resistance falls as the air gets warmer: about 2,500 Ω at 20 °C. Warm air is thinner, so the computer allows less fuel.',
    fault: 'A little more smoke or a little less power. Many drivers notice nothing.',
  },
  rail: {
    name: 'Rail pressure sensor',
    what: 'A steel membrane at the front end of the fuel rail. It bends a tiny amount under the pressure.',
    signal:
      'It gives about 0.5 V without pressure and about 4.5 V near the top of its range. The computer compares this with the target many times per second.',
    fault: 'The engine starts badly, stalls or runs with limited power.',
  },
  fueltemp: {
    name: 'Fuel temperature sensor',
    what: 'A probe in the fuel line just before the high-pressure pump.',
    signal:
      'Its resistance falls as the fuel warms: about 2,500 Ω at 20 °C. Warm fuel is thinner, so the computer corrects the amount and protects the pump from fuel that is too hot.',
    fault: 'Slightly less power, or a fault code. Often it is only the plug.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A probe at the rear of the cylinder head, on the intake side.',
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 200 Ω at 100 °C. It decides how long the plugs glow.',
    fault: 'Bad cold starts, a wrong gauge or a fan that never stops.',
  },
  oilpressure: {
    name: 'Oil pressure switch',
    what: 'A simple contact in the housing of the oil filter.',
    signal:
      'It connects its wire to the engine as long as there is no pressure. Once the oil pushes, the contact opens and the red light goes out.',
    fault: 'The light comes on. Stop and check the oil level before you blame the switch.',
  },
  oillevel: {
    name: 'Oil level sensor',
    what: 'A probe in the floor of the rear, deep end of the oil pan. It has no moving pieces.',
    signal: 'It is heated briefly and then cools down. Oil cools it faster than air does, so the time shows the level.',
    fault: 'A yellow oil light although the level is right. Trust the dipstick.',
  },
  injectors: {
    name: 'Injectors',
    what: 'Four solenoid valves on top of the injectors, in the middle of the cover.',
    signal:
      'A kick of about 80 V and 20 A opens the valve in a fraction of a thousandth of a second. A smaller current then holds it.',
    fault: 'One cylinder shakes or knocks. Never touch the plugs while the engine runs: the voltage is dangerous.',
  },
  glow: {
    name: 'Glow plugs',
    what: 'Four heating rods below the intake ports, each with a single wire. The current returns through the metal of the engine.',
    signal:
      'The control unit sends pulses of 12 V that work like a steady 6 V. When cold, each one draws well over 10 A at first.',
    fault: 'Smoke and shaking after a cold start. A good plug has less than about 1 Ω.',
  },
  glowunit: {
    name: 'Glow plug control unit',
    what: 'The box below the intake manifold that switches the four glow plugs.',
    signal:
      'A thick cable brings battery current. The computer sends the request over one wire, and the box answers on it which plug has failed.',
    fault: 'All four plugs stay cold, with bad starts in frost. Check its battery cable first.',
  },
  metering: {
    name: 'Fuel metering valve',
    what: 'A solenoid valve on the rear of the high-pressure pump.',
    signal:
      'The computer pulses the current. The longer each pulse lasts, the further the valve moves. This sets how much fuel reaches the plungers.',
    fault: 'The rail pressure swings or stays low, and the engine may stall.',
  },
  railvalve: {
    name: 'Rail pressure valve',
    what: 'A solenoid valve at the rear end of the fuel rail.',
    signal:
      'It lets fuel flow back to the tank when the pressure is too high, for example when the driver lifts off. More current keeps it closed more firmly.',
    fault: 'If it leaks, the pressure for starting is not reached.',
  },
  vanes: {
    name: 'Boost control valve',
    what: 'A vacuum valve on the exhaust side of the block, close to the turbo.',
    signal:
      'The computer pulses the current about 300 times per second. The valve then passes on more or less vacuum, and the capsule moves the vanes of the turbo.',
    fault: 'Too much or too little boost. Cracked vacuum hoses give the same trouble.',
  },
  egrvalve: {
    name: 'Exhaust recirculation valve control',
    what: 'A vacuum valve on the left side of the engine, beside the housing of the oil filter.',
    signal:
      'It passes vacuum to the capsule on the recirculation valve. The air mass meter shows the computer how much exhaust is taking the place of fresh air.',
    fault: 'Smoke, slow response or a fault code for the air mass.',
  },
  swirl: {
    name: 'Swirl flap valve',
    what: 'A vacuum valve on the outside of the intake manifold.',
    signal:
      'It is either on or off. With vacuum, the capsule shuts the flaps at low speed. Without it, a spring keeps them open.',
    fault: 'Less torque at low speed or more soot. A leaking capsule does the same.',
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
    what: 'A thick cable to the battery plus and one data wire for the regulator.',
    signal: 'With the engine running, the battery should get about 14 V. The computer can ask for more or less.',
    fault: 'The battery light comes on, and the battery runs flat within an hour or so.',
  },
  vehicle: {
    name: 'Vehicle connector',
    what: 'The plug between the engine harness and the rest of the car.',
    signal:
      'It brings fused battery supply. A pair of data wires links the engine to the gearbox, the brakes and the dashboard at 500,000 bits per second.',
    fault: 'Without supply the engine is dead. With a data fault, several warning lights come on together.',
  },
};
