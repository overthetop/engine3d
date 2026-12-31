import type { TsiText } from '../../catalog';

export const ancillaries = {
  coils: {
    name: 'Ignition Coils',
    material: 'Copper windings in resin',
    what: 'Four coils on top of the engine, each pushed over its own spark plug.',
    purpose:
      'Each turns the 12 V of the car into the high voltage for one spark. Rubber boots keep it from jumping to the head.',
    note: 'The hybrid drives short distances without the engine, so coils and plugs cool down more often than in other cars.',
    wear: [
      ['Misfire in one cylinder', 'swap the coil with another and see if the fault moves.'],
      ['White tracks on the boot', 'the voltage jumps over.'],
    ],
  },
  plugs: {
    name: 'Spark Plugs',
    material: 'Steel, ceramic insulator',
    what: 'Four plugs in the middle of the chambers, a little toward the exhaust side.',
    purpose:
      'The spark lights the mixture shortly before the piston reaches the top. The ceramic keeps the voltage away from the thread.',
    note: 'In an engine that squeezes 12.5:1, the gas is dense and the spark needs a high voltage. The right heat range matters.',
    wear: [
      ['Misfires under load', 'worn electrodes.'],
      ['Wet or black tip', 'no spark, or too much fuel.'],
    ],
  },
  injectors: {
    name: 'Injectors',
    material: 'Steel, five holes',
    what: 'Four valves that spray fuel straight into the chambers. They sit below the intake ports.',
    purpose: 'Each has a tip of 6 mm with five holes and can open up to five times per cycle.',
    note: 'Fine drops at up to 350 bar mix better with the air and leave less soot. The Audi works with about 200 bar.',
    wear: [
      ['Long cranking when warm', 'a leaking injector.'],
      ['Rough idle and soot', 'worn or dirty tip.'],
    ],
    service: ['The system is under high pressure. Let it drop with the scan tool before you open it.'],
  },
  rail: {
    name: 'Fuel Rail',
    material: 'Forged stainless steel',
    what: 'The thick tube on the intake side that feeds all four injectors.',
    purpose:
      'It stores fuel at up to 350 bar and evens out the pulses of the pump. A sensor at one end measures the pressure.',
    note: 'It is forged in one piece from stainless steel to stand the higher pressure. Older versions were soldered.',
    wear: [
      ['Smell of gasoline', 'leaking seal at an injector. Do not drive.'],
      ['Fault code for fuel pressure', 'sensor, pump or rail.'],
    ],
  },
  hppump: {
    name: 'High-Pressure Fuel Pump',
    material: 'Steel, one plunger',
    what: 'A small pump on top of the engine, above the exhaust camshaft.',
    purpose:
      'Four lobes push its plunger down with each turn of the camshaft. It raises the fuel to as much as 350 bar.',
    note: 'A relief valve opens at 400 bar and protects the system. A solenoid decides how much of each stroke is used.',
    wear: [
      ['Ticking at the top', 'normal for this pump, unless it grows louder.'],
      ['Hard starting, weak power', 'worn plunger or roller.'],
    ],
    service: [
      'Turn the engine until the lobe is at its low point before you fit the pump, so that it sits without tension.',
    ],
  },
  hpline: {
    name: 'High-Pressure Fuel Line',
    material: 'Steel',
    what: 'The bent steel line from the pump over the engine to the rail.',
    purpose: 'It carries fuel at up to 350 bar. Its cones are pressed into their seats when the nuts are tightened.',
    note: 'A steel cone shapes itself to its seat only once. That is why such lines are usually replaced after they were opened.',
    wear: [
      ['Fuel at a nut', 'damaged cone. Replace the line.'],
      ['Humming at idle', 'missing clamp.'],
    ],
  },
  purge: {
    name: 'Fuel Vapor Line and Valve N80',
    material: 'Plastic',
    what: 'Thin lines with a valve that lead vapor from the canister near the tank to the engine.',
    purpose:
      'The engine burns the vapor instead of letting it into the air. The valve opens only when that does not disturb the mixture.',
    note: 'With boost, the manifold cannot draw in vapor. Then a nozzle in the intake pipe does it with a jet of air.',
    wear: [
      ['Smell of gasoline at the car', 'cracked line.'],
      ['Rough idle after filling up', 'the valve does not close.'],
    ],
  },
  manifold: {
    name: 'Intake Manifold',
    material: 'Plastic',
    what: 'The black barrel with ribs on the intake side, with one short pipe to each cylinder.',
    purpose: 'It shares the cooled air among the cylinders. The sensor GX9 measures pressure and temperature in it.',
    note: 'The cooler is not inside this manifold, as in older versions, but hangs below it. That leaves room for a larger one.',
    wear: [
      ['Hissing and rough idle', 'leaking seal at the head.'],
      ['Weak boost', 'crack along a seam.'],
    ],
  },
  throttle: {
    name: 'Throttle and Pipe',
    material: 'Aluminum, plastic pipe',
    what: 'The throttle at the belt end of the charge air cooler, with a curved pipe up to the manifold.',
    purpose: 'A flap with an electric motor sets how much air gets in. It closes when the engine is to stop smoothly.',
    note: 'The Miller cycle needs less throttling at part load, because the valves already limit the air. That saves fuel.',
    wear: [
      ['Engine will not rev', 'the flap is stuck.'],
      ['Unsteady idle', 'dirt at the edge of the flap.'],
    ],
  },
  aircooler: {
    name: 'Charge Air Cooler',
    material: 'Aluminum',
    what: 'A block of flat tubes and fins under the intake manifold.',
    purpose: 'Compressed air is hot. Coolant from a separate circuit with its own electric pump takes the heat away.',
    note: 'It brings the air to within about 15 °C of the outside temperature. Cool air is denser and knocks less.',
    wear: [
      ['Lost coolant without a puddle', 'the cooler leaks into the intake.'],
      ['Less power in summer', 'air in the circuit, or its pump has failed.'],
    ],
  },
  pressurepipe: {
    name: 'Pressure Pipe',
    material: 'Plastic',
    what: 'The wide black pipe over the gearbox end of the engine.',
    purpose: 'It leads the hot compressed air from the turbo to the cooler on the other side.',
    note: 'The way from the turbo to the throttle is short, so the boost follows the pedal quickly.',
    wear: [
      ['Loud hissing and no power', 'the pipe has slipped off.'],
      ['Oil film at a joint', 'a little is normal. Drops point to the separator.'],
    ],
  },
  intakepipe: {
    name: 'Intake Pipe with Venturi Nozzle',
    material: 'Plastic',
    what: 'The flat black pipe in front of the compressor. The air from the filter arrives here.',
    purpose: 'It leads clean air into the compressor of the turbo and dampens the sound of its wheel.',
    note: 'A nozzle in it uses a little compressed air to draw in fuel vapor. Vapor from the crankcase also enters here.',
    wear: [
      ['Whistling when accelerating', 'crack between filter and turbo.'],
      ['Damaged compressor wheel', 'dirt got in here.'],
    ],
  },
  turbohousing: {
    name: 'Turbocharger Housings',
    material: 'Cast steel and aluminum',
    what: 'Three housings in one unit on the exhaust side: turbine, bearing and compressor.',
    purpose:
      'Exhaust drives the wheel at the belt end, and the wheel at the gearbox end packs the air, up to 2.8 bar absolute.',
    note: 'One flange with four studs joins it to the head. Few gasoline engines have movable vanes, because their exhaust is so hot.',
    wear: [
      ['Blue smoke', 'worn bearing seals.'],
      ['Siren sound', 'damaged wheel.'],
    ],
    service: ['Workshops usually replace the turbocharger as one unit.'],
  },
  vanes: {
    name: 'Guide Vanes',
    material: 'Heat-resistant nickel alloy',
    what: 'A ring of movable vanes around the turbine wheel, with a ring and a lever that turn them together.',
    purpose: 'Closed vanes make a narrow gap, so even little exhaust hits the wheel fast. At high speed they open.',
    note: 'They stand gas of up to 950 °C. The diesel M47 has vanes too, but its exhaust is much cooler. Their number is an estimate.',
    wear: [
      ['Late or weak boost', 'vanes stuck with soot.'],
      ['Reduced power at high speed', 'the vanes no longer open.'],
    ],
  },
  rotor: {
    name: 'Turbo Shaft and Wheels',
    material: 'Nickel alloy, aluminum',
    what: 'One shaft with the turbine wheel at one end and the compressor wheel at the other.',
    purpose: 'Exhaust spins the turbine, and the shaft carries this power to the compressor. It floats on oil.',
    note: 'The real shaft turns so fast that you would see only a blur. The model shows it much slower.',
    wear: [
      ['Shaft can be moved sideways by hand', 'worn bearings.'],
      ['Scraping', 'a wheel touches its housing.'],
    ],
  },
  vaneactuator: {
    name: 'Vane Actuator GX34',
    material: 'Electric motor with gears',
    what: 'The black box on the compressor side of the turbocharger.',
    purpose: 'Its motor V465 turns the vanes through a rod, and the sensor G581 reports their position.',
    note: 'An electric motor sets the vanes exactly even without boost. The older BMW diesel uses vacuum for this.',
    wear: [
      ['Reduced power and fault code', 'the rod is stuck, or the motor has failed.'],
      ['Boost swings up and down', 'play in the rod.'],
    ],
  },
  turbolines: {
    name: 'Turbo Oil and Coolant Lines',
    material: 'Steel',
    what: 'Thin steel pipes to the bearing housing and a wide one back to the block.',
    purpose:
      'Oil carries the shaft and coolant keeps the bearings from overheating, also after the engine has stopped.',
    note: 'The lines belong to the circuit of the charge air. Their exact way is an estimate.',
    wear: [
      ['Oil smoke at the turbo', 'leaking line on hot metal.'],
      ['Blue smoke from the exhaust', 'blocked return pipe.'],
    ],
  },
  catalyst: {
    name: 'Catalytic Converter',
    material: 'Stainless steel, ceramic inside',
    what: 'The large can right behind the turbine, at the belt end.',
    purpose: 'A ceramic block with thin channels and precious metals turns harmful gases into harmless ones.',
    note: 'It sits close to the engine so that it gets hot fast. In a hybrid that matters, because the engine often rests. Its size is an estimate.',
    wear: [
      ['Rattle in the can', 'broken ceramic.'],
      ['Fault code for the converter', 'aged coating, or a faulty rear probe.'],
    ],
  },
  coolantmodule: {
    name: 'Coolant Module',
    material: 'Aluminum housing',
    what: 'The housing on the gearbox end of the head. Coolant pump and thermostat are in one unit.',
    purpose: 'It moves the coolant and sends it to the engine, the heater or the radiator, just as needed.',
    note: 'While the engine is cold, the coolant stands still, so everything warms up faster. A normal thermostat cannot do that.',
    wear: [
      ['Puddle at the gearbox end', 'leaking seal or housing.'],
      ['Heater stays cold', 'a valve is stuck.'],
    ],
    service: ['The pump belt gets its tension when the module is bolted to the head.'],
  },
  rotaryvalves: {
    name: 'Rotary Valves',
    material: 'Plastic',
    what: 'Two drums inside the coolant module that turn on shafts and are joined by gears.',
    purpose:
      'Valve 1 opens the ways to the radiator and the heater. Valve 2 keeps the coolant in the block still during warm-up.',
    note: 'Together they have five modes, from standing coolant in a cold engine to full cooling.',
    wear: [
      ['Engine warms up slowly', 'a valve stays open.'],
      ['Engine overheats under load', 'a valve does not open.'],
    ],
  },
  valveactuator: {
    name: 'Coolant Valve Actuator GX33',
    material: 'Electric motor with gears',
    what: 'The black box on the intake side of the coolant module.',
    purpose: 'Its motor N493 turns the rotary valves, and the sensor G1004 reports where they stand.',
    note: 'Because a map in the computer controls it, the temperature can be higher at low load, which reduces friction.',
    wear: [
      ['Fan runs at full speed', 'the actuator has failed and the system protects itself.'],
      ['Fault code for its position', 'stuck drum or broken gear.'],
    ],
  },
  pumpwheel: {
    name: 'Coolant Pump Wheel',
    material: 'Plastic, steel shaft',
    what: 'A wheel with curved blades on a steel shaft inside the coolant module. A toothed wheel at the other end drives it.',
    purpose: 'Its blades throw the coolant outward and so push it through the engine.',
    note: 'It turns only while the engine runs. Other circuits of the hybrid need electric pumps for that reason.',
    wear: [
      ['Rumbling at the gearbox end', 'worn bearing of the shaft.'],
      ['Coolant below the pump', 'worn seal on the shaft.'],
    ],
  },
  pumpbelt: {
    name: 'Coolant Pump Belt',
    material: 'Rubber with fibers inside',
    what: 'A short toothed belt at the gearbox end, from the exhaust camshaft to the coolant pump.',
    purpose: 'It takes the drive from the camshaft, so the long timing belt has one pump less to turn.',
    note: 'It has no tensioner. Volkswagen calls it maintenance-free: its tension is set when the module is bolted on.',
    wear: [
      ['Engine overheats, no other fault', 'broken belt.'],
      ['Whining at the rear', 'belt too tight after a repair.'],
    ],
  },
  hybridmodule: {
    name: 'Hybrid Module TQ250-1F',
    material: 'Aluminum housing',
    what: 'The drive unit beside the engine: a generator, a drive motor, a hydraulic clutch and one gear in one housing.',
    purpose:
      'At low speed the drive motor moves the car. The clutch connects the engine to the wheels when that is more efficient.',
    note: 'The generator also starts the engine. Volkswagen has not published a drawing of the inside, so only an estimated housing is shown.',
    wear: [
      ['Jolt when the engine joins in', 'clutch or its hydraulics.'],
      ['Howling that rises with speed', 'worn bearing or gear.'],
    ],
    service: [
      'Danger to life: high voltage. Only trained and certified people may work here, after the system has been switched off.',
    ],
  },
  powerelectronics: {
    name: 'Power Electronics',
    material: 'Aluminum housing, orange cables',
    what: 'The box on top of the hybrid module. Orange cables lead to the battery under the rear seat.',
    purpose:
      'It turns direct current from the battery into alternating current for the motors, and back again when braking.',
    note: 'The battery holds 1.6 kWh in 84 cells. The shape of the box and the way of the cables are estimates.',
    wear: [
      ['Car will not start, high-voltage warning', 'insulation fault.'],
      ['Reduced electric power', 'cooling of the electronics has failed.'],
    ],
    service: [
      'Danger to life: high voltage. Never open the box and never touch or unplug orange cables without training.',
    ],
  },
  harness: {
    name: 'Wiring Harness',
    material: 'Copper wires, plastic sleeves',
    what: 'Bundled wires that join the sensors, valves, coils and motors to the engine computer.',
    purpose: 'It carries signals to the computer and its commands back, within thousandths of a second.',
    note: 'The names of the sensors come from the training manual. Wire colors, pin numbers and routes are examples, not Volkswagen’s wiring diagram.',
    wear: [
      ['Fault code for a healthy sensor', 'corroded pin or broken wire.'],
      ['Several faults at once', 'loose ground point or chafed branch.'],
    ],
  },
} satisfies Partial<TsiText['parts']>;
