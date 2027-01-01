import type { JetText } from '../../catalog';

export const wiring: JetText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'The blue box on the fan case, called FADEC. The cool air there suits its electronics. Every wire of the harness ends at one of its plugs.',
    signal:
      'It reads all sensors many times a second, compares them, and works out fuel flow, vane angles and valve positions for the thrust the pilot asks for.',
    fault:
      'If one half fails, the other takes over and a message is stored. Without both, the fuel valve closes and the engine stops.',
  },
  fanspeed: {
    name: 'Fan speed sensor',
    what: 'A coil with a magnet in a strut of the fan frame. Its tip looks at a toothed ring on the fan shaft.',
    signal:
      'Every passing tooth disturbs the magnetic field and makes one pulse, 30 per turn. At 5,000 rpm that is 2,500 pulses per second. Pilots read this speed as N1.',
    fault: 'The computer estimates fan speed from other readings and sets thrust less exactly.',
  },
  corespeed: {
    name: 'Core speed sensor',
    what: 'A coil with a magnet in the wall of the gearbox. It looks at the teeth of the gear that drives the generator.',
    signal:
      'The gears turn with the core, and every tooth makes one pulse. At 14,000 rpm of the core that is about 5,400 pulses per second. Pilots read this speed as N2.',
    fault: 'The start is stopped, because the computer cannot tell when to add fuel or shut the starter valve.',
  },
  inlet: {
    name: 'Inlet temperature sensor',
    what: 'A probe in the front of the fan case. It measures the air before the fan touches it.',
    signal:
      'A thin platinum wire has 100 Ω at 0 °C and about 108 Ω at 20 °C. Warm air is thinner, so the computer needs this value to work out the right fan speed.',
    fault: 'Thrust that does not match the other engine. Ice or a dead insect on the probe is enough.',
  },
  corein: {
    name: 'Compressor inlet sensor',
    what: 'A temperature probe near the front of the compressor case, where the air from the fan and the booster arrives.',
    signal:
      'It is a platinum wire too, with about 139 Ω at 100 °C. From this value and the core speed the computer works out the angle of the variable vanes.',
    fault: 'Vanes at a wrong angle: slow acceleration, or a loud bang when the air flow breaks down.',
  },
  coreout: {
    name: 'Compressor outlet sensor',
    what: 'A steel temperature probe in the combustor case, between two fuel nozzles. It stands in the compressed air just before it reaches the flame.',
    signal:
      'Two different metals joined at the tip make about 0.04 mV per degree, or 23 mV at 550 °C. The computer uses it to meter fuel and to watch the compressor.',
    fault: 'The computer falls back on a calculated value. A real rise often means dirty compressor blades.',
  },
  turbine: {
    name: 'Exhaust gas temperature probes',
    what: 'Eight probes in the case of the rear turbine, at its second row of vanes. One cable around the case joins them.',
    signal:
      'Each makes about 37 mV at 900 °C. Joined together they give an average, so one hot streak does not mislead the pilots. They know this reading as EGT.',
    fault:
      'One broken probe shifts the average a little. A reading near the limit usually means a worn engine, not a bad probe.',
  },
  vanes: {
    name: 'Vane position sensors',
    what: 'One on each of the two cylinders that turn the variable vanes of the compressor.',
    signal:
      'Alternating current feeds one coil. An iron rod that moves with the piston decides how much of it reaches a second and a third coil, so the computer knows the position exactly.',
    fault: 'If both disagree, the computer trusts the one that fits the speed of the core.',
  },
  oiltemp: {
    name: 'Oil temperature sensor',
    what: 'A probe on the pumps that bring the hot oil back from the bearings.',
    signal:
      'Its platinum wire has more resistance when warm: about 139 Ω at 100 °C. Up to 140 °C is normal here. The fuel then cools the oil in the heat exchanger.',
    fault: 'A slow rise points to a clogged heat exchanger, a sudden one to a failing bearing.',
  },
  oilpressure: {
    name: 'Oil pressure sensor',
    what: 'A steel pressure cell on the outside of the gearbox, close to the oil pumps.',
    signal:
      'It reports the pressure on the way to the bearings as 0.5 to 4.5 V. Below 90 kPa the pressure is too low, and the crew gets a warning.',
    fault:
      'With low pressure and a falling oil level, pilots shut the engine down. If only the pressure looks wrong, suspect the sensor.',
  },
  oillevel: {
    name: 'Oil level sensor',
    what: 'A sensor on the oil tank at the side of the fan case. A float inside follows the oil.',
    signal:
      'It reports the level as a voltage, from empty to full. The level drops a little after the start, because oil fills the pipes and bearings.',
    fault: 'A level that falls on every flight means a leak or a worn seal.',
  },
  vibration: {
    name: 'Vibration sensor',
    what: 'A ring of piezo ceramic, bolted to the front of the compressor case, near the main bearings.',
    signal:
      'Each shake squeezes the ceramic and makes a tiny voltage. The computer compares its rhythm with both shaft speeds, so it knows which rotor is out of balance.',
    fault: 'Suspect it only after the fan blades were checked for ice, dents and bird strikes.',
  },
  fuelflow: {
    name: 'Fuel flow meter',
    what: 'A meter under the metering unit. All fuel on its way to the nozzles passes through it.',
    signal:
      'The fuel turns a small wheel inside, and a coil counts its turns. At take-off about 4,500 kg pass per hour, and the aircraft adds up what each engine has used.',
    fault: 'A higher reading than on the other engine can be a worn engine, or a fuel leak behind the meter.',
  },
  metering: {
    name: 'Fuel metering valve',
    what: 'A small motor and a position sensor on the metering unit, behind the fuel pump.',
    signal:
      'Two wires drive the motor that moves the valve, and three report its position. The computer corrects it many times a second, until flow and thrust are right.',
    fault: 'Thrust that wanders or reacts late. If the wires break, the valve closes and the engine stops safely.',
  },
  bleed: {
    name: 'Bleed valve solenoids',
    what: 'One on each of the two valves in the bleed air pipes on top of the core.',
    signal:
      'At 28 V a solenoid lets a little compressed air reach the diaphragm of its valve, which then opens. Air does the heavy work, so the current stays below 1 A.',
    fault: 'The cabin gets too little air, or a warning of too much pressure appears. Often the valve sticks.',
  },
  igniters: {
    name: 'Ignition boxes',
    what: 'Two metal boxes on the fan case, one for each igniter. A thick, screened lead runs from each box to its igniter at the core.',
    signal:
      'Each box turns 115 V into several thousand volts and releases it as one or two strong sparks per second. Usually only one works, and they take turns from flight to flight.',
    fault: 'No light-up on one box, but a normal start on the other. You should hear the sparks clicking.',
  },
  starter: {
    name: 'Starter valve',
    what: 'A solenoid under the round valve in front of the air starter, with a switch that reports the position.',
    signal:
      'At 28 V it lets compressed air into the starter. The third wire tells the computer that the valve is open. At about half of full core speed the computer shuts it.',
    fault: 'The core does not turn, although air is available. A mechanic can open many of these valves by hand.',
  },
  alternator: {
    name: "Computer's own generator",
    what: 'A small generator with permanent magnets on the rear of the gearbox. It feeds only the engine computer.',
    signal:
      'It makes three alternating voltages, about 28 V at idle and more at speed. The computer turns them into direct current for itself.',
    fault: 'The computer switches to power from the aircraft without a pause, and stores a message.',
  },
  aircraft: {
    name: 'Aircraft connector',
    what: 'The round plug on top of the frame, where the pylon under the wing begins. All links to the aircraft pass here.',
    signal:
      'It brings 28 V for the start and 115 V for the igniters. A twisted pair of wires carries readings to the cockpit and commands back, at 100,000 bits per second.',
    fault: 'With no data from the cockpit the engine keeps running and holds its thrust.',
  },
};
