import type { DieselText } from '../../catalog';

export const wiring: DieselText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A sealed control unit on the intake side of the block. Every signal wire ends at one of its two plugs.',
    signal:
      'It reads the sensors, then works out fuel quantity, injection timing and boost for every single injection. Other computers in the car reach it over a data bus.',
    fault: 'The engine does not start, or runs with reduced power on default values.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A coil with a magnet, low on the block near the flywheel. It looks at a toothed ring that turns with the crankshaft.',
    signal:
      'Each passing tooth makes one wave of alternating voltage, below 1 V while cranking and far more at speed. A gap in the teeth marks the position of piston 1.',
    fault:
      'Without this signal there is no injection: the starter turns, but the engine does not fire or stops while driving.',
  },
  cam: {
    name: 'Camshaft position sensor',
    what: 'A Hall sensor on the cylinder head cover. It watches a trigger wheel on the camshaft.',
    signal:
      'It switches between 0 and 5 V. The crankshaft passes the same angle twice per cycle, and this signal tells compression from exhaust.',
    fault: 'Long cranking before the engine starts. Once running, many engines carry on without it.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A brass probe in the coolant outlet at the front of the cylinder head.',
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 300 Ω at 80 °C. The computer reads the voltage that is left over.',
    fault: 'Hard cold starts, wrong glow time, and a radiator fan that runs all the time.',
  },
  boost: {
    name: 'Boost pressure and temperature sensor',
    what: 'A small pressure cell with a temperature probe, plugged into the intake manifold behind the intercooler.',
    signal:
      'Pressure gives about 0.5 to 4.5 V. A second wire reports the air temperature, so the computer can work out the mass of air.',
    fault: 'Low power and black smoke, because fuel no longer matches the air.',
  },
  rail: {
    name: 'Rail pressure sensor',
    what: 'A steel cell screwed into the end of the fuel rail. It carries the full injection pressure.',
    signal:
      'A thin steel membrane bends by thousandths of a millimeter, and strain gauges on it turn that into 0.5 to 4.5 V for 0 to 2,000 bar.',
    fault: 'The engine stalls, will not start, or runs at a low fixed pressure.',
  },
  oil: {
    name: 'Oil pressure sensor',
    what: 'A threaded sender in the main oil gallery, on the side of the block near the oil filter.',
    signal: 'It reports the pressure behind the filter as a voltage, about 1 bar at hot idle and 4 bar at speed.',
    fault: 'A false warning, or none when it matters. Check with a mechanical gauge before driving on.',
  },
  knock: {
    name: 'Combustion noise sensor',
    what: 'A ring of piezo ceramic, bolted flat to the block between cylinders 2 and 3.',
    signal:
      'Each combustion shakes the block, and the ceramic turns that into a tiny voltage. The computer hears whether the small pilot injections arrive.',
    fault: 'A harder diesel knock when cold, since pilot injections are no longer corrected.',
  },
  exhaust: {
    name: 'Exhaust temperature sensor',
    what: 'A long probe that reaches into the exhaust gas just before the turbine.',
    signal: 'Two different metals joined at the tip make about 0.04 mV per degree, or 29 mV at 700 °C.',
    fault: 'Reduced power as a precaution, and the particulate filter no longer cleans itself.',
  },
  injectors: {
    name: 'Injector solenoids',
    what: 'A coil on top of every injector. It lifts a small valve, and fuel pressure then opens the needle.',
    signal:
      'About 80 V from the computer drives some 20 A through the coil in a fraction of a millisecond. A lower current then holds the valve open.',
    fault: 'One cylinder drops out: rough idle, less power and a fault code for that cylinder.',
  },
  glow: {
    name: 'Glow plug feeds',
    what: 'A push-on terminal at the outer end of each glow plug. The cylinder head is the way back for the current.',
    signal:
      'Each plug draws about 15 A at first and less as it heats, because its resistance rises. The computer switches every plug separately.',
    fault: 'White smoke and rough running after a cold start.',
  },
  metering: {
    name: 'Fuel metering valve',
    what: 'A solenoid valve on the high-pressure pump. It limits how much fuel the pump may draw in.',
    signal:
      'The computer pulses the current about 200 times a second. Longer pulses change the valve position and with it the rail pressure.',
    fault: 'Rail pressure swings, so the engine surges, stalls or switches to reduced power.',
  },
  egrvalve: {
    name: 'Exhaust recirculation valve',
    what: 'A small motor with gears on the exhaust side. It opens the way for exhaust gas back into the intake.',
    signal:
      'Two wires drive the motor in both directions. Three more belong to a position sensor that reports how far the valve is open.',
    fault: 'Stuck open, it brings black smoke and poor pulling. Stuck shut, it raises nitrogen oxides.',
  },
  throttle: {
    name: 'Intake flap',
    what: 'A motorized flap at the entrance of the intake manifold. It stands wide open most of the time.',
    signal:
      'It closes partly to draw in exhaust gas or heat the particulate filter, and fully for a smooth stop. A sensor reports its angle.',
    fault: 'The engine shakes as it stops, or lacks power if the flap jams.',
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
    signal:
      'It charges at about 14 V. Over the data wire the computer asks for more or less, for example less while the engine accelerates.',
    fault: 'The battery light comes on and the battery runs flat within an hour or so.',
  },
  vehicle: {
    name: 'Vehicle connector',
    what: 'The plug between the engine harness and the rest of the car.',
    signal:
      'It brings fused battery supply for the computer. A twisted pair of data wires talks to dashboard, gearbox and brakes at 500,000 bits per second.',
    fault: 'Without supply the engine is dead. With a data fault it often runs, but warning lights come on.',
  },
};
