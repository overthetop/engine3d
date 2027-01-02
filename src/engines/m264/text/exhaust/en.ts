import type { M264Text } from '../../catalog';

export const exhaust = {
  manifoldgasket: {
    name: 'Manifold Gasket',
    material: 'Several layers of steel',
    what: 'A long gasket between the head and the exhaust manifold, with a hole for each of the four ports.',
    purpose: 'It seals hot gas while the manifold grows and shrinks with the heat. Its layers can slide on each other.',
    note: 'A small leak here costs boost, since gas escapes before it reaches the turbine. It also upsets the first oxygen sensor.',
    wear: [
      ['Ticking when cold that fades when warm', 'a leaking gasket.'],
      ['Soot at a port', 'gas escapes there.'],
    ],
  },
  exhaustmanifold: {
    name: 'Exhaust Manifold',
    material: 'Heat-resistant cast steel',
    what: 'Four pipes of cast steel on the exhaust side. They join in pairs on their way to the turbocharger.',
    purpose: 'It leads the gas to the turbine and keeps it hot. Cylinders 1 and 4 share one way, 2 and 3 the other.',
    note: 'The exhaust pulses of one pair never disturb each other. Each reaches the turbine with its full force, which helps at low speed.',
    wear: [
      ['Ticking and smell of exhaust', 'a crack or a broken stud.'],
      ['Less power at low speed', 'a crack between the two ways.'],
    ],
  },
  turbohousing: {
    name: 'Turbocharger',
    material: 'Cast steel housing, twin scroll',
    what: 'The hot side of the turbocharger and its bearing housing. Two snail-shaped ducts lie side by side.',
    purpose:
      'The exhaust gas blows onto the turbine wheel and turns it. Oil feeds the bearings, and coolant takes the heat away.',
    note: 'Two ducts, one for each pair of cylinders, keep the pulses apart up to the wheel. The torque of 370 Nm is there from 1,800 rpm.',
    wear: [
      ['Blue smoke after idling', 'oil leaks past the shaft.'],
      ['Howling under load', 'worn bearings.'],
    ],
  },
  compressorhousing: {
    name: 'Compressor Housing',
    material: 'Cast aluminum',
    what: 'The cold side of the turbocharger at the front. The air enters in the middle and leaves through a wide pipe that points down.',
    purpose:
      'The compressor wheel throws the air outward. The growing duct slows the air down and turns its speed into pressure.',
    note: 'It is larger than the turbine beside it. A plate cast onto its top carries the motor of the wastegate, far from the hot side.',
    wear: [
      ['Whistling under load', 'a leak at the outlet.'],
      ['Oil in the outlet', 'the shaft seal or the oil separator.'],
    ],
  },
  rotor: {
    name: 'Turbo Shaft with Wheels',
    material: 'Nickel alloy and aluminum',
    what: 'Two wheels on one shaft inside the turbocharger. One sits in the hot gas, the other in the fresh air.',
    purpose:
      'The gas turns one wheel, and the other presses air into the engine. The shaft floats on a thin film of oil.',
    note: 'It turns many times faster than the engine and glows at one end. A stop right after a fast drive leaves it without oil.',
    wear: [
      ['Scraping noise', 'a wheel touches its housing.'],
      ['Play at the shaft', 'worn bearings from old oil.'],
    ],
  },
  wastegate: {
    name: 'Wastegate Actuator',
    material: 'Electric motor with gears',
    what: 'A small electric motor on top of the compressor housing. A rod leads from it to a flap at the turbine.',
    purpose:
      'It opens the flap to send gas past the turbine when there is enough boost. So the pressure never gets too high.',
    note: 'The maker names the electric drive. It can also open the flap at idle, when a vacuum can would have no force.',
    wear: [
      ['Too little boost', 'the flap does not close.'],
      ['Metallic rattle when lifting off', 'play in the rod.'],
    ],
  },
  bypassvalve: {
    name: 'Blow-Off Valve',
    material: 'Solenoid with a flat valve',
    what: 'A flat round valve on the side of the compressor housing. A magnet opens it.',
    purpose:
      'When the driver lifts off, the throttle shuts and the air has nowhere to go. The valve opens a way back to the compressor inlet.',
    note: 'Without it, the air would hit the turning wheel and brake it. You would hear a flutter, and the next boost would come late.',
    wear: [
      ['Fluttering on lifting off', 'the valve sticks.'],
      ['Weak boost', 'the valve does not close tightly.'],
    ],
  },
  oilfeed: {
    name: 'Turbo Oil Feed Line',
    material: 'Steel pipe',
    what: 'A thin steel pipe from the block over the top of the turbocharger. It ends above the bearings.',
    purpose: 'It brings fresh oil under pressure to the shaft. Without oil the bearings fail within seconds.',
    note: 'The pipe passes close to hot parts. A leak here can drip onto the exhaust, so the screws matter.',
    wear: [
      ['Blue smoke or a burnt smell', 'oil drips onto the turbine.'],
      ['Howling turbocharger', 'the pipe is clogged with carbon.'],
    ],
    service: [
      'Recall 20V364 on other cars with this engine: the screws of this line and of the return line get 10 Nm. The GLE is not on the list.',
    ],
  },
  oilreturn: {
    name: 'Turbo Oil Return Line',
    material: 'Steel pipe with a flexible piece',
    what: 'A wide pipe from the bottom of the turbocharger down to the crankcase.',
    purpose: 'The oil runs back to the pan by its own weight. It is hot and full of foam, so the pipe has to be wide.',
    note: 'If it is narrowed or the crankcase has too much pressure, oil backs up and pushes past the shaft seals into the exhaust.',
    wear: [
      ['Blue smoke without worn bearings', 'the return line is blocked.'],
      ['Oil below the turbocharger', 'a leaking flange.'],
    ],
    service: [
      'Recall 20V364 on other cars with this engine: 10 Nm for the screws, after the air pipe and the bracket are off. The GLE is not on the list.',
    ],
  },
  turbocoolant: {
    name: 'Turbo Coolant Lines',
    material: 'Steel pipes',
    what: 'Two pipes that lead coolant into the bearing housing of the turbocharger and back to the block.',
    purpose:
      'Coolant carries the heat of the turbine away from the bearings. This keeps the oil from turning into carbon.',
    note: 'After the engine stops, warm coolant rises by itself and keeps flowing for some minutes. No driver has to let the engine idle.',
    wear: [
      ['Falling coolant level and a sweet smell', 'a leaking banjo bolt.'],
      ['Carbon in the bearings', 'a blocked pipe.'],
    ],
  },
  turbobracket: {
    name: 'Turbocharger Bracket',
    material: 'Forged steel',
    what: 'A strong arm from the bearing housing of the turbocharger to the side of the block.',
    purpose:
      'It carries the weight of the turbocharger. Without it, every bump in the road would pull at the glowing exhaust manifold.',
    note: 'The bolt hole at the turbocharger has some play, because the hot parts grow. Tighten it last, when nothing is under tension.',
    wear: [
      ['Crack in the exhaust manifold', 'the bracket is loose or was left out.'],
      ['Rattle on rough roads', 'a missing bolt.'],
    ],
  },
  hotpipe: {
    name: 'Hot Charge Air Hose',
    material: 'Rubber with a fabric layer',
    what: 'The thick hose from the outlet of the compressor to the charge air cooler.',
    purpose:
      'It leads the compressed air to the cooler. Compressing heats the air to well over 100 °C, so the rubber needs fabric inside.',
    note: 'The folds near the compressor let the engine move while the cooler stays still. The way of this hose is an estimate.',
    wear: [
      ['Loud hiss and no power', 'the hose has slipped off.'],
      ['Oil at the joint', 'an old clamp.'],
    ],
  },
  chargecooler: {
    name: 'Charge Air Cooler',
    material: 'Aluminum tubes and fins, plastic tanks',
    what: 'A wide, low cooler in front of the engine. Hot air enters on one side and leaves cool on the other.',
    purpose: 'The wind takes heat from the compressed air. Cool air is denser and lowers the risk of knocking.',
    note: 'The maker gives no free drawing of it. In the car it stands further forward, behind the bumper. Here it stands close, so that both pipes can be seen.',
    wear: [
      ['Weak pulling', 'a hole from a stone or a split tank.'],
      ['Oil inside', 'a film is normal, a puddle is not.'],
    ],
  },
  coldpipe: {
    name: 'Cold Charge Air Pipe',
    material: 'Aluminum with rubber hoses',
    what: 'The pipe from the charge air cooler up to the throttle. A seat on it holds the sensor for boost.',
    purpose:
      'It leads the cooled air to the intake manifold. Here the computer measures how much pressure the turbocharger really delivers.',
    note: 'This place counts for the control of the wastegate. Behind the throttle the pressure would also depend on the angle of the plate.',
    wear: [
      ['Whistling under boost', 'a loose clamp at the throttle.'],
      ['Boost fault code', 'a crack in a hose.'],
    ],
  },
  catalyst: {
    name: 'Catalytic Converter',
    material: 'Steel shell, coated ceramic',
    what: 'A steel can right behind the turbocharger. Inside is a ceramic block with thousands of fine channels.',
    purpose:
      'A thin layer of noble metals turns poisonous gases into water, nitrogen and carbon dioxide. It works only when it is hot.',
    note: 'The maker puts it close to the engine, so that it gets hot within seconds after a cold start. Most of the pollution arises in that time.',
    wear: [
      ['Engine warning light', 'a worn coating.'],
      ['Rattle and loss of power', 'the ceramic has broken.'],
    ],
  },
  heatshield: {
    name: 'Manifold Heat Shield',
    material: 'Embossed aluminum sheet',
    what: 'A curved sheet over the exhaust manifold, held by two bolts. Its beads make it stiff.',
    purpose: 'It throws the heat back and protects the coils and cables above the glowing manifold.',
    note: 'Turbo engines make more heat in a small space. The air gap between sheet and manifold works better than thick material.',
    wear: [
      ['Buzzing at a certain speed', 'a loose bolt or a crack.'],
      ['Melted cables', 'the shield is missing.'],
    ],
  },
  turboshield: {
    name: 'Turbine Heat Shield',
    material: 'Embossed aluminum sheet',
    what: 'A second sheet, bent over the turbine and far down on its outer side.',
    purpose:
      'The turbine is the hottest part of the engine bay. The sheet protects the fender side, the hoses and the cables that pass there.',
    note: 'Two sheets instead of one large one let the workshop reach the manifold without touching the turbocharger.',
    wear: [
      ['Burnt smell after a fast drive', 'a hose touches the turbine because the sheet is bent.'],
      ['Tinny rattle when cold', 'a crack at a bolt hole.'],
    ],
  },
  sensorshield: {
    name: 'Speed Sensor Shield',
    material: 'Aluminum sheet and a steel plate',
    what: 'A small domed sheet low at the rear of the exhaust side. It covers the crankshaft speed sensor.',
    purpose:
      'The catalyst glows right beside it. The sheet throws the heat back, so that the plug and the cable of the sensor do not melt.',
    note: 'It has to come off before the sensor can be changed. Anyone who leaves it out will soon change the sensor again.',
    wear: [
      ['Engine dies when hot and starts again when cold', 'a missing shield and a cooked sensor.'],
      ['Buzzing at a certain speed', 'a loose nut.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
