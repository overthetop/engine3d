import type { M47Text } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Injectors',
    material: 'Steel, solenoid valve on top',
    what: 'Four injectors upright in the middle of the cylinders, passing through the head cover.',
    purpose:
      'They spray fuel into the bowl of the piston at up to 1,600 bar, up to five times for each combustion. Small sprays first make it start gently.',
    note: 'Each one is measured in the factory. Its correction code must be entered in the engine computer, or the engine runs rough with a perfect injector.',
    wear: [
      ['Rough idle, black or white smoke', 'a dripping or worn injector.'],
      ['Hissing and black crust around it', 'the copper ring below no longer seals.'],
    ],
    service: [
      'Measure the return flow of all four and compare them before you replace one.',
      'Always fit a new copper ring and a new rubber ring of 22 × 2 mm. The clamp has an M6 nut.',
      'Never loosen a line while the engine runs. The jet cuts through skin.',
    ],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Forged steel tube',
    what: 'A thick pipe on the intake side that stores fuel under high pressure for all four injectors.',
    purpose:
      'It evens out the pulses of the pump. A sensor at the front reports the pressure, and a valve at the rear lets fuel out when there is too much.',
    note: 'This is the idea of common rail: the pressure does not depend on the engine speed. BMW raised it from 1,350 to 1,600 bar for this engine.',
    wear: [
      ['Engine cranks but will not start', 'too little pressure: pump, valve or an injector that leaks back.'],
      ['Engine stops while driving', 'a rail sensor that gives wrong values.'],
    ],
    service: [
      'It is held by M8 × 25 bolts. Tighten them only after all lines have been attached by hand.',
      'The pressure must have dropped before you open it. BMW’s diagnosis system can release it.',
    ],
  },
  injectorlines: {
    name: 'High-Pressure Lines',
    material: 'Steel tube with thick walls',
    what: 'Four short lines from the rail to the injectors, and a longer one from the pump to the rail.',
    purpose:
      'They carry the fuel at up to 1,600 bar. Their ends are cones that are pressed into the seats and seal metal on metal.',
    note: 'The four lines are equally long, so that every injector gets the same pulse. Dirt from one open end is enough to ruin an injector.',
    wear: [
      ['Fuel smell and a wet engine', 'a line that was tightened under tension.'],
      ['Knocking on one cylinder', 'a bent or narrowed line.'],
    ],
    service: ['Close every opening at once with a clean cap. Never bend a line to make it fit.'],
  },
  fuelhoses: {
    name: 'Fuel Hoses and Return Line',
    material: 'Rubber with a fabric layer, plastic',
    what: 'Hoses that bring fuel to the high-pressure pump and return what is left. A thin line collects the leakage of the injectors.',
    purpose:
      'The pump needs a steady supply, also to grease and cool itself. The return line takes the rest back to the tank.',
    note: 'The thin line on the injectors is brittle after years of heat. It often breaks when an injector is pulled out.',
    wear: [
      ['Diesel in the valley between the injectors', 'a leaking return line.'],
      ['Long cranking after a night', 'air gets in at a hose.'],
    ],
    service: [
      'The sensor for the fuel temperature sits in the line before the pump. The course of the hoses is only partly known.',
    ],
  },
  hpump: {
    name: 'High-Pressure Pump',
    material: 'Forged steel, three plungers',
    what: 'A pump on the intake side behind the timing case. The lower chain turns it.',
    purpose:
      'Three plungers press the fuel into the rail at up to 1,600 bar. A valve at its inlet lets in only as much as is needed.',
    note: 'Older pumps pressed too much and wasted the rest as heat. This one measures the fuel first, so BMW could leave out the fuel cooler.',
    wear: [
      ['Engine loses power, pressure too low', 'worn plungers or a stuck inlet valve.'],
      ['Metal chips in the fuel filter', 'the pump eats itself. All parts of the system have to be changed.'],
    ],
    service: [
      'It is held by three M8 nuts. The sprocket stays in the engine on its chains when the right tool holds it.',
      'Never run it dry: fill and bleed the system before the first start.',
    ],
  },
  glow: {
    name: 'Glow Plugs',
    material: 'Steel, heating coil in the tip, 6 volts',
    what: 'Four rods below the intake manifold whose tips reach into the cylinders.',
    purpose:
      'They heat the air in the cylinder before and just after a cold start. Then the first spray lights itself even in frost, and the engine smokes less.',
    note: 'Only the tip glows, at up to 1,050 °C, and the engine is ready within 2 seconds. They work with 6 volts, so never test them on the battery.',
    wear: [
      ['Hard starting and white smoke in the cold', 'one or more plugs have failed.'],
      ['Warning light for preheating stays on', 'plug, wire or control unit.'],
    ],
    service: [
      'A broken plug shows an endless resistance between tip and housing.',
      'They seize in the head. Use penetrating oil and a warm engine, and stop if the torque of the plug is reached. Never heat the plug.',
    ],
  },
  glowunit: {
    name: 'Glow Control Unit',
    material: 'Plastic box, electronic switches',
    what: 'A small box below the intake manifold with thick wires to all four glow plugs.',
    purpose:
      'It feeds each plug with short pulses, so that the 12 volts of the battery act like 6 volts. It also reports a broken plug to the engine computer.',
    note: 'Older diesels had one relay for all plugs. Here, each plug has its own switch and is watched on its own.',
    wear: [
      ['All four plugs reported at once', 'no power at the unit, or the unit itself.'],
      ['One plug reported, but the plug is fine', 'its wire.'],
    ],
    service: ['Measure the plug first. It is the cheaper part and fails more often.'],
  },
  intake: {
    name: 'Intake Manifold',
    material: 'Plastic, rubber seals',
    what: 'A long box on the left side with two pipes to each cylinder: one goes to the side of the head, the other one up into the cover.',
    purpose: 'It shares out the air from the turbo. Pressure and temperature of the air are measured on the way.',
    note: 'One pipe fills, the other one makes swirl. Soot from the exhaust gas and oil from the crankcase meet here and form a black paste.',
    wear: [
      ['Less and less power, black smoke', 'ports narrowed by soot.'],
      ['Hissing under load', 'a seal lets the boost out.'],
    ],
    service: [
      'Bolts are M6 × 42, and nuts M7. Always use new seals.',
      'BMW describes how to clean the ports only for the larger M57 engine. The principle is the same, the tools are not.',
    ],
  },
  swirlflaps: {
    name: 'Swirl Flaps',
    material: 'Metal flaps on one shaft, vacuum capsule',
    what: 'Four flaps in the lower intake pipes on a common shaft. A capsule at the front turns them.',
    purpose:
      'At low load they close, and all air must take the swirl port. It turns faster and burns with less soot. At full load, they open.',
    note: 'The capsule works with vacuum: without it, a spring keeps the flaps open, and the engine still runs well at high speed.',
    wear: [
      ['Fault for the swirl flaps, more smoke at low speed', 'a stuck shaft or a leaking hose.'],
      ['Metal noise, then loss of a cylinder', 'a flap has come off and was drawn in.'],
    ],
    service: [
      'Check the shaft for play whenever the manifold is off. How the flaps are held is estimated in this model.',
    ],
  },
  egrvalve: {
    name: 'EGR Valve',
    material: 'Cast aluminum with a vacuum capsule',
    what: 'A housing at the front of the manifold, where fresh air and cooled exhaust gas meet. A capsule lifts the valve.',
    purpose:
      'It lets some exhaust gas back into the engine. There is less oxygen then, so the combustion is cooler and makes fewer nitrogen oxides.',
    note: 'The versions with a particulate filter have a throttle flap here. This X3 meets EU3 without the filter and has none.',
    wear: [
      ['Black smoke and weak pull', 'the valve is stuck open.'],
      ['Rough idle, fault for air mass', 'soot keeps it from closing.'],
    ],
    service: ['It is held by M6 × 25 bolts. Check hose and vacuum valve before you change it.'],
  },
  egrcooler: {
    name: 'EGR Cooler',
    material: 'Stainless steel tubes, aluminum housing',
    what: 'A cooler with ribs across the front of the head. A pipe with bellows brings exhaust gas from the manifold.',
    purpose:
      'Coolant flows around the hot gas and cools it, before it is mixed with the air. A thermostat of its own controls how much.',
    note: 'Cool gas takes up less room, so more of it fits in the cylinder. It also keeps the combustion cooler than hot gas would.',
    wear: [
      ['Coolant is lost with no leak outside', 'a crack inside, so coolant is burnt.'],
      ['Engine stays cool for long', 'the thermostat of the cooler is stuck open.'],
    ],
    service: ['The thermostat has a bleeding screw. Open it whenever you fill the cooling system. The bolts are M8.'],
  },
  exhaust: {
    name: 'Exhaust Manifold',
    material: 'Heat-resistant cast iron',
    what: 'A thick pipe on the right side that collects the gas of all four cylinders and carries the turbo.',
    purpose:
      'It guides the exhaust to the turbine on the shortest way. At the front, a pipe takes some of it to the EGR cooler.',
    note: 'A diesel exhaust is cooler than that of a gasoline engine, so plain cast iron is enough. It still cracks when it is bolted on under tension.',
    wear: [
      ['Ticking when cold that fades', 'a crack or a leaking gasket.'],
      ['Soot around a port', 'a broken stud.'],
    ],
    service: ['Two steel gaskets seal it, and M8 nuts hold it. Replace nuts and gaskets each time.'],
  },
  heatshield: {
    name: 'Heat Shield',
    material: 'Thin sheet aluminum',
    what: 'A bent sheet over the manifold and the turbo.',
    purpose: 'It keeps the heat away from the plastic cover, the air pipe and the cables above.',
    note: 'The air filter sits right above the exhaust side. Without this sheet, the engine would draw in hot air and lose power.',
    wear: [
      ['Rattle at a certain speed', 'a cracked hole at a bolt.'],
      ['Melted cable or hose', 'the shield was left out after a repair.'],
    ],
    service: ['Its shape is partly estimated here. Spray the bolts with rust remover the day before.'],
  },
  turbohousing: {
    name: 'Turbine Housing',
    material: 'Heat-resistant cast iron',
    what: 'The hot half of the turbo, below the exhaust manifold. The exhaust flows in a spiral around the turbine wheel.',
    purpose:
      'The gas drives the wheel and leaves through the middle to the catalyst. The housing gets red hot at full load.',
    note: 'There is no valve that lets gas pass by, as in the Audi 2.0 TFSI. Vanes around the wheel set the boost instead.',
    wear: [
      ['Whistle and loss of power', 'a crack or a leak at the flange.'],
      ['Blue smoke, oil in the exhaust', 'first check the pressure valve on the cover, then the turbo.'],
    ],
    service: ['The turbo hangs on M10 × 25 bolts. After a failure, clean the intake pipes and the intercooler, too.'],
  },
  compressorhousing: {
    name: 'Compressor Housing',
    material: 'Cast aluminum',
    what: 'The cold half of the turbo. Clean air enters in front, and pressed air leaves at the top.',
    purpose:
      'The spiral turns the speed of the air into pressure. More air in the cylinder means more fuel can be burnt.',
    note: 'It stays cool enough for rubber hoses, while red-hot iron is only a hand’s width away.',
    wear: [
      ['Loud whistle under load', 'a loose hose or a worn wheel that touches the wall.'],
      ['Much oil in the outlet', 'often from the crankcase vent. A thin film is normal.'],
    ],
    service: ['Before you order a turbo, feel for play at the wheel and follow BMW’s bulletin on the crankcase vent.'],
  },
  rotor: {
    name: 'Turbo Shaft and Wheels',
    material: 'Nickel alloy and aluminum',
    what: 'A shaft with the turbine wheel at one end and the compressor wheel at the other. The bearing housing sits between them.',
    purpose:
      'The exhaust turns one wheel, and the other one presses air into the engine. The shaft floats on a film of engine oil.',
    note: 'It turns more than thirty times as fast as the crankshaft. One second without oil can be enough to ruin it.',
    wear: [
      ['Siren sound that gets louder', 'worn bearings.'],
      ['Blue smoke under load', 'oil passes the shaft, or a blocked return line pushes it out.'],
    ],
    service: [
      'Fill the bearing housing with oil before the first start. Shaft and wheels are estimated in this model.',
    ],
  },
  vanes: {
    name: 'Turbo Vanes and Capsule',
    material: 'Nickel steel, vacuum capsule',
    what: 'A ring of small vanes around the turbine wheel. A rod turns all of them together, moved by a capsule below.',
    purpose:
      'At low speed they close, and the gas hits the wheel faster. At high speed they open, so that the pressure does not rise too far.',
    note: 'So the engine pulls strongly from 2,000 rpm. BMW does not publish how many vanes there are; eleven is an estimate.',
    wear: [
      ['Weak at low speed, then a sudden pull', 'vanes stuck with soot.'],
      ['Power drops until the next start', 'the vanes hang closed and the pressure rises too far.'],
    ],
    service: ['Test the capsule with a hand pump: the rod must move evenly and hold its position.'],
  },
  turbolines: {
    name: 'Oil Lines of the Turbo',
    material: 'Steel tube, rubber hose',
    what: 'A thin line that brings oil from the filter housing to the top of the turbo, and a wide one that takes it back to the block.',
    purpose:
      'Oil keeps the shaft floating and carries heat away. The way back is wide, because the oil leaves full of foam and without pressure.',
    note: 'A turbo that fails again soon after the repair often had a blocked line. The line costs little, the turbo does not.',
    wear: [
      ['New turbo fails after a short time', 'the old line was clogged with burnt oil.'],
      ['Oil at the block below the turbo', 'a hard return hose.'],
    ],
    service: ['The hollow bolts are M10 × 1. Take new sealing rings, and change the line together with the turbo.'],
  },
  boostcontrol: {
    name: 'Boost Control Valve',
    material: 'Plastic, electric vacuum valve',
    what: 'A small valve beside the turbo, with a ribbed vessel that keeps some vacuum in store.',
    purpose:
      'The engine computer feeds it with pulses. It passes on just enough vacuum to the capsule of the vanes to reach the right pressure.',
    note: 'The valves for swirl and exhaust gas work in the same way. One leaking hose can upset all three.',
    wear: [
      ['Changing boost, power drops at times', 'a cracked vacuum hose.'],
      ['No boost at all', 'no vacuum, or no power at the valve.'],
    ],
    service: [
      'Start with the hoses: they are cheap and crack at their ends. Their course is simplified in this model.',
    ],
  },
  catalyst: {
    name: 'Primary Catalytic Converter',
    material: 'Steel housing, ceramic honeycomb',
    what: 'A catalyst right behind the turbo, standing upright beside the block.',
    purpose: 'It burns carbon monoxide and rests of fuel. So close to the engine, it gets hot soon after a cold start.',
    note: 'This X3 meets the EU3 standard without a particulate filter. Soot therefore leaves through the exhaust, visible as gray smoke.',
    wear: [
      ['Rattle from the exhaust near the engine', 'the honeycomb has broken loose.'],
      ['Weak at high speed', 'a clogged honeycomb.'],
    ],
    service: ['M10 nuts hold it at the turbo. Use new nuts and a new gasket.'],
  },
  airfilter: {
    name: 'Air Filter Lid',
    material: 'Plastic',
    what: 'The long lid on top of the engine, above the exhaust side. The lower half of the housing is part of the head cover.',
    purpose: 'It guides fresh air from the front of the car around the filter. A snout at the rear takes it in.',
    note: 'A filter on the engine saves space, but it gets shaken and heated. Every lid screw must be tight, or unfiltered air gets in.',
    wear: [
      ['Louder hissing when accelerating', 'the lid is not closed.'],
      ['Dust behind the filter', 'a broken screw boss.'],
    ],
    service: ['It comes off with a few screws and is the first step for all work on injectors and cover.'],
  },
  airelement: {
    name: 'Air Filter Element',
    material: 'Folded paper, foam rings',
    what: 'A long round cartridge of folded paper. Air passes from the outside to the inside.',
    purpose:
      'It holds back dust that would grind down the bores and the wheels of the turbo. A diesel draws in full air at any load, so its filter works hard.',
    note: 'Most engines of today have a flat filter beside the engine. The round one lies on the engine and hides under the lid.',
    wear: [
      ['Weak pull and black smoke', 'a clogged filter.'],
      ['Higher fuel consumption', 'a filter overdue for change.'],
    ],
    service: ['Clean the housing before you take it out. No dirt may fall into the opening of the air mass meter.'],
  },
  airmeter: {
    name: 'Air Mass Meter',
    material: 'Plastic, heated film',
    what: 'A short pipe at the front of the filter housing with a sensor in the stream of air.',
    purpose:
      'It tells the engine computer how much air really gets in. From this the computer works out the exhaust gas to add and the largest amount of fuel.',
    note: 'A gasoline engine needs the value for its mixture, a diesel mostly for clean exhaust. The engine runs without it, but weakly.',
    wear: [
      ['Lack of power without a warning light', 'a dirty film gives too low a value.'],
      ['Black smoke', 'wrong value, or a leak behind the meter.'],
    ],
    service: [
      'Never touch the film or blow it out with compressed air. Test it by unplugging: if the engine pulls better, it is worn.',
    ],
  },
  airpipe: {
    name: 'Intake Pipe to the Turbo',
    material: 'Plastic with bellows',
    what: 'A wide pipe from the air mass meter around the front of the head and down to the compressor.',
    purpose:
      'It carries filtered air to the turbo. The gas from the crankcase joins it on the way, through a hose with a small heater.',
    note: 'The heater keeps the water in that gas from freezing. Ice there would close the vent and push the oil out of the engine.',
    wear: [
      ['Oil film in the pipe', 'normal when thin. Puddles point to the pressure valve.'],
      ['Whistling and dust in the compressor', 'a crack in the bellows.'],
    ],
    service: ['Look for foreign objects before you put it back. A single nut destroys the turbo.'],
  },
  hotpipe: {
    name: 'Pressure Pipe to the Intercooler',
    material: 'Plastic and rubber',
    what: 'The pipe that leads the hot air from the turbo down to the cooler at the front of the car.',
    purpose: 'Compressing air heats it. Cooling it again makes it denser, so more of it fits into the cylinder.',
    note: 'The intercooler itself belongs to the car and is not shown. Both pipes end where its hoses begin.',
    wear: [
      ['Hissing and loss of power, black smoke', 'a hose has slipped off or is torn.'],
      ['Oil at a joint', 'the sealing ring leaks; the thin film inside is normal.'],
    ],
    service: ['Clean the joints from oil before you fit a hose, or the pressure pushes it off again.'],
  },
  coldpipe: {
    name: 'Pressure Pipe to the Manifold',
    material: 'Plastic and rubber',
    what: 'The pipe that brings the cooled air from the intercooler up to the valve housing on the manifold.',
    purpose:
      'It feeds the engine with cool, dense air under pressure. The sensor in the pipe measures its temperature.',
    note: 'A leak here is worse than one in front of the turbo: the air was already measured, so the engine gets too much fuel.',
    wear: [
      ['Black smoke and weak pull', 'a loose clamp or a torn hose.'],
      ['Fault for charge air temperature', 'the sensor or its plug.'],
    ],
    service: [
      'Press air into the closed system and listen for the leak. Position and course are estimated in this model.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
