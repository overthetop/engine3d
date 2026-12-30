import type { JetText } from '../catalog';
import { wiring } from './wiring/en';

const text: JetText = {
  name: 'High-Bypass Turbofan',
  tagline: 'An airliner engine with two shafts, one inside the other, and a fan almost as wide as a small car.',
  specs: [
    ['Take-off thrust', '120 kN'],
    ['Fan diameter', '1,550 mm'],
    ['Bypass ratio', '5.3 : 1'],
    ['Pressure ratio', '32 : 1'],
    ['Shaft speeds', '5,000 / 14,000 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotors', topend: 'Air path', fuel: 'Hot section', block: 'Cases & systems' },
  noteTitle: 'Special about a turbofan',
  primer: {
    title: 'How a turbofan makes thrust',
    steps: [
      ['Fan.', 'It throws a large mass of air backward. Five sixths of it goes around the core.'],
      ['Compressor.', 'Twelve rings of blades squeeze the rest to 32 times its pressure, at about 550 °C.'],
      ['Combustor.', 'Fuel burns in it without a pause. The gas leaves at about 1,400 °C.'],
      [
        'Turbines.',
        'The gas turns five wheels, which drive the compressor and the fan, and leaves through the nozzle.',
      ],
    ],
    noteTitle: 'Everything at once',
    note: 'A piston engine does its four steps one after another in the same cylinder. Here each step has its own place and never stops, so a small engine can burn a lot of fuel smoothly. The temperatures shown are typical for take-off.',
    hint: 'Turn on X-ray and Run to follow the air: blue is cold, yellow compressed, orange hot.',
  },
  parts: {
    fancase: {
      name: 'Fan Case',
      material: 'Aluminum alloy, sound-absorbing lining',
      what: 'The large ring around the fan. Ribs stiffen it, panels full of tiny holes line it, and a thick band surrounds the blades.',
      purpose:
        'It guides the air into the fan and keeps the gap at the blade tips small. If a blade ever breaks, the thick band has to catch it before it can reach the wing or the cabin.',
      note: 'Engines must prove this in a test: one blade is blown off at full speed, and nothing may come through the case. No piston engine housing has such a duty.',
      wear: [
        ['Grooves in the strip around the blades', 'the blade tips have rubbed, often after a hard landing.'],
        ['Louder engine on the ground', 'damaged or water-soaked lining panels.'],
      ],
    },
    spinner: {
      name: 'Spinner',
      material: 'Coated aluminum, painted spiral',
      what: 'The black cone at the very front. It is bolted to the fan and turns with it.',
      purpose:
        'It leads the air smoothly toward the roots of the fan blades, and throws rain and hail outward, away from the core. Its shape also makes it hard for ice to build up.',
      note: 'The white spiral is a warning. It shows people on the ground that the engine is turning, because noise alone is hard to place on a busy apron.',
      wear: [
        ['Chipped paint near the tip', 'hail, sand or small stones.'],
        ['Vibration after maintenance', 'balance screws are missing or in the wrong place.'],
      ],
    },
    fan: {
      name: 'Fan Blades & Disk',
      material: 'Titanium alloy, metal leading edges',
      what: 'Twenty-four wide, twisted blades, each held by its root in a slot of the disk. The disk is bolted to the front of the inner shaft.',
      purpose:
        'The fan makes about 80% of the thrust. At take-off its tips move faster than sound, and each blade pulls on the disk with a force of about 60 tonnes.',
      note: 'The blades are twisted because the tip travels much faster than the root and meets the air at another angle. A few wide blades resist birds better than many narrow ones.',
      wear: [
        ['Nicks in the leading edge', 'stones or birds. Small ones are filed smooth, large ones mean a new blade.'],
        ['Clicking when the fan turns in the wind', 'normal: loose blade roots settle in their slots at speed.'],
      ],
    },
    booster: {
      name: 'Low-Pressure Compressor',
      material: 'Titanium drum and blades',
      what: 'Three rings of blades on a drum right behind the fan. Engineers call it the booster. It turns with the fan, on the same shaft.',
      purpose:
        'It takes the air from the inner part of the fan and raises its pressure further before the main compressor. That lets the core burn more fuel without becoming larger.',
      note: 'It has to turn as slowly as the fan, so each ring adds only a little pressure. In an engine with a gear between fan and shaft, it could turn faster and do more.',
      wear: [
        ['Dull, rough blades', 'sand and dust. Washing the engine brings back some of the performance.'],
        ['Bent blade edges', 'ice or a small object that came through the fan.'],
      ],
    },
    boostercase: {
      name: 'Booster Vanes & Splitter',
      material: 'Titanium case, aluminum vanes',
      what: 'The fixed ring around the booster, with four rows of vanes inside. Its sharp front lip divides the air into two streams.',
      purpose:
        'Air inside the lip goes into the core, and air outside flows around it. The vanes straighten the swirling air after every ring of blades and turn its speed into pressure.',
      note: 'The lip sets the bypass ratio: here 5.3 parts of air pass outside for each part inside. More bypass air means less fuel and less noise for the same thrust.',
      wear: [
        ['Ice on the lip', 'flight in cold clouds. Warm air from the core keeps it clear on many engines.'],
        ['Loss of fuel economy', 'a worn lip or worn strips around the blade tips.'],
      ],
    },
    frame: {
      name: 'Fan Frame & Outlet Vanes',
      material: 'Cast and welded aluminum and titanium',
      what: 'The backbone of the engine. Twelve struts join the hub to the outer ring, and 52 vanes stand in front of them.',
      purpose:
        'It holds the front bearings of both shafts and passes most of the thrust to the wing. The vanes take the swirl out of the bypass air, so that it leaves straight to the rear.',
      note: 'The struts are hollow. Oil pipes, cables and the shaft to the gearbox run through them. The bottom strut is thicker, because it holds the shaft.',
      wear: [
        ['Cracks at the ends of a strut', 'fatigue. They are searched for with dye or ultrasound.'],
        ['Oil streaks in the bypass duct', 'a leaking bearing seal or pipe inside a strut.'],
      ],
    },
    shaft: {
      name: 'Low-Pressure Shaft',
      material: 'High-strength steel',
      what: 'A long, thin, hollow shaft through the middle of the engine. The cone at its front carries the fan, and the splines at its rear hold the turbine.',
      purpose:
        'It carries the power of the rear turbine forward to the fan and the booster, at 5,000 turns per minute. The two pull it in opposite directions along its length, so the bearings have less to hold.',
      note: 'It runs inside the hollow core rotor without touching it. That is how two shafts can turn at different speeds. A piston engine has a single crankshaft.',
      wear: [
        ['Vibration that follows the fan speed', 'imbalance, or a worn front bearing.'],
        ['Metal flakes on the magnetic plug', 'a bearing is breaking up. The engine has to come off the wing.'],
      ],
    },
    hpc: {
      name: 'High-Pressure Compressor',
      material: 'Titanium front, nickel alloy rear',
      what: 'Nine rings of blades on one drum. The blades get shorter from front to rear, because the air takes up less and less room.',
      purpose:
        'It presses the core air to 32 times the pressure outside, which also heats it to about 550 °C. It needs about 20 MW, which it gets from the turbine right behind the flame.',
      note: 'It turns 14,000 times a minute, almost three times as fast as the fan. The diesel on this page squeezes its air 16:1 with a piston. Here it takes many small steps.',
      wear: [
        ['Loud bangs and flames', 'the air flow has broken down, called a surge. Check for damaged blades.'],
        ['Higher exhaust temperature for the same thrust', 'dirty blades or larger gaps at their tips.'],
      ],
    },
    hpccase: {
      name: 'Compressor Case & Variable Vanes',
      material: 'Titanium and steel, split along the middle',
      what: 'Two half shells around the compressor, with a row of vanes between all rings of blades. The first four rows can turn, each vane on its own pin.',
      purpose:
        'The vanes direct the air onto the next blades. At low speed the first rows close partly, so the front rings do not take in more air than the rear ones can pass on.',
      note: 'Every movable vane has a lever, and one ring moves all levers of a row together. Two pistons driven by fuel pressure move the rings, on command of the engine computer.',
      wear: [
        ['Slow or uneven acceleration', 'worn pins or a ring that sticks.'],
        ['Surge at low speed', 'the vanes are not at the angle the computer asked for.'],
      ],
    },
    bleed: {
      name: 'Bleed Air Ducts & Valves',
      material: 'Titanium and nickel alloy tubes',
      what: 'The pipes on top of the core. They take air from the fifth stage of the compressor and, when that is not enough, from the ninth.',
      purpose:
        'This hot, compressed air fills the cabin, keeps ice off the wings and starts the other engine. The valves choose the source and limit the pressure.',
      note: 'The air is clean, because it is taken before any fuel is added. It is not free: the more air leaves here, the more fuel the engine burns for the same thrust.',
      wear: [
        ['Low pressure warning in the cockpit', 'a valve that sticks, or a leaking clamp.'],
        ['Heat damage near a duct', 'a leak of hot air. Sensors along the pipe should have found it.'],
      ],
    },
    combcase: {
      name: 'Combustor Case & Diffuser',
      material: 'Forged nickel alloy',
      what: 'The strong shell around the combustion chamber. A widening passage at its front, the diffuser, receives the air from the compressor.',
      purpose:
        'The diffuser slows the air down, so that it does not blow out the flame. The case holds the full pressure of the engine, about 32 bar, and carries the load between front and rear.',
      note: 'The case itself stays fairly cool. Air at about 550 °C flows between it and the chamber, and keeps the heat of the flame away from the wall.',
      wear: [
        ['Cracks around a threaded hole', 'fatigue from pressure and heat, once in every flight.'],
        ['Hot spots on the outside', 'a damaged chamber lets the flame come too close.'],
      ],
    },
    fuel: {
      name: 'Fuel Nozzles & Igniters',
      material: 'Stainless steel and nickel alloy',
      what: 'Twenty nozzles around the case, fed by one ring-shaped pipe. Two igniters with thick leads sit low on each side.',
      purpose:
        'Each nozzle turns the fuel into a fine, swirling mist, so that it burns within a few centimeters. The igniters light it at the start with strong sparks.',
      note: 'Once lit, the flame keeps itself burning, so the igniters are switched off. A gasoline engine needs a new spark for every power stroke, thousands of times a minute.',
      wear: [
        ['Uneven exhaust temperature', 'a clogged nozzle sprays badly and leaves a hot streak.'],
        ['No light-up, but a smell of fuel', 'a worn igniter. Let the fuel drain before the next try.'],
      ],
    },
    combustor: {
      name: 'Combustion Chamber',
      material: 'Nickel or cobalt alloy, ceramic coating',
      what: 'A ring-shaped chamber between compressor and turbine. Each fuel nozzle ends in a swirler in its front wall.',
      purpose:
        'Fuel burns here at about 2,000 °C, hotter than the melting point of the metal. Only part of the air feeds the flame. The rest enters through the holes, to cool the walls and thin the hot gas.',
      note: 'The pressure does not rise as it does in a cylinder. It even drops a little. The gas expands and speeds up instead, and that is what drives the turbines.',
      wear: [
        ['Cracks between the holes', 'many cycles of heating and cooling. Short ones are allowed and watched.'],
        ['Burnt or missing coating', 'a bad fuel nozzle, or blocked cooling holes.'],
      ],
    },
    hptnozzle: {
      name: 'Turbine Nozzle',
      material: 'Cast nickel alloy, ceramic coating',
      what: 'A ring of 42 hollow vanes right behind the flame, and the ring in which the first turbine turns.',
      purpose:
        'The vanes narrow the path, so that the gas speeds up to about the speed of sound, and aim it at the turbine blades from the side. They meet the hottest gas in the whole engine.',
      note: 'Air from the compressor flows through the hollow vanes and out of small holes. It covers them with a cool film. Without it they would melt within seconds.',
      wear: [
        ['Burnt rear edges', 'blocked cooling holes, often from volcanic ash or desert dust.'],
        ['Less thrust at the same temperature', 'the passages have worn wider.'],
      ],
    },
    hpt: {
      name: 'High-Pressure Turbine',
      material: 'Single-crystal nickel blades, forged disk',
      what: 'One disk with 62 short, cooled blades. Its shaft joins the compressor in front of it, and together they form the core rotor.',
      purpose:
        'It takes about 20 MW from the hot gas and drives the compressor with it. The disk holds the blades by roots shaped like fir trees, against a very strong outward pull.',
      note: 'Each blade is one single crystal of metal. With no grain boundaries, it hardly stretches under heat and load. A turbocharger, as on the diesel, uses the same principle on a small scale.',
      wear: [
        [
          'Exhaust temperature close to its limit',
          'worn blade tips. This usually decides when the engine is overhauled.',
        ],
        ['Blade coating flaking off', 'heat and salt. Seen through a borescope.'],
      ],
    },
    lptcase: {
      name: 'Turbine Case & Vanes',
      material: 'Nickel alloy, honeycomb seals',
      what: 'A widening case with four rows of vanes inside. Pipes with small holes wrap around it, and nine probes measure the gas temperature.',
      purpose:
        'The vanes aim the gas at each wheel in turn. The pipes blow cool fan air on the case: it shrinks, and the gap at the blade tips closes. That saves fuel in cruise.',
      note: 'The case widens because the gas expands as its pressure falls. The probes show the pilots the most important temperature of the engine, called EGT.',
      wear: [
        ['Higher fuel use in cruise', 'the cooling air valve is stuck, so the gaps stay open.'],
        ['A temperature reading that jumps', 'a broken probe or cable.'],
      ],
    },
    lpt: {
      name: 'Low-Pressure Turbine',
      material: 'Nickel alloy blades and disks',
      what: 'Four wheels that grow toward the rear, bolted together. The tips of the blades join into closed rings.',
      purpose:
        'It takes most of the energy that is left in the gas, and sends it through the long inner shaft to the fan. The gas cools down to about 600 °C on the way.',
      note: 'It needs four wheels because it turns as slowly as the fan. The first turbine does a similar amount of work with a single wheel at almost three times the speed.',
      wear: [
        ['Metal pieces in the tailpipe', 'a broken blade. The engine must not be started again.'],
        ['Vibration that follows the fan speed', 'damaged blade tips or a loose balance weight.'],
      ],
    },
    rearframe: {
      name: 'Turbine Rear Frame',
      material: 'Cast nickel alloy',
      what: 'A ring with fourteen struts across the exhaust gas. The housing of the rear bearing sits at its center, and three lugs stand on top.',
      purpose:
        'It carries the rear end of the inner shaft and hangs the back of the engine on the aircraft. The slightly curved struts also straighten the gas before it leaves.',
      note: 'The struts stand in gas at about 600 °C, while the bearing in the center needs cool oil. Air flows between the two, and the frame can stretch without bending.',
      wear: [
        ['Cracks where the struts meet the ring', 'heat makes the hub and the ring grow at different times.'],
        ['Smoke after shutdown', 'oil from the rear bearing drips onto hot metal.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Nozzle & Plug',
      material: 'Titanium and nickel alloy sheet',
      what: 'A narrowing sleeve and a pointed plug at the very end of the engine. The hot gas leaves through the ring between them.',
      purpose:
        'The narrowing passage turns the last pressure of the gas into speed. This hot jet adds about 20% of the thrust, and the plug keeps the flow from breaking up behind the hub.',
      note: 'There are no moving parts here. Fighter engines have nozzles that open and close, because an afterburner needs a wider exit. An airliner does not.',
      wear: [
        ['Wrinkles or cracks in the sheet', 'heat and strong noise shake the thin metal.'],
        ['Dark streaks', 'an oil leak, or a nozzle that burns fuel badly.'],
      ],
    },
    drive: {
      name: 'Radial Shaft & Gear Train',
      material: 'Case-hardened steel',
      what: 'A thin shaft from the core down through the lowest strut, with bevel gears at both ends, and seven gears side by side in the gearbox.',
      purpose:
        'It brings power from the core rotor to the pumps and the generator. For the start it works the other way round: the starter turns the core through it.',
      note: 'The core drives it because the core turns first at the start and never gets very slow. The shaft makes 21,000 turns a minute, faster than anything else in the engine.',
      wear: [
        ['The core does not turn at the start', 'a sheared shaft or a broken starter.'],
        ['Steel flakes in the oil', 'pitted gear teeth or a worn bearing.'],
      ],
    },
    gearbox: {
      name: 'Accessory Gearbox',
      material: 'Cast aluminum housing',
      what: 'A curved housing under the engine. The generator, the hydraulic pump and the oil pumps are bolted to it, along with other units.',
      purpose:
        'It drives everything the aircraft and the engine need: electricity, hydraulic pressure, fuel and oil. Each unit can be changed in the open, without taking the engine apart.',
      note: 'The diesel drives its pumps and alternator with belts. At these speeds, and with a flight of many hours ahead, only gears in an oil mist are reliable enough.',
      wear: [
        ['Oil dripping from the lowest point', 'a worn seal where a unit is bolted on.'],
        ['Generator fault in the cockpit', 'low oil in the generator, or worn windings.'],
      ],
    },
    starter: {
      name: 'Air Turbine Starter',
      material: 'Aluminum and steel, small turbine wheel',
      what: 'A small turbine on the gearbox, with its own air pipe and a round valve in front.',
      purpose:
        'Compressed air from a small engine in the tail spins it. Through the gearbox it turns the core until fuel is added, and it lets go at about half of full speed.',
      note: 'An electric motor of the same power would be much heavier. The car starters on this page need about 2 kW, while this one delivers more than 50.',
      wear: [
        ['The engine turns too slowly to light', 'low air pressure or a valve that does not open fully.'],
        ['Whine that goes on after the start', 'the clutch has not let go. Shut off the air at once.'],
      ],
    },
    fuelpump: {
      name: 'Fuel Pump & Metering Unit',
      material: 'Aluminum housing, steel gears',
      what: 'A block behind the gearbox with a gear pump, a filter, a heat exchanger and a unit full of small valves.',
      purpose:
        'The pump always delivers more fuel than needed. The metering unit lets the right amount through, as the computer orders, and sends the rest back. At take-off about 4,500 kg of fuel pass per hour.',
      note: 'In the heat exchanger the fuel cools the oil, and the oil warms the fuel. That melts ice in fuel that has been in cold wing tanks for hours.',
      wear: [
        ['Filter warning', 'dirt or ice in the fuel.'],
        ['Thrust that wanders by itself', 'a sticking valve in the metering unit.'],
      ],
    },
    oil: {
      name: 'Oil Tank',
      material: 'Stainless steel',
      what: 'A tank for about 20 liters of synthetic oil, strapped to the fan case. A yellow cap and a sight glass face the mechanic.',
      purpose:
        'It feeds the pumps, which spray oil on bearings and gears to cool them. Other pumps bring the hot, foaming oil back, and the tank separates it from the air.',
      note: 'Shafts here run on ball and roller bearings, and the oil never touches burning fuel. It stays clean for years and is topped up, not changed as in a car.',
      wear: [
        ['Oil level falls quickly', 'a leaking seal at one of the bearings.'],
        ['Oil smells of fuel', 'a leak in the heat exchanger.'],
      ],
    },
    ecu: {
      name: 'Engine Computer',
      material: 'Aluminum housing, rubber mounts',
      what: 'The blue box on the fan case. It holds two complete computers. Pilots know the system as FADEC, short for full authority digital engine control.',
      purpose:
        'It reads speeds, pressures and temperatures many times a second, and sets fuel, vanes and valves. The pilot only asks for thrust. The computer decides how to reach it safely.',
      note: 'If one computer fails, the other takes over at once. The engine has its own small generator for them, so they keep working even if the aircraft loses its electricity.',
      wear: [
        ['Fault message for one channel', 'often a loose plug or a sensor, and rarely the computer.'],
        ['Errors that come and go in flight', 'moisture in a plug, or a cable that rubs.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Nickel-plated copper wires, heat-proof sleeves, screwed metal plugs',
      what: 'The bundle of wires that joins the engine computer with every sensor, motor and valve. One arm runs over the fan case, one down to the gearbox, and one through the bypass air to the hot core.',
      purpose:
        'It carries tiny signals from the sensors to the computer and commands back to fuel, vanes and valves. Metal clamps hold it every few centimeters, because a wire that shakes will rub through.',
      note: 'A cable near the turbine has to stand far more heat than any in a car. Real engines also have most circuits twice, one for each half of the computer. Here every circuit is drawn once.',
      wear: [
        ['A message that comes and goes with vibration', 'a chafed wire or a loose pin.'],
        ['Several sensors failing at once', 'a damaged shared plug or a broken clamp.'],
        ['Hard, cracked sleeves', 'heat from a leaking air duct nearby.'],
      ],
    },
  },
  wiring,
};

export default text;
