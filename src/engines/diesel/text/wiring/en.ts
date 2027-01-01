import type { DieselText } from '../../catalog';

export const wiring: DieselText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'The control unit for injection, boost, exhaust cleaning and glowing. All signal wires of the engine end at its plugs.',
    signal:
      'It reads the pedal and the sensors, and works out fuel, air and exhaust return for each stroke many times a second.',
    fault: 'The engine does not start, or runs with reduced power. After a replacement it must be matched to the car.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A Hall sensor in the rear seal flange. It looks at a ring of magnetic poles that turns with the crankshaft.',
    signal: 'Every pole switches the voltage between about 0 and 5 V. A gap in the ring tells where piston 1 is.',
    fault: 'The engine dies or does not start, although the starter turns.',
  },
  cam: {
    name: 'Camshaft position sensor',
    what: 'A Hall sensor in the cover, above a disc on the second camshaft.',
    signal:
      'One pulse per turn of the camshaft. It shows which cylinder comes next, and how far the adjuster has turned the camshaft.',
    fault: 'Long cranking and a fault code. The adjustment of the camshaft is switched off.',
  },
  airmass: {
    name: 'Air mass meter',
    what: 'A heated film at the start of the intake pipe, right behind the air filter.',
    signal:
      'It reports how much fresh air flows in. The computer uses it to set the exhaust return and to keep smoke away.',
    fault: 'Weak pulling, more smoke and a fault code. Check the pipe behind it for cracks first.',
  },
  boost: {
    name: 'Boost pressure sensor',
    what: 'A sensor on the housing in front of the charge air cooler.',
    signal:
      'Its voltage rises with the pressure, from about 0.5 to 4.5 V. The computer moves the vanes until the pressure fits.',
    fault: 'Reduced power and a fault code for boost. Look for a slipped pipe before you change it.',
  },
  chargetemp: {
    name: 'Air temperature before cooler',
    what: 'A probe in the air duct on the outside of the cooler.',
    signal:
      'Its resistance falls as the air gets hotter. Together with the second probe it shows how well the cooler works.',
    fault: 'A fault code. The computer uses a fixed value, and the engine may pull less.',
  },
  manifoldtemp: {
    name: 'Air temperature after cooler',
    what: 'A probe in the intake manifold, right in front of the head.',
    signal: 'Its resistance falls as the air gets warmer. The computer sets the pump of the charge air circuit by it.',
    fault: 'A fault code, and a pump that runs too much or too little.',
  },
  railpressure: {
    name: 'Rail pressure sensor',
    what: 'A sensor at the front end of the fuel rail. A steel membrane inside bends with the pressure.',
    signal:
      'About 0.5 V without pressure and 4.5 V near the maximum. The computer corrects the pressure with two valves.',
    fault: 'The engine does not start or stops. Never open the rail while the engine runs.',
  },
  fueltemp: {
    name: 'Fuel temperature sensor',
    what: 'A probe in the supply hose in front of the high-pressure pump.',
    signal:
      'Its resistance falls as the fuel warms up. The computer corrects the amount and protects the pump from fuel that is too hot.',
    fault: 'A fault code. The computer uses a fixed value.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A probe in the connection at the flywheel end of the head.',
    signal:
      'A few thousand ohms when cold, a few hundred when hot. It decides on glowing, and on when the coolant pump is switched on.',
    fault: 'Hard cold start, a wrong gauge, or a fan that runs all the time.',
  },
  oilpressure: {
    name: 'Oil pressure switches',
    what: 'Two switches on the oil filter module, one for each stage of the pump.',
    signal:
      'One closes at 0.3 to 0.6 bar, the other at 2.5 to 3.2 bar. The computer checks with them whether the stage is right.',
    fault: 'A warning in the display. Switch off at once and measure the pressure with a gauge.',
  },
  oillevel: {
    name: 'Oil level and temperature sensor',
    what: 'A sensor in the floor of the oil pan. It sends sound through the oil and waits for the echo.',
    signal:
      'It reports level and temperature as pulses on one wire. The display uses it for the oil level and the next service.',
    fault: 'Wrong warnings about the oil level. Check with the dipstick first.',
  },
  oxygen: {
    name: 'Oxygen sensor',
    what: 'A probe in front of the oxidation converter, with a heater inside.',
    signal:
      'It reports how much oxygen is left. The computer corrects air and fuel, and heats the filter for cleaning with it.',
    fault: 'More smoke and a fault code. The filter no longer cleans itself.',
  },
  nox: {
    name: 'Nitrogen oxide sensor',
    what: 'A probe behind the converter with a small computer of its own on the cable.',
    signal:
      'It measures nitrogen oxides and sends the value over the data bus. A second one sits behind the filter, outside this model.',
    fault: 'A warning for the exhaust system, and wrong amounts of reductant.',
  },
  gastemp: {
    name: 'Exhaust temperature probes',
    what: 'Three probes: before the turbine, behind the converter and behind the filter.',
    signal:
      'Their resistance changes with heat of several hundred degrees. They protect the turbo and guide the cleaning of the filter.',
    fault: 'No cleaning of the filter and less power. Do not swap them: they differ in length and bend.',
  },
  egrtemp: {
    name: 'Exhaust return temperature probe',
    what: 'A probe in the pipe between the exhaust cooler and the compressor.',
    signal: 'It shows whether the cooler works. The compressor must not get gas that is too hot.',
    fault: 'A fault code, and the exhaust return is switched off.',
  },
  filterpressure: {
    name: 'Filter pressure sensor',
    what: 'A sensor on a bracket at the head. Two thin pipes join it to the exhaust in front of and behind the filter.',
    signal: 'The difference between both sides shows how much soot the filter holds.',
    fault: 'Warning lamp for the filter. Check the pipes for cracks and blockage before you change the sensor.',
  },
  vaneposition: {
    name: 'Vane position sensor',
    what: 'A sensor in the lid of the vacuum capsule on the turbocharger.',
    signal: 'Its voltage follows the rod of the capsule. So the computer sees whether the vanes really move.',
    fault: 'Reduced power and a fault code for boost.',
  },
  throttle: {
    name: 'Throttle motor',
    what: 'The motor of the flap in front of the charge air cooler, with a sensor for its position.',
    signal: 'The computer turns the flap with pulses and sees its angle through the sensor.',
    fault: 'The flap stays open. The engine shakes when switched off, and the filter heats up badly.',
  },
  injectors: {
    name: 'Injectors',
    what: 'Four solenoid injectors in the middle of the cylinders. Here only their cables are shown.',
    signal:
      'The computer opens them with a short high pulse and then holds them with less. The length of the pulse sets the amount.',
    fault: 'Rough running on one cylinder. Never unplug them while the engine runs: the voltage is dangerous.',
  },
  glow: {
    name: 'Glow plugs with pressure sensor',
    what: 'Four glow plugs below the intake ports, each with its own sensor and a plug with four contacts.',
    signal:
      'Up to 11.5 V heats the rod to 1,000 °C. Two wires feed the sensor, one brings back the pressure in the cylinder.',
    fault: 'Hard cold start, or a code for one cylinder. Check first that the plug is fully seated.',
  },
  glowunit: {
    name: 'Glow plug control unit',
    what: 'A small box that switches the heavy current for the glow plugs. In the car it sits beside the engine, here on the cooler.',
    signal: 'It sends power in pulses and reports a failed plug to the engine computer.',
    fault: 'All glow plugs stay cold, and the engine starts badly in winter.',
  },
  metering: {
    name: 'Fuel metering valve',
    what: 'A valve at the inlet of the high-pressure pump.',
    signal: 'Without current it is open. The computer closes it with pulses until only the needed fuel gets in.',
    fault: 'The engine stops or does not start. Metal on its strainer means that the pump is breaking up.',
  },
  railvalve: {
    name: 'Rail pressure control valve',
    what: 'A valve at the flywheel end of the fuel rail.',
    signal:
      'Current holds it shut. It lets fuel escape to lower the pressure quickly, or to warm the fuel after a cold start.',
    fault: 'The engine does not start, because no pressure builds up.',
  },
  oilvalve: {
    name: 'Oil pressure control valve',
    what: 'A valve in the side of the block that switches the stage of the oil pump.',
    signal: 'With current the pump works in the low stage, without current in the high one.',
    fault: 'A fault code. The oil pressure stays high, which does no harm but costs some fuel.',
  },
  camvalve: {
    name: 'Camshaft control valve',
    what: 'An electromagnet in front of the camshaft adjuster.',
    signal: 'Pulses from the computer set how far its pin comes out, and so how far the camshaft turns.',
    fault: 'Codes P0011 or P0016 and less power.',
  },
  pumpvalve: {
    name: 'Coolant pump valve',
    what: 'A valve on top of the coolant pump.',
    signal: 'With current a sleeve slides over the wheel of the pump, and the coolant stands still.',
    fault: 'Without current the coolant always flows. The engine only warms up more slowly.',
  },
  vanes: {
    name: 'Boost control valve',
    what: 'A valve at the head that sends vacuum to the capsule of the turbocharger.',
    signal: 'Pulses set the vacuum between nothing and that of the pump. More vacuum closes the vanes.',
    fault: 'No boost at low speed, or too much. Check the hoses first.',
  },
  egrhigh: {
    name: 'Hot exhaust return motor',
    what: 'The motor of the valve at the intake manifold that returns hot exhaust.',
    signal: 'The computer turns the valve and reads its position from a sensor inside.',
    fault: 'A fault code. Soot makes the valve stick, open or shut.',
  },
  egrlow: {
    name: 'Cooled exhaust return motor',
    what: 'The motor of the valve behind the cooler for clean exhaust.',
    signal: 'The computer turns the valve and reads its position from a sensor inside.',
    fault: 'A fault code and a warning for the exhaust system.',
  },
  reductant: {
    name: 'Reductant injector',
    what: 'A solenoid valve on top of the exhaust module.',
    signal: 'Pulses set how much urea solution is sprayed in. Coolant keeps the valve from overheating.',
    fault:
      'A warning for the exhaust system and white crystals. Without repair the car refuses to start after a countdown.',
  },
  heater: {
    name: 'Breather heater',
    what: 'A heater in the outlet of the breather.',
    signal: 'It gets power at low temperatures and keeps water from freezing in the hose.',
    fault: 'In hard frost ice blocks the hose, and oil is pressed out of seals.',
  },
  flap: {
    name: 'Exhaust flap motor',
    what: 'The motor of the flap in the front pipe.',
    signal:
      'It closes the flap a little, until enough exhaust flows back through the cooler. A sensor reports the angle.',
    fault: 'Codes P0475, P0477 or P0478. The flap stays open, and the exhaust return works less.',
  },
  starter: {
    name: 'Starter',
    what: 'The electric motor with its solenoid, next to the flywheel.',
    signal: 'The thick cable comes straight from the battery. A thin wire switches the solenoid.',
    fault: 'A click or nothing at all. Disconnect the battery before you touch the thick cable: it has no fuse.',
  },
  alternator: {
    name: 'Alternator',
    what: 'The generator on the ribbed belt.',
    signal: 'It feeds the car with about 14 V. Over one wire the computer tells it how much to deliver.',
    fault: 'The battery lamp lights up. Measure the voltage at the battery with the engine running.',
  },
  vehicle: {
    name: 'Plug to the car',
    what: 'The plug that joins the loom of the engine with that of the car.',
    signal: 'It brings fused power and ground, and the two wires of the data bus to all other computers.',
    fault: 'Nothing works, or many fault codes appear at once.',
  },
};
