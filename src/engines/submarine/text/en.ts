import type { SubmarineText } from '../catalog';
import { wiring } from './wiring/en';

const text: SubmarineText = {
  name: 'Submarine Opposed-Piston Diesel',
  tagline: 'A two-stroke with two pistons in every cylinder, two crankshafts and no cylinder heads.',
  specs: [
    ['Displacement', '157 L'],
    ['Bore × stroke', '200 × 2 × 250 mm'],
    ['Cylinders / pistons', '10 / 20'],
    ['Power', '1,600 hp at 720 rpm'],
    ['Firing order', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: {
    all: 'All',
    rotating: 'Rotating',
    topend: 'Cylinders',
    fuel: 'Air & fuel',
    block: 'Frame & systems',
  },
  noteTitle: 'In a submarine',
  primer: {
    title: 'How two pistons share a cylinder',
    steps: [
      ['Compression.', 'Both pistons move toward each other and squeeze the air between their crowns.'],
      ['Power.', 'Fuel sprays in from both sides, burns, and drives the pistons apart.'],
      ['Exhaust.', 'The lower piston uncovers its ports first, and the burnt gas rushes out.'],
      [
        'Scavenging.',
        'The upper piston uncovers the air ports, and the blower sweeps the cylinder clean from top to bottom.',
      ],
    ],
    noteTitle: 'Why one crankshaft leads',
    note: 'The lower crankshaft runs 12° ahead of the upper one. The exhaust ports therefore open first, and also close first, so the last of the fresh air is trapped in the cylinder.',
    hint: 'Turn on X-ray and Run to watch the pistons meet, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Engine Frame',
      material: 'Welded steel plate',
      what: 'A tall box of welded steel plates that holds the whole engine. It has a crankcase at the bottom, a second one at the top, and a narrow waist for the cylinders between them.',
      purpose:
        'Gas pressure pushes the two crankshafts apart. The frame ties them together, so its plates are stretched at every power stroke. Bulkheads carry eleven main bearings for each shaft.',
      note: 'Welded plate is lighter than a cast block and withstands shock better. The narrow waist leaves room for the air and exhaust passages, because the engine has to fit between the curved walls of the hull.',
      wear: [
        ['Fine oil seepage along a weld', 'a crack in the weld. It has to be ground out and welded again.'],
        ['Bearings wearing unevenly along the shaft', 'the frame is distorted or its foot bolts are loose.'],
      ],
    },
    crank: {
      name: 'Lower Crankshaft',
      material: 'Forged steel, hardened journals',
      what: 'The lower of the two crankshafts, more than 3 m long. Ten throws, 36° apart, carry the lower rods. Its rear end drives the generator.',
      purpose:
        'It turns the push of the ten lower pistons into rotation, takes in the power of the upper crankshaft through the vertical drive, and passes everything to the generator.',
      note: 'Because this shaft runs 12° ahead, its pistons are already moving away when the pressure peaks. It therefore delivers clearly more than half of the power.',
      wear: [
        ['Metal flakes in the oil strainer', 'a main or rod bearing is breaking up. Stop the engine.'],
        ['Knock at every turn', 'too much clearance at one crankpin.'],
      ],
    },
    uppercrank: {
      name: 'Upper Crankshaft & Timing Chain',
      material: 'Forged steel, roller chain',
      what: 'The second crankshaft, upside down at the top of the engine. The chain and the large gear at its front end drive the camshafts and the blower.',
      purpose:
        'It collects the push of the ten upper pistons. Part of that power drives the blower and the injection pumps. The rest goes down through the vertical drive to the lower shaft.',
      note: 'It turns the opposite way to the lower shaft and 12° behind it. In a normal engine a cylinder head would stand here, with nothing to do but hold the pressure.',
      wear: [
        ['Rattle at the front of the engine', 'the timing chain has stretched.'],
        ['Low oil pressure at the upper bearings only', 'a blocked oil passage or worn upper bearings.'],
      ],
    },
    rods: {
      name: 'Lower Connecting Rods',
      material: 'Forged steel, bronze bushings, lined big ends',
      what: 'Ten I-section rods between the lower pistons and the lower crankshaft. The big end is split and held together by four bolts.',
      purpose:
        'They carry the push of the pistons down to the crankpins. A passage inside each rod brings oil up to the piston pin and on to the hot piston crown.',
      note: 'In a two-stroke, gas pressure loads the rod on every turn, so it is almost always under compression. The bolts of the big end have an easier life than in a four-stroke.',
      wear: [
        ['Knock that fades when one cylinder is cut out', 'worn big-end bearing of that cylinder.'],
        ['Blue discoloration near the small end', 'lack of oil at the piston pin.'],
      ],
    },
    upperrods: {
      name: 'Upper Connecting Rods',
      material: 'Forged steel, bronze bushings, lined big ends',
      what: 'Ten rods hanging from the upper crankshaft. They have the same shape as the lower ones but work upside down.',
      purpose:
        'They pass the push of the upper pistons to the upper crankshaft. At the same time they time the air ports, because the pistons they hold open and close them.',
      note: 'To pull a piston in the cramped engine room, the crew lifts it out through the top after removing the upper crankshaft. In the V-twin, only the head and barrel have to come off.',
      wear: [
        ['Light knock high up in the engine', 'worn upper rod bearing.'],
        ['Oil found on top of the lower piston', 'too much oil thrown off a worn upper bearing.'],
      ],
    },
    pistons: {
      name: 'Lower Pistons',
      material: 'Cast iron, tin-plated, oil-cooled',
      what: 'Ten long pistons, each with four gas rings near the crown and two oil rings on the skirt. The crown has a shallow dish.',
      purpose:
        'They take the gas pressure and open the exhaust ports at the end of the stroke. The long skirt keeps those ports covered while the piston is at the top.',
      note: 'These pistons run hotter than the upper ones, because all the burnt gas leaves past their edge. Oil sprayed inside the crown carries the heat away.',
      wear: [
        ['Exhaust turning dark at normal load', 'worn or stuck rings, or ports narrowed by carbon.'],
        ['Shiny scuffed streaks on the skirt', 'overheating or too little oil.'],
      ],
    },
    upperpistons: {
      name: 'Upper Pistons',
      material: 'Cast iron, tin-plated, oil-cooled',
      what: 'Ten more pistons that hang upside down in the same cylinders. Their crowns meet the lower ones almost in the middle of the liner.',
      purpose:
        'They form the other wall of the combustion chamber and work as the valves for the fresh air. Two strokes of 250 mm act together like a single one of 500 mm.',
      note: 'With a second piston in place of a head, no heat is lost into a cooled cover, and there are no valves to burn or adjust. That makes for less maintenance far from port.',
      wear: [
        ['Oil mist in the air receiver', 'worn oil rings on the upper pistons.'],
        ['One cylinder firing late or weakly', 'broken gas rings and low compression.'],
      ],
    },
    liners: {
      name: 'Cylinder Liners',
      material: 'Alloy cast iron with pressed-on steel water jacket',
      what: 'Ten open tubes with a row of ports near each end: air ports at the top, larger exhaust ports at the bottom. A ribbed water jacket surrounds the middle.',
      purpose:
        'They guide both pistons and hold the pressure between them. The openings on the sides are for the two injectors and the starting-air valve. Cooling water flows around the hottest zone.',
      note: 'The air ports are cut at an angle, so the air spins on its way down and pushes the burnt gas ahead of it. The diesel and the V-twin need valves for this.',
      wear: [
        ['Cooling water in the oil', 'a cracked liner or a leaking jacket seal.'],
        ['Slowly rising exhaust temperature', 'carbon is closing the exhaust ports. They need scraping.'],
      ],
    },
    verticaldrive: {
      name: 'Vertical Drive',
      material: 'Steel shaft, hardened bevel gears, spring coupling',
      what: 'A vertical shaft behind the last cylinder with a bevel gear at each end. In the middle, a coupling with coil springs joins its two halves.',
      purpose:
        'It locks the two crankshafts together at the same speed, 12° apart, and brings the power of the upper one down to the generator. The springs soak up torsional vibration.',
      note: 'This shaft replaces the timing drive between crankshaft and camshafts of a normal engine, but it carries hundreds of horsepower instead of a few.',
      wear: [
        ['Growl from the rear of the engine', 'pitted teeth on a bevel gear.'],
        ['Rattle at low speed only', 'broken springs in the coupling.'],
      ],
    },
    coupling: {
      name: 'Flexible Coupling & Turning Gear',
      material: 'Forged steel hubs, spring steel discs',
      what: 'Two flanges with a pack of thin steel discs between them, bolted to the rear end of the lower crankshaft. The toothed rim has degree marks on its face.',
      purpose:
        'It passes the full torque to the generator, while the discs bend slightly to make up for small errors in alignment. The crew turns the engine by the teeth for maintenance.',
      note: 'There is no shaft from the engine to the propeller. The engine can run at its best speed whatever the boat is doing, and it can stand wherever there is space.',
      wear: [
        ['Fine red dust around the bolts', 'the flanges are moving against each other. Check the bolts.'],
        ['Vibration that grows with speed', 'cracked discs or poor alignment.'],
      ],
    },
    armature: {
      name: 'Generator Armature',
      material: 'Laminated steel, copper bars, copper commutator',
      what: 'The turning part of the generator: a slotted steel core filled with copper bars, a fan, and a copper commutator made of many separate segments.',
      purpose:
        'Its bars cut through the field of the poles and generate current. The commutator turns this into direct current, which can charge the batteries.',
      note: 'Batteries need direct current, and they are the only source of power under water. That is why the boat does not use a simpler alternating-current generator.',
      wear: [
        ['Black streaks on the copper', 'worn brushes or a commutator that is no longer round.'],
        ['Burnt smell', 'insulation is overheating from overload or blocked cooling air.'],
      ],
    },
    generator: {
      name: 'Generator Housing & Field',
      material: 'Steel yoke, copper field coils, carbon brushes',
      what: 'A heavy steel ring with eight magnet poles inside. Brushes stand around the commutator at the rear, and an air cooler sits on top.',
      purpose:
        'The coils on the poles create the magnetic field. The carbon brushes collect about 1,100 kW from the commutator and feed it to the electric motors or the batteries.',
      note: 'The generator is closed, and its air goes round through a water-cooled radiator. Salty, damp air from the engine room would ruin the insulation.',
      wear: [
        ['Sparks at the brushes', 'worn brushes, weak springs or a dirty commutator.'],
        ['Rising temperature at normal load', 'the air cooler is clogged on its sea-water side.'],
      ],
    },
    blower: {
      name: 'Scavenging Blower Casing',
      material: 'Cast aluminum',
      what: 'The large casing at the front, with the air intake and silencer on top. Two ducts lead from its underside to the air receivers on both sides.',
      purpose:
        'It takes in air and guides it to the cylinders at slightly raised pressure. The wide part toward the engine also covers the gears and the timing chain.',
      note: 'A two-stroke has no intake stroke, so it cannot breathe without a blower. The diesel can start without help from its turbocharger, but this engine could not run at all.',
      wear: [
        ['Oil film in the air ducts', 'leaking shaft seals between gear case and blower.'],
        ['Air pressure lower than normal', 'a clogged intake or worn rotor clearances.'],
      ],
    },
    rotors: {
      name: 'Blower Rotors & Gears',
      material: 'Aluminum rotors, hardened steel gears',
      what: 'Two rotors with three lobes each that turn against each other. A pair of gears keeps them in step, and the upper crankshaft drives them at twice its speed.',
      purpose:
        'Each lobe carries a pocket of air around the outside of the casing and pushes it into the outlet. The rotors never touch, so they need no oil.',
      note: 'They run at 1,440 rpm at full speed. Unlike a turbocharger, which lives on exhaust energy, they take their power from the engine, but they deliver air from the first turn.',
      wear: [
        ['Scraping noise', 'worn bearings let the rotors touch.'],
        ['Whine that gets louder', 'worn timing gears. The rotors will hit each other next.'],
      ],
    },
    receiver: {
      name: 'Air Receivers',
      material: 'Welded aluminum sheet',
      what: 'Two long boxes along the upper half of the engine, one on each side. Round covers give access to the air ports of every cylinder.',
      purpose:
        'They store the air of the blower and feed it evenly to all ten cylinders. Their volume smooths the pulses that arise each time a row of ports opens.',
      note: 'Air reaches each liner from all sides at once, so it enters as an even ring. The inspection covers let the crew check rings and ports without taking the engine apart.',
      wear: [
        ['Puddle of oil at the bottom', 'worn upper oil rings or blower seals. It can catch fire.'],
        ['Soot inside', 'exhaust is blowing back because the exhaust ports are clogged.'],
      ],
    },
    injectors: {
      name: 'Injectors & Fuel Pipes',
      material: 'Hardened steel nozzles, thick-walled steel pipe',
      what: 'Twenty injectors, two per cylinder, facing each other at the middle of the liner. Short, thick pipes connect each one to its own pump.',
      purpose:
        'They spray fuel into the flat space between the piston crowns. Spring-loaded needles open only at high pressure, so the fuel breaks up into a fine mist.',
      note: 'With no head, nothing can sit at the center of the chamber, so the fuel comes from the sides. If one injector fails, the cylinder keeps working with the other.',
      wear: [
        ['Smoke and a knock from one cylinder', 'a dripping nozzle or a sticking needle.'],
        ['Fuel in the leak-off pipe', 'worn needle guide.'],
      ],
    },
    pumps: {
      name: 'Injection Pumps & Cam Housing',
      material: 'Aluminum housing, lapped steel plungers',
      what: 'Twenty single pumps hang in two rows under the housings of the camshafts. A thin control rod runs along each row.',
      purpose:
        'Each pump measures the fuel for one injector and presses it into the pipe at the right moment. The control rod turns all plungers together and so sets the amount of fuel.',
      note: 'The inline-4 diesel on this page has one pump and a shared rail for all cylinders. Here every injector has its own pump, so a fault stops only one of twenty.',
      wear: [
        ['Uneven exhaust temperatures', 'pumps deliver different amounts. Balance them at the rack.'],
        ['Hunting speed at light load', 'a control rod that sticks.'],
      ],
    },
    camshafts: {
      name: 'Camshafts & Tappets',
      material: 'Hardened steel',
      what: 'Two camshafts, one along each side, with ten narrow lobes each. Below every lobe sits a roller tappet that works an injection pump.',
      purpose:
        'The lobes decide when each cylinder gets its fuel. The chain drives both shafts at crankshaft speed, because a two-stroke fires on every turn.',
      note: 'These cams move no valves at all, only pumps. In a four-stroke such as the V-twin, the camshaft turns at half the speed of the crankshaft.',
      wear: [
        ['One cylinder firing late', 'a worn lobe or roller.'],
        ['Loud ticking on one side', 'too much play in a tappet.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Manifolds',
      material: 'Double-walled steel, water-cooled',
      what: 'Two manifolds along the lower half of the engine, one section per cylinder. At the rear each one rises into a pipe that leads out of the hull.',
      purpose:
        'They collect the burnt gas from the lower ports. Cooling water flows between the double walls and keeps the outside cool enough to touch.',
      note: 'In a closed boat, hot pipes would heat the engine room and could set oil on fire. On the surface the gas leaves through valves that must close tightly before every dive.',
      wear: [
        ['White steam in the exhaust', 'the inner wall has rusted through and lets in water.'],
        ['One probe reading higher than the others', 'that cylinder gets too much fuel or too little air.'],
      ],
    },
    startair: {
      name: 'Starting Air System',
      material: 'Steel pipe, bronze valves',
      what: 'A blue pipe along one side with a check valve at every cylinder, and a main valve with a red handwheel at the front.',
      purpose:
        'Compressed air pushes the pistons apart in firing order and turns the engine until it fires. After that the check valves shut and keep the burning gas out of the pipe.',
      note: 'An electric starter for an engine of this size would be enormous. A submarine always has compressed air on board, because it needs it to empty its ballast tanks.',
      wear: [
        ['Pipe hot near one cylinder', 'a leaking check valve. Fix it before the next start.'],
        ['Engine swings but does not turn over', 'low air pressure, or a stuck valve.'],
      ],
    },
    covers: {
      name: 'Crankcase Doors',
      material: 'Cast aluminum with rubber seals',
      what: 'Bolted doors along both sides, five at the bottom and five at the top of each. The lower ones carry round red relief valves.',
      purpose:
        'They keep the oil in and let the crew reach every bearing. If oil mist in the crankcase catches fire, the relief valves open and let the pressure out.',
      note: 'At sea nobody can lift the engine out, so every bearing has to be reachable through a door. A car engine is instead turned over or taken out of the car.',
      wear: [
        ['Oil dripping from an edge', 'a hardened seal or loose bolts.'],
        [
          'Relief valve found open',
          'a hot bearing has ignited the oil mist. Do not open a door until the engine has cooled.',
        ],
      ],
    },
    topcover: {
      name: 'Top Cover',
      material: 'Cast aluminum',
      what: 'An arched cover over the upper crankshaft with five hinged lids, grab rails and a breather at the rear.',
      purpose:
        'It closes the upper crankcase and catches the oil thrown off the upper bearings. The oil runs back to the pan through passages in the frame.',
      note: 'On other engines the valve cover or rocker cover is in this place. Here there is a complete crankshaft under it, so it is lifted for every large repair.',
      wear: [
        ['Oil mist from the breather', 'worn piston rings are leaking gas into the crankcase.'],
        ['Oil along the joint', 'a damaged gasket or loose cover bolts.'],
      ],
    },
    pan: {
      name: 'Oil Pan',
      material: 'Welded steel',
      what: 'A deep trough under the whole engine with sloping sides. Plates across it divide the oil, and it has drain covers on both sides.',
      purpose:
        'It collects the oil from both crankcases so the pump can draw it in again. The cross plates keep the oil from rushing to one end.',
      note: 'A submarine dives and climbs at steep angles. Without the plates, all the oil would run to the bow or the stern, and the pump would suck in air.',
      wear: [
        ['Milky oil', 'water is getting in, often through a liner seal or the oil cooler.'],
        ['Level rising by itself', 'fuel or water is leaking into the oil.'],
      ],
    },
    gearcase: {
      name: 'Front Gear Case, Governor & Gauges',
      material: 'Cast aluminum, steel linkage',
      what: 'A flat case at the front end of the lower crankshaft. The governor stands on it, with rods that lead to both rows of pumps, and a gauge board above.',
      purpose:
        'The gears in it drive the pumps for water and oil. The governor senses the speed and moves the control rods, so that the engine stays at the set speed when the load changes.',
      note: 'When the electrical load drops suddenly, the engine would race within seconds. The governor cuts the fuel at once, and the crew reads the result on the gauges.',
      wear: [
        ['Speed swinging up and down', 'dirty governor oil or play in the linkage.'],
        ['Whine at the front', 'worn pump gears.'],
      ],
    },
    waterpumps: {
      name: 'Water Pumps',
      material: 'Cast iron, and bronze for sea water',
      what: 'Two centrifugal pumps on the front gear case. The dark one moves fresh water, the bronze one sea water. Gears drive both at twice crankshaft speed.',
      purpose:
        'Fresh water circulates through the liners and manifolds. Sea water flows through the coolers, takes over the heat and carries it overboard.',
      note: 'Sea water would eat away the engine, so it never enters it. The two circuits meet only at the thin walls of the coolers. The diesel gives its heat to the air instead.',
      wear: [
        ['Salt in the fresh water', 'a leaking cooler tube.'],
        ['Water dripping at the shaft', 'worn packing. A few drops are normal, a stream is not.'],
      ],
    },
    oilpump: {
      name: 'Oil Pump & Strainer',
      material: 'Aluminum body, steel gears',
      what: 'A gear pump below the crankshaft at the front. A short pipe joins it to the upright strainer beside it.',
      purpose:
        'It draws oil from the pan and presses it through the strainer to the bearings of both crankshafts. The same oil cools all twenty pistons from inside.',
      note: 'The oil has to climb more than 1.5 m to the upper crankshaft. Before starting, a separate hand or electric pump fills the bearings, so that they never run dry.',
      wear: [
        ['Oil pressure falling as the engine warms up', 'worn pump gears or bearings.'],
        ['Pressure drop across the strainer', 'it is clogged. Look for metal in it before cleaning.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, oil-resistant rubber sleeves, screwed metal plugs',
      what: 'The cables that join the probes and contacts of the engine with an alarm panel beside the gauges. The main arm lies on the exhaust manifold and runs back to the generator.',
      purpose:
        'It carries temperatures and warnings to the panel, and the speed and current of the generator set to the control room of the boat. Rubber sleeves keep out oil and salty, damp air.',
      note: 'Nothing here controls the engine. The jet stops without its computer, but this engine starts on air, injects by cams and keeps its speed by flyweights. Without any current, only the warnings are lost.',
      wear: [
        ['One temperature stuck at zero', 'a broken wire or a loose terminal.'],
        ['Alarms that come and go in rough seas', 'a sleeve has worn through and a wire touches metal.'],
      ],
    },
  },
  wiring,
};

export default text;
