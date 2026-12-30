import type { ShipText } from '../catalog';
import { wiring } from './wiring/en';

const text: ShipText = {
  name: 'Two-Stroke Ship Diesel',
  tagline: 'A slow giant that turns a cargo ship’s propeller directly, without a gearbox.',
  specs: [
    ['Displacement', '2,356 L'],
    ['Bore × stroke', '500 × 2,000 mm'],
    ['Power', '8,500 kW at 127 rpm'],
    ['Weight', 'about 210 t'],
    ['Firing order', '1-5-3-4-2-6'],
  ],
  subsystems: { all: 'All', rotating: 'Running gear', topend: 'Cylinders', fuel: 'Fuel & air', block: 'Structure' },
  noteTitle: 'Special in a ship engine',
  primer: {
    title: 'How two strokes do the work of four',
    steps: [
      [
        'Compression.',
        'The rising piston closes the air ports, then the exhaust valve shuts. The trapped air gets hot.',
      ],
      ['Power.', 'Fuel sprays in near the top, lights itself and drives the piston down for 2 m.'],
      ['Exhaust.', 'The valve in the cover opens first, and the gas rushes out to the turbocharger.'],
      ['Scavenging.', 'The piston uncovers the ports. Fresh air pushes the last burnt gas out through the top.'],
    ],
    noteTitle: 'Every turn is a power stroke',
    note: 'The four-stroke diesel on this page fires each cylinder once in two turns. This engine fires once in every turn, but it needs a blower to exchange the gas, because no stroke is left for breathing.',
    hint: 'Turn on X-ray and Run to watch the air rise from the ports, then select any part to see what it does.',
  },
  parts: {
    frame: {
      name: 'Frame Box & Crosshead Guides',
      material: 'Welded steel plate, machined guide faces',
      what: 'The tall A-shaped middle of the engine. It stands on the bedplate, carries the cylinders, and has two doors per cylinder that a person can climb through.',
      purpose:
        'Inside, flat guide faces lead the crossheads straight up and down and take the side force of the connecting rods. The frame also encloses the spinning crank in an oil-tight space and holds the camshaft’s chain casing at the rear.',
      note: 'A car engine has no such part, because its pistons lean on the cylinder walls. The round red covers are relief valves: they open if oil mist in the crankcase ever explodes, then shut to keep fresh air out.',
      wear: [
        [
          'Oil mist alarm',
          'a bearing or guide shoe is running hot. Slow down, and do not open a door until it has cooled.',
        ],
        ['Cracks at the welds near the guides', 'loose tie rods let the structure move.'],
      ],
    },
    bedplate: {
      name: 'Bedplate & Oil Pan',
      material: 'Welded steel girders, cast steel bearing seats',
      what: 'The foundation of the engine: two long girders joined by a cross girder under each main bearing. It is bolted to the ship’s double bottom.',
      purpose:
        'It carries the crankshaft and the weight of everything above. The cross girders take the firing force and pass it to the tie rods. Oil from all bearings falls into the pan and drains to a tank in the ship.',
      note: 'The oil is not kept in the engine, as it is in a car. Several cubic meters wait in a tank below. The blocks under the feet are fitted one by one, so that the crankshaft lies perfectly straight.',
      wear: [
        ['Loose holding-down bolts', 'worn chocks or vibration; retighten and measure the alignment.'],
        ['Crank webs that open and close as the shaft turns', 'the bedplate is bent or a main bearing is worn.'],
      ],
    },
    crank: {
      name: 'Crankshaft & Thrust Collar',
      material: 'Forged steel throws, shrunk onto the journals',
      what: 'A shaft with six throws, 60° apart. Each throw is forged in one piece and shrunk onto the main journals. The large disc at the rear is the thrust collar.',
      purpose:
        'It turns the push of the rods into torque and passes it straight to the propeller. The propeller pushes back along the same shaft, and the thrust collar hands that force to the bedplate, which moves the ship.',
      note: 'The throw radius is 1,000 mm, so the pistons travel 2 m. In reality it turns at only 127 rpm. A slow, large propeller is the most efficient one, and this engine can drive it without a gearbox.',
      wear: [
        [
          'Reference marks at a shrink fit no longer line up',
          'the throw has slipped on its journal, often after a start with water in a cylinder.',
        ],
        ['Scratched journals', 'dirt in the oil; check filters and separators.'],
      ],
    },
    mains: {
      name: 'Main & Thrust Bearings',
      material: 'Steel caps, white metal shells',
      what: 'Seven caps that close the main bearings from above, each held by four studs. Behind them, at the rear, sits the thrust bearing with its ring of tilting pads.',
      purpose:
        'Shaft and shells are kept apart by a film of oil, fed from above through each cap. The thrust pads tilt slightly, so that a wedge of oil forms and carries the full push of the propeller.',
      note: 'In a car engine the caps hold the crankshaft from below and take the firing force. Here the shaft lies in the bedplate and presses down into it, so the caps only keep it in place.',
      wear: [
        ['Temperature of one bearing rises', 'shell damage or too little oil. Slow down at once.'],
        ['White metal flakes in the oil pan', 'a shell is breaking up; open the bearings next to the flakes.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, white metal bearings',
      what: 'Six rods between crosshead and crankpin, each about 2 m between its centers. Both ends open, so that they can be taken off without lifting the crankshaft.',
      purpose:
        'The lower end follows the crankpin round its circle while the upper end only goes up and down. The rod passes the full force of the piston and sends oil to the crankpin through a bore in its shaft.',
      note: 'In a two-stroke engine there is gas pressure above the piston in every turn, so the rod is nearly always pushed and hardly ever pulled. The studs of its bearings have an easier life than in a four-stroke.',
      wear: [
        ['Knocking at low speed', 'too much clearance in the crosshead or crankpin bearing.'],
        [
          'Wiped white metal in the upper bearing',
          'low oil pressure. This bearing swings and never turns fully, so its oil film is thin.',
        ],
      ],
    },
    crossheads: {
      name: 'Crossheads & Guide Shoes',
      material: 'Forged steel pin, polished; shoes lined with white metal',
      what: 'A thick steel pin with a sliding shoe at each end. The piston rod stands on top of it and the connecting rod hangs from it.',
      purpose:
        'It is the joint between straight and swinging motion. The shoes slide in the guides of the frame and take the side force of the slanting rod, so the piston rod only ever moves straight up and down.',
      note: 'This is the main difference from a car or truck engine. Because the piston is not pressed against the wall, the stroke can be four times the bore, and liners last for many years.',
      wear: [
        ['Hot crosshead bearing', 'poor oil supply or a scratched pin.'],
        ['Shoes knocking in the guides', 'worn white metal has opened the clearance.'],
      ],
    },
    pistons: {
      name: 'Pistons, Rings & Piston Rods',
      material: 'Heat-resistant steel crown, cast iron skirt, chromed rings',
      what: 'Six pistons, 500 mm across, each with four rings and bolted to a long polished rod. The rod joins the piston to the crosshead below.',
      purpose:
        'At about 150 bar, the gas presses on each crown with some 300 tonnes. The force goes straight down the rod. Oil flows up through the hollow rod, cools the crown from below and returns.',
      note: 'The skirt is short, because it has no side force to carry. Compare it with the diesel inline-4, whose piston is guided by its skirt and swings on a pin inside the piston itself.',
      wear: [
        ['Broken or stuck rings, seen through the ports', 'too little cylinder oil, or deposits from the fuel.'],
        ['Burnt hollow in the crown', 'a fuel valve spraying onto one spot.'],
      ],
    },
    stuffing: {
      name: 'Piston Rod Stuffing Boxes',
      material: 'Cast iron housing, bronze and steel ring segments',
      what: 'Six split housings in the floor between cylinders and crankcase. Rings made of segments are pressed around each piston rod by springs.',
      purpose:
        'The upper rings keep the scavenge air and the dirt from the cylinder out of the crankcase. The lower rings scrape oil from the rod and send it back down, so it is not lost into the air space.',
      note: 'This wall divides the engine into a dirty upper part and a clean lower part. The oil in the crankcase never meets the burnt fuel, so it can stay in use for years, unlike the oil of a car.',
      wear: [
        ['Much oil from the drain of the box', 'worn scraper rings.'],
        ['Air blowing into the crankcase', 'worn sealing rings or a scratched rod.'],
      ],
    },
    jacket: {
      name: 'Cylinder Frame & Camshaft Case',
      material: 'Cast iron, bolted into one long box',
      what: 'The box on top of the frame that holds the six liners. The long case on its side contains the camshaft. Openings on the other side let the air in.',
      purpose:
        'Its inner space is filled with compressed scavenge air, which waits around the lower end of the liners until the pistons uncover the ports. The tie rods press the box down against the firing force.',
      note: 'The bottom of this space collects oil and soot that fall from the cylinders. If hot gas blows past a piston, the deposits can catch fire, so it has temperature sensors and is cleaned regularly.',
      wear: [
        [
          'Rising temperature in the scavenge space',
          'a scavenge fire. Slow down, cut the fuel to that cylinder and keep clear of the doors.',
        ],
        ['Thick black sludge', 'too much cylinder oil, or gas leaking past the rings.'],
      ],
    },
    tierods: {
      name: 'Tie Rods',
      material: 'High-strength forged steel',
      what: 'Fourteen steel rods, almost 6 m long, that run from the underside of the bedplate to the top of the cylinder frame, on both sides of every main bearing.',
      purpose:
        'Every firing tries to lift the cylinders off the crankshaft. The rods are stretched when they are tightened, so they hold bedplate, frame and cylinders in compression, and the welded parts never feel a pull.',
      note: 'A car engine does the same job with short bolts for the head and the bearing caps. Here hydraulic jacks stretch the rods by several millimeters before the nuts are turned down by hand.',
      wear: [
        ['Movement or rust powder between frame and bedplate', 'the rods have lost their tension.'],
        ['Broken rod', 'vibration; the supports along its length were loose.'],
      ],
    },
    liners: {
      name: 'Cylinder Liners & Scavenge Ports',
      material: 'Alloyed gray cast iron, honed',
      what: 'Six long tubes in which the pistons run. Near the bottom is a ring of slanted ports, and a cooling jacket surrounds only the hot top.',
      purpose:
        'The liner guides the rings and holds the pressure. When the piston is near the bottom, air streams through the ports, swirls because they are slanted, and pushes the burnt gas up to the exhaust valve.',
      note: 'Brass quills in the wall feed fresh cylinder oil at every stroke. It is used once and also neutralizes acid from sulfur in the fuel. The gas flows only one way, which is called uniflow scavenging.',
      wear: [
        ['Dull, sponge-like patches', 'acid corrosion; use a different cylinder oil or feed more of it.'],
        ['Deep vertical scratches', 'hard catalyst grains from badly cleaned fuel.'],
      ],
    },
    covers: {
      name: 'Cylinder Covers',
      material: 'Forged steel, bored for cooling water',
      what: 'Six thick steel discs that close the cylinders at the top. Each has a large hole for the exhaust valve and smaller ones for the fuel and starting valves.',
      purpose:
        'Eight long studs hold each cover against the gas pressure. The hollow in its underside is the combustion chamber. Water runs through bores close to the hot surface, then leaves through the pipe on the top.',
      note: 'Every cylinder has its own cover, so one can be lifted and a piston pulled out while the others stay closed. The diesel inline-4 has a single head for all four cylinders.',
      wear: [
        ['Gas hissing at the joint', 'damaged sealing ring or uneven tension of the studs.'],
        ['Pressure swings in the cooling water', 'a crack that lets gas into the water.'],
      ],
    },
    valves: {
      name: 'Exhaust Valve Spindles',
      material: 'Nickel alloy head, steel stem, aluminum air piston',
      what: 'One large valve in the middle of each cylinder, with a head about 290 mm across. A small piston near the top of its stem is part of the air spring.',
      purpose:
        'Oil pressure pushes the valve open about 80 mm. Compressed air under the small piston lifts it shut again. Gas pressure in the cylinder then presses the head firmly onto its seat.',
      note: 'There are no intake valves, because air enters through the ports. The small vanes on the stem let the leaving gas turn the valve a little each time, so the seat wears evenly.',
      wear: [
        ['High exhaust temperature on one cylinder', 'a burnt seat that leaks.'],
        ['Valve no longer turns', 'damaged vanes or a sticking stem.'],
      ],
    },
    cages: {
      name: 'Exhaust Valve Housings',
      material: 'Cast iron, water-cooled, hardened seat',
      what: 'Six housings on top of the covers. The lower half leads the gas sideways to the receiver. The upper half contains the air spring and the hydraulic cylinder.',
      purpose:
        'They guide the valve stem and turn the gas from the cylinder toward the exhaust receiver. Four studs press each housing into its cover. Cooling water protects the stem guide from gas of about 400 °C.',
      note: 'The whole housing with its valve is lifted out as one unit and replaced by an overhauled one, often within a few hours in port. That is much quicker than work on the head of a car engine.',
      wear: [
        ['Hammering noise when the valve closes', 'loss of air from the spring.'],
        ['Oil leaking from the top', 'worn seals in the hydraulic cylinder.'],
      ],
    },
    camshaft: {
      name: 'Camshaft',
      material: 'Steel shaft, hardened cams shrunk on',
      what: 'A long shaft at the side of the engine with two cams per cylinder: one for the exhaust valve and one for the fuel pump.',
      purpose:
        'Each cam lifts a roller at the right moment. The exhaust cam rises about 115° after top dead center and holds the valve open until about 250°. The fuel cam lifts its pump just around the top.',
      note: 'It turns as fast as the crankshaft, while the camshaft of a four-stroke turns at half that speed. Every turn is a full cycle here. Newer ship engines replace the camshaft with computer-controlled valves.',
      wear: [
        ['Pitted or flaking cam surface', 'too little oil or a roller that no longer turns.'],
        ['One cylinder fires too early or too late', 'its cam has slipped on the shaft.'],
      ],
    },
    actuators: {
      name: 'Hydraulic Exhaust Valve Drive',
      material: 'Steel cylinders, thick-walled oil pipes',
      what: 'Six oil pumps above the camshaft. A strong pipe rises from each and arches over to the top of an exhaust valve.',
      purpose:
        'The cam lifts the roller and the piston above it. This pushes oil through the pipe, and the oil pushes the exhaust valve open. It works like a pushrod made of liquid.',
      note: 'Older engines used real pushrods and heavy rocker arms. Oil weighs less, pushes the valve straight down with no side force, and can go around corners. The V-twin on this page still has pushrods.',
      wear: [
        ['Valve opens late or not fully', 'air in the oil, or a leaking piston.'],
        ['Oil on the pipe joints', 'a damaged cone seat; do not simply tighten it under pressure.'],
      ],
    },
    pumps: {
      name: 'Fuel Pumps',
      material: 'Cast iron housing, hardened steel plunger',
      what: 'Six pumps above the camshaft, one per cylinder. The bright lagged pipes beside them bring hot fuel, and the thin shaft along the front sets the amount.',
      purpose:
        'The fuel cam drives a plunger up and raises the pressure to several hundred bar. The governor turns the regulating shaft and the plungers, which changes how much of each stroke is delivered.',
      note: 'Many ships burn heavy fuel oil that is almost solid when cold. It has to be heated to well over 100 °C before it is thin enough to spray, so the pipes are insulated and the fuel keeps moving.',
      wear: [
        ['Falling pressure in one cylinder', 'a worn plunger or a leaking suction valve.'],
        ['Stuck plunger after changing the fuel', 'the temperature changed too fast.'],
      ],
    },
    injectors: {
      name: 'Fuel Valves & High-Pressure Pipes',
      material: 'Tool steel nozzles, thick steel pipes',
      what: 'Two fuel valves in each cover, on opposite sides of the exhaust valve, with the steel pipes that bring them fuel from the pump.',
      purpose:
        'The pressure of the pump lifts a needle against a spring, and fuel sprays through a few fine holes into the swirling air. It is hot enough to light the fuel at once.',
      note: 'The valve in the middle leaves no room for a central injector like the one in the diesel inline-4. Two sprays from the sides follow the swirl instead, and must not touch the walls or the piston.',
      wear: [
        ['Smoke and a hot cylinder', 'a dripping nozzle or worn spray holes.'],
        ['Alarm for leaking fuel', 'a cracked inner pipe; the outer jacket caught the fuel.'],
      ],
    },
    startair: {
      name: 'Starting Air System',
      material: 'Steel pipes, bronze valves, copper control pipes',
      what: 'A thick air pipe with a branch to every cover, the main valve with its red handwheel, and a distributor on the front end of the camshaft.',
      purpose:
        'Air at up to 30 bar pushes down the pistons that are just past the top. The distributor opens the valves in firing order, until the engine turns fast enough to light its fuel.',
      note: 'No electric starter could turn 210 t of engine. Because the camshaft timing can be changed over, the same air starts the engine backward, and the ship reverses without a gearbox.',
      wear: [
        [
          'Hot branch pipe while running',
          'a leaking starting valve. Stop using that cylinder: oil in the pipe could explode.',
        ],
        ['Engine stops in one position and will not start', 'one starting valve is stuck.'],
      ],
    },
    scavenge: {
      name: 'Scavenge Air Receiver & Cooler',
      material: 'Welded steel; cooler tubes of copper alloy',
      what: 'A long air tank along the cylinders. The square box below the turbocharger is the cooler, and the two blue electric motors drive auxiliary blowers.',
      purpose:
        'The turbocharger heats the air to about 180 °C as it compresses it. Sea water cools it to around 40 °C, so more air fits into each cylinder. The receiver smooths the flow to all six.',
      note: 'At low speed there is too little exhaust gas for the turbocharger. A two-stroke engine cannot draw in air by itself, so the blowers start, and below about a third of full power they keep running.',
      wear: [
        ['Air too warm', 'dirt on either side of the cooler tubes.'],
        ['Water in the receiver', 'a blocked drain or a leaking tube; water washes the oil off the liners.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Gas Receiver',
      material: 'Steel, insulated under bright metal sheets',
      what: 'The large silver tank along the top. A bellows joins it to every exhaust valve housing, and a wide pipe leads from it to the turbine.',
      purpose:
        'Each cylinder sends out its gas in a sudden burst. The tank evens out these bursts, so the turbine gets a steady flow. The bellows give way as the hot tank grows longer.',
      note: 'Car engines use narrow manifolds to keep the pulses strong. Here steady pressure works better. After the turbine the gas is still warm enough to make steam for the ship in a boiler.',
      wear: [
        ['Soot around a bellows', 'a crack from heat and vibration.'],
        ['Uneven thermometer readings', 'one cylinder gets too much or too little fuel.'],
      ],
    },
    turbo: {
      name: 'Turbocharger',
      material: 'Cast iron gas casings, aluminum compressor casing',
      what: 'The large machine beside the engine. Gas enters at the rear and leaves through the square duct. Air enters through the ribbed silencer at the front.',
      purpose:
        'It uses energy left in the exhaust gas to press about three times the normal pressure of air into the engine. The air goes down through the cooler and into the scavenge air receiver.',
      note: 'Without this air the engine could not run, because a two-stroke has to be blown through. The machine is taller than a person, yet it does the same work as the hand-sized turbo of the diesel inline-4.',
      wear: [
        ['Loud barking noise from the silencer', 'surging: dirt in the cooler, filter or ports disturbs the air flow.'],
        ['Falling speed at the same load', 'deposits on the turbine; wash it while running at low load.'],
      ],
    },
    rotor: {
      name: 'Turbocharger Rotor',
      material: 'Nickel alloy blades, forged shaft, milled aluminum wheel',
      what: 'One shaft with a turbine wheel of 36 blades at the rear and a compressor wheel at the front. X-ray shows it inside its casing.',
      purpose:
        'The exhaust gas flows along the shaft and turns the turbine blades. The compressor wheel draws in air along the shaft and throws it outward at high speed, and the scroll turns that speed into pressure.',
      note: 'It really turns more than 100 times as fast as the crankshaft. The turbine works like a small jet engine’s, with separate blades, while the turbo of a car has a one-piece wheel driven from the side.',
      wear: [
        ['Vibration', 'uneven deposits or a damaged blade have upset the balance.'],
        ['Rotor stops soon after the engine', 'worn bearings; it should run on for minutes.'],
      ],
    },
    chain: {
      name: 'Camshaft Chain Drive',
      material: 'Hardened steel chain, rubber-lined guide bars',
      what: 'A double roller chain at the rear between the crankshaft and the camshaft. Both wheels have 28 teeth. Long bars guide its straight runs.',
      purpose:
        'It turns the camshaft in step with the crankshaft, although the two are more than 4 m apart. The rubber on the guide bars calms the chain, which would otherwise swing and whip.',
      note: 'Wheels of the same size give the same speed, because a two-stroke engine needs one turn of the camshaft per turn of the crankshaft. In the diesel inline-4 the camshafts turn at half speed.',
      wear: [
        ['Rattling at low speed', 'a slack chain; tighten it to the maker’s measure.'],
        ['All cylinders fire late', 'the chain has grown longer with wear.'],
      ],
    },
    wheel: {
      name: 'Turning Wheel & Turning Gear',
      material: 'Steel wheel, bronze and steel gears, electric motor',
      what: 'A toothed wheel, 2.5 m across, on the rear end of the crankshaft, with the first piece of the propeller shaft. Beside it stands an electric turning gear.',
      purpose:
        'For maintenance the small pinion slides into mesh and turns the engine very slowly, one turn in several minutes. The marks show the crank angle. The propeller shaft is bolted on behind.',
      note: 'It looks like a flywheel with a starter, but does neither job. The propeller and the heavy running gear keep the engine turning evenly, and air starts it. The engine cannot start while the pinion is in mesh.',
      wear: [
        ['Start is blocked', 'the turning gear is still engaged; this lock protects it.'],
        ['High motor current while turning', 'something is stuck, or a cylinder holds water.'],
      ],
    },
    gallery: {
      name: 'Galleries & Ladders',
      material: 'Galvanized steel grating, painted steel rails',
      what: 'Walkways with handrails on two levels, joined by steep ladders. The rails are 1.1 m high, which shows how large the engine is.',
      purpose:
        'The crew reaches the fuel pumps, valves and covers from the upper level and the crankcase doors from the lower one. The brackets are bolted to the engine, so the walkways move with it.',
      note: 'No other engine on this page needs stairs. On a real ship the galleries go all the way round. Here the exhaust side is left open, so that you can see the machine.',
      wear: [
        ['Rattling grating', 'missing clips.'],
        [
          'Slippery steps',
          'leaking oil. Find the leak: oil on hot surfaces is the most common cause of engine room fires.',
        ],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, oil-resistant rubber sleeves, steel cabinet',
      what: 'The cables that join a control cabinet at the front with every sensor, motor and valve. One arm runs along the foot of the frame, one behind the cylinders, and one under the camshaft case.',
      purpose:
        'It carries readings to the cabinet, and commands back to the governor, valves and blowers. Clamps hold it every few steps, because this engine shakes slowly but strongly and runs for weeks without a stop.',
      note: 'The computer of the car diesel times every injection. Here the camshaft does that, and the wires only set how much fuel is burnt. If they fail, the crew can run the engine by hand from beside it.',
      wear: [
        ['One reading jumps to its limit', 'a broken wire or a loose terminal.'],
        ['Several alarms at once', 'a blown fuse or water in the cabinet.'],
        ['Hard, cracked sleeves on the exhaust side', 'heat from bare metal nearby.'],
      ],
    },
  },
  wiring,
};

export default text;
