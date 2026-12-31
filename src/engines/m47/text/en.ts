import type { M47Text } from '../catalog';
import { wiring } from './wiring/en';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'The M47TU2D20, the two-liter diesel of the X3 2.0d and the 320d: 150 hp from a turbo and common rail.',
  specs: [
    ['Displacement', '1,995 cc'],
    ['Bore × stroke', '84 × 90 mm'],
    ['Compression', '17 : 1'],
    ['Power', '150 hp at 4,000 rpm'],
    ['Torque', '330 Nm at 2,000 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'What is special about the M47',
  primer: {
    title: 'How this diesel fires',
    steps: [
      ['Intake.', 'The turbo pushes plain air into the cylinder. Two separate ports make it swirl.'],
      ['Compression.', 'The piston squeezes the air 17:1. It gets far hotter than 500 °C.'],
      ['Power.', 'Fuel sprays in and lights itself. The next cylinder follows every 180°, in the order 1-3-4-2.'],
      ['Exhaust.', 'The gas drives the turbo. Part of it goes through a cooler and back into the intake.'],
    ],
    noteTitle: 'What common rail means',
    note: 'One pump keeps a shared pipe full of fuel at up to 1,600 bar. The injectors only have to open, at any moment and several times per stroke. A small spray before the main one makes the engine quieter.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Cast Iron Block',
      material: 'Gray cast iron, bores machined into the block',
      what: 'The backbone of the engine. It holds four bores of 84 mm, the coolant around them, and five walls that carry the crankshaft. The code 204D4 marks this version.',
      purpose:
        'Combustion pushes the head up and the crankshaft down. The block holds the two together: the force runs from the head bolts through the five walls into the bearing caps. Coolant carries away the heat of the bores.',
      note: 'The larger six-cylinder diesels of the same family share this construction. Iron is heavy, but it copes with the high pressure of a diesel without extra liners. The skirt reaches well below the crankshaft and makes the block stiff.',
      wear: [
        ['Blue smoke and rising oil consumption', 'worn bores or stuck piston rings let oil through.'],
        ['Coolant disappears without a puddle', 'a leaking head gasket or a cracked head.'],
      ],
    },
    crank: {
      name: 'Crankshaft',
      material: 'Forged steel, hardened journals',
      what: 'The shaft in the lower part of the block. It has four throws and five main bearings. One of its webs carries a toothed ring that drives the balance shafts.',
      purpose:
        'The rods push on the throws and turn the shaft, once for every two strokes. Each web has a counterweight. The rear end turns the flywheel, the front end turns the chains and the belt.',
      note: 'The throws stand 45 mm off center, half the stroke of 90 mm. Cylinders 1 and 4 rise together, and so do 2 and 3. The bearings are wide, because a diesel pushes harder than a gasoline engine.',
      wear: [
        ['Deep knocking under load', 'worn main or rod bearings; measure the oil pressure first.'],
        ['Squeal and shaking from the front', 'the rubber in the belt pulley has come loose.'],
      ],
    },
    caps: {
      name: 'Main Bearing Caps',
      material: 'Cast iron, bolts M10, three-layer shells',
      what: 'Five caps below the crankshaft, each held by two bolts. Together with the walls of the block they enclose the main bearings.',
      purpose:
        'With every combustion the crankshaft is pushed down, and the caps hold it. The shaft does not touch the shells: it floats on a film of oil, thinner than a hair, that the oil pump keeps supplied.',
      note: 'The housing of the balance shafts is bolted to the same caps from below. The bolts are stretched when they are tightened, so new ones are needed after every removal.',
      wear: [
        ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
        ['Copper color showing on the shells', 'the soft top layer has worn away.'],
      ],
    },
    pistons: {
      name: 'Pistons',
      material: 'Aluminum, coated skirts, steel pins',
      what: 'Four pistons with a deep bowl in the crown and four shallow pockets for the valves. A steel pin joins each one to its connecting rod.',
      purpose:
        'The gas pushes on the crown, and the force goes through the pin into the rod. The fuel burns inside the bowl. Its cone in the middle turns the spray around, so that it mixes with the air.',
      note: 'In a gasoline engine the bowl would be shallow and the flame would spread through the whole chamber. Here the bowl is the chamber: at the top, the piston almost touches the head.',
      wear: [
        ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
        ['Melted edge of the bowl', 'an injector that drips or sprays too much.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Steel and cast iron, oil ring with a spring',
      what: 'Three rings in grooves around each piston. The upper two seal the gas, and the lowest one scrapes the oil off the bore.',
      purpose:
        "The pressure of the gas gets behind the top ring and presses it against the bore, so it seals best at full load. The rings also pass much of the piston's heat to the block.",
      note: 'A diesel lights its fuel only with hot, well-squeezed air. If the rings leak, the air stays too cool. So worn rings first show up as bad starting on a cold morning.',
      wear: [
        ['Hard starting with white smoke', 'low compression, or glow plugs that do not heat.'],
        ['Oil mist from the filler neck', 'gas passes the rings into the crankcase.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, cap cracked off, bronze bushing',
      what: 'Four rods, 136 mm long from middle to middle, join the pistons to the crankshaft. The big end is split so that it fits around the crankpin.',
      purpose:
        'Each rod passes the push of its piston to the crankshaft and turns the up and down into rotation. Near the top of the exhaust stroke it has to pull, because it slows the piston down.',
      note: 'The big end is made in one piece and then cracked apart. The two rough faces fit only each other, and never slip. Caps must therefore never be swapped between rods.',
      wear: [
        ['Sharp knock that follows engine speed', 'too much gap in a rod bearing.'],
        ['One piston sits lower than the others', 'a bent rod, often after water got into the intake.'],
      ],
    },
    balancers: {
      name: 'Balance Shafts & Oil Pump',
      material: 'Steel shafts in an aluminum housing',
      what: 'A module under the crankshaft, inside the oil pan. Two shafts with off-center weights lie side by side. In front of them sits the oil pump, with its own small chain.',
      purpose:
        'All four pistons stop at the same moment, and this shakes the engine twice per turn. The shafts spin twice as fast as the crankshaft, in opposite directions, and push back. The pump sends oil to all bearings.',
      note: 'The Audi on this page carries its two shafts in the block and drives them by chain. Here a gear on the crankshaft drives them directly. They must be set to the marks when they are fitted.',
      wear: [
        ['Humming that rises with engine speed', 'worn gears or bearings of the balance shafts.'],
        ['Oil light at idle', 'little oil, a blocked strainer or a tired pump.'],
      ],
    },
    gasket: {
      name: 'Head Gasket',
      material: 'Several layers of coated spring steel',
      what: 'A thin steel gasket between block and head. It has round openings for the bores and small ones for oil, coolant and bolts.',
      purpose:
        'It keeps apart three things that must not mix: burning gas, oil and coolant. Pressed beads around each bore act like springs and keep sealing when the hot head lifts a tiny amount.',
      note: 'The gasket comes in several thicknesses. The mechanic measures how far the pistons stick out of the block and picks one. The air gap above the piston decides the compression of 17:1.',
      wear: [
        ['White smoke and lost coolant', 'coolant leaks into a cylinder.'],
        ['Hard coolant hoses when cold', 'gas leaks into the coolant.'],
      ],
    },
    head: {
      name: 'Cylinder Head',
      material: 'Cast aluminum, steel valve seats',
      what: 'The lid of all four cylinders. It holds the ports, 16 valves, both camshafts, and in the middle of each cylinder the injector.',
      purpose:
        'It keeps the pressure of combustion in and lets the gases in and out. Air crosses from the intake side to the exhaust side, and coolant flows close to the hot spots between the valves.',
      note: 'The valves stand upright and the roof is flat, because the fuel burns in the piston. Each cylinder has two intake ports of different shape. Together they set the air spinning around the injector.',
      wear: [
        ['Bubbles in the coolant tank', 'a leaking gasket or a crack in the head.'],
        ['Oily, sooty crust around an injector', 'its copper seal leaks; change it soon.'],
      ],
    },
    valves: {
      name: 'Valves & Roller Fingers',
      material: 'Heat-resistant steel, sheet steel fingers',
      what: '16 valves, two for the air and two for the exhaust of each cylinder. Between valve and cam lies a finger with a roller, held at one end by a hydraulic element.',
      purpose:
        'The cam presses on the roller, and the finger pushes the valve open. The spring closes it again. The hydraulic element takes up all play with oil pressure, so nothing has to be adjusted.',
      note: 'All 16 valves are alike, with heads of 25.9 mm. In most engines the intake valves are larger. The rollers save fuel, because rolling costs less effort than sliding.',
      wear: [
        ['Ticking from the top after starting', 'a hydraulic element has lost its oil.'],
        ['One cylinder without compression', 'a bent or burnt valve, often after chain trouble.'],
      ],
    },
    cams: {
      name: 'Camshafts',
      material: 'Steel shafts with hardened lobes',
      what: 'Two shafts in the head, one over the intake valves and one over the exhaust valves. A pair of equal gears at the front joins them.',
      purpose:
        'Each shaft turns once for two turns of the crankshaft. Its eight lobes open the valves at the right moment. The chain drives only one of the shafts, and the gears turn the other one the opposite way.',
      note: 'The gears save a wide chain around both camshafts, as the gasoline engines on this page have. The front end of the exhaust camshaft also turns the vacuum pump for the brakes.',
      wear: [
        ['Less power and a steady tick', 'a worn lobe opens its valve less.'],
        ['Code for camshaft and crankshaft', 'a stretched chain has shifted the timing.'],
      ],
    },
    cover: {
      name: 'Cylinder Head Cover',
      material: 'Cast aluminum with a rubber seal',
      what: 'The lid over the camshafts. It carries the oil filler cap and a separator for oil mist. The injectors stand in a channel along its middle.',
      purpose:
        'It keeps the oil in and dirt out. Some gas always slips past the pistons. The separator spins the oil out of this gas before a hose leads it into the intake air.',
      note: 'In the car, a plastic cover with foam lies on top and dampens the noise. A blocked separator is a well-known weak point: pressure then builds up inside and presses oil out at the seals.',
      wear: [
        ['Oil leaks in several places at once', 'a blocked separator raises the pressure.'],
        ['Oil in the turbo hoses', 'the separator no longer catches the mist.'],
      ],
    },
    injectors: {
      name: 'Injectors & Fuel Rail',
      material: 'Hardened steel, forged steel rail and lines',
      what: 'Four injectors stand upright in the middle of the cylinders. Short steel lines join them to the rail, a thick pipe along the intake side.',
      purpose:
        'The rail stores fuel at up to 1,600 bar, so that every injector finds the same pressure. A small magnet valve lets the needle lift, and the fuel sprays through tiny holes into the bowl.',
      note: 'The first M47 used a distributor pump that made the pressure anew for each cylinder. With the common rail, pressure no longer depends on engine speed. The two sprays per stroke can be timed freely.',
      wear: [
        ['Rough idle and knocking', 'one injector sprays too much; compare how much each one returns.'],
        ['Long cranking when warm', 'an injector leaks fuel back, so the rail pressure stays low.'],
      ],
    },
    hpump: {
      name: 'High-Pressure Pump',
      material: 'Aluminum housing, steel plungers',
      what: 'The pump on the intake side, behind the timing case. Three plungers stand around one shaft like the points of a star.',
      purpose:
        'An off-center piece on the shaft pushes the plungers outward one after the other. They press the fuel into the rail. A metering valve at the inlet lets in only as much as is needed.',
      note: 'The pump sits in the middle of the chain drive: one chain comes up from the crankshaft, the next one leads on to the camshaft. The fuel also lubricates it, so bad fuel ruins it.',
      wear: [
        ['Engine dies under full load', 'the pump or a clogged fuel filter cannot keep the pressure.'],
        ['Metal glitter in the fuel filter', 'the pump is wearing out and endangers the injectors.'],
      ],
    },
    glow: {
      name: 'Glow Plugs',
      material: 'Heating rod in a steel body',
      what: 'Four slim heaters, one for each cylinder. They are screwed into the head below the intake ports, and their tips reach into the combustion chamber.',
      purpose:
        'On a cold start, the metal takes too much heat from the air. The tips glow at about 1,000 °C and help the first sprays to light. They stay on for a while, so that the engine runs smoothly.',
      note: 'A gasoline engine needs its spark plugs for every combustion. A warm diesel needs no glow plugs at all, so a broken one is often noticed only when winter comes.',
      wear: [
        ['Shaking and smoke after a cold start', 'one or more plugs no longer heat.'],
        ['The plug will not come out', 'it is stuck with carbon; warm the engine and be patient.'],
      ],
    },
    intake: {
      name: 'Intake Manifold with Swirl Flaps',
      material: 'Black plastic, steel flap shaft',
      what: 'A long plastic box beside the head with two ducts for each cylinder. In one duct of each pair sits a small flap. One shaft turns all four of them.',
      purpose:
        'It spreads the cooled air evenly over the cylinders. At low speed the flaps shut one duct, and all air rushes through the other. This makes it spin faster, so the fuel burns with less soot.',
      note: 'These flaps are the most feared part of the engine. If a screw or a flap breaks off, it falls into the cylinder and wrecks piston and valves. Many owners have them removed and the holes closed.',
      wear: [
        ['Rattle or sudden loud knocking', 'a loose flap; stop the engine at once.'],
        ['Oil around the ducts, less power', 'worn flap shafts and thick soot inside.'],
      ],
    },
    egr: {
      name: 'Exhaust Recirculation & Cooler',
      material: 'Stainless steel, aluminum valve housing',
      what: 'A pipe leads from the exhaust manifold around the front of the engine, through a small cooler, to a valve in front of the intake manifold.',
      purpose:
        'At light load the valve lets some exhaust back in. This gas no longer burns, so the flame stays cooler and makes less nitrogen oxide. The cooler gives the heat to the coolant.',
      note: 'The valve is moved by vacuum, not by an electric motor as in newer engines. Soot from the exhaust and oil mist from the crankcase meet here and form a sticky crust, which narrows the way.',
      wear: [
        ['Black smoke and slow response', 'the valve is stuck open with soot.'],
        ['Engine warms up slowly', 'a leaking valve, or a thermostat that stays open.'],
      ],
    },
    turbo: {
      name: 'Turbocharger',
      material: 'Cast iron turbine, aluminum compressor',
      what: 'A turbine and a compressor on one shaft, below the exhaust manifold. A ring of movable vanes surrounds the turbine wheel. The pipe from the air filter comes in at the front.',
      purpose:
        'The exhaust spins the turbine, up to 200,000 times a minute. The compressor on the same shaft presses more air into the engine. More air lets more fuel burn.',
      note: 'At low speed the vanes close, so that the gas hits the wheel faster. At high speed they open. That is why 330 Nm are ready at 2,000 rpm. The Audi uses a fixed housing and a flap instead.',
      wear: [
        ['Whistle or howl and blue smoke', 'worn bearings; oil gets into the intake.'],
        ['Full power only after a restart', 'the vanes stick with soot and the boost overshoots.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Manifold',
      material: 'Heat-resistant cast iron with bellows',
      what: 'A collecting pipe on the side of the head opposite the intake. It takes the exhaust of all four cylinders and leads it down into the turbo.',
      purpose:
        'Short ways keep the gas hot and fast, so that more of its energy reaches the turbine. Two bellows let the pipe grow longer when it heats up, without tearing at its bolts.',
      note: 'At its front end the pipe for the exhaust recirculation branches off. Diesel exhaust is cooler than that of a gasoline engine, but the manifold still glows dull red after a long climb.',
      wear: [
        ['Ticking when cold, smell of exhaust', 'a crack or a leaking gasket.'],
        ['Soot marks beside a flange', 'gas escapes there; a stud may have snapped.'],
      ],
    },
    chain: {
      name: 'Timing Chains',
      material: 'Steel roller chains, plastic guides',
      what: 'Two chains in a row: one from the crankshaft up to the high-pressure pump, and one from there to a camshaft. A third, smaller chain drives the oil pump.',
      purpose:
        'They keep the valves and the pistons in step. From wheel to wheel the speed drops until the camshaft turns half as fast as the crankshaft. Tensioners press the guides against the slack side.',
      note: 'This version has its chains at the front, where they can be reached. On the engine that followed, BMW moved them to the flywheel side, and a worn chain became a very costly repair.',
      wear: [
        ['Scraping or rattling from the front', 'a longer chain or broken guides.'],
        ['Rattle for a second after starting', 'a tensioner has lost its oil pressure.'],
      ],
    },
    timingcase: {
      name: 'Timing Case & Vacuum Pump',
      material: 'Cast aluminum',
      what: 'The cover over the chains at the front of the engine. At its top sits the round vacuum pump, on the end of the exhaust camshaft.',
      purpose:
        'The case keeps oil in and carries the seal of the crankshaft. The pump sucks air out of the brake booster, so that a light foot is enough to stop the car.',
      note: 'A diesel has no throttle that makes a vacuum, so it needs this pump. The same vacuum moves the vanes of the turbo, the recirculation valve and the swirl flaps.',
      wear: [
        ['Hard brake pedal', 'a weak pump or a torn vacuum hose.'],
        ['Oil drips behind the belt pulley', 'the seal of the crankshaft has hardened.'],
      ],
    },
    cooling: {
      name: 'Coolant Pump & Thermostat',
      material: 'Aluminum housing, plastic impeller',
      what: 'The pump sits on the front of the engine and is turned by the belt. Next to it is the thermostat, a valve that opens by itself when it gets warm.',
      purpose:
        'The pump drives the coolant around the bores and through the head. The thermostat keeps the way to the radiator closed until the coolant has reached about 88 °C. So the engine warms up quickly.',
      note: 'A diesel wastes less heat than a gasoline engine and warms up slowly. With a thermostat that no longer closes, it may never get properly warm on a winter motorway, and it burns more fuel.',
      wear: [
        ['Temperature stays low while driving', 'the thermostat no longer closes.'],
        ['Drops or white crust below the pump', 'its shaft seal is worn.'],
      ],
    },
    accessory: {
      name: 'Belt Drive & Accessories',
      material: 'Ribbed rubber belt, steel and plastic pulleys',
      what: 'One ribbed belt at the front turns the alternator, the coolant pump, the pump for the steering and the compressor of the air conditioning.',
      purpose:
        'The belt takes power from the pulley on the crankshaft. A roller on a spring arm keeps it tight. The heavy rim of the pulley rests on rubber and calms the twisting of the crankshaft.',
      note: 'The hard, separate pushes of a diesel twist the crankshaft more than a gasoline engine would. The rubber in the pulley works hard here and ages. When it lets go, the belt stops too.',
      wear: [
        ['Squeal after a cold start', 'a worn belt or a weak tensioner.'],
        ['The rim of the pulley wobbles', 'the rubber has come loose; replace it soon.'],
      ],
    },
    oilfilter: {
      name: 'Oil Filter & Oil Cooler',
      material: 'Aluminum housing, paper element',
      what: 'An upright housing on the intake side with a paper filter inside. The stack of plates beside it cools the oil with coolant.',
      purpose:
        'All oil from the pump passes the filter before it reaches the bearings. If the paper is blocked, a valve lets the oil past it. Dirty oil is better than none.',
      note: 'The filter is changed from above by turning off the cap, so nobody has to crawl under the car. After a cold start, the coolant warms up first and then helps to warm the oil.',
      wear: [
        ['Oil runs down below the housing', 'a hardened seal on the cap or at the block.'],
        ['Oil in the coolant tank', 'the oil cooler leaks inside.'],
      ],
    },
    pan: {
      name: 'Oil Pan',
      material: 'Cast aluminum with cooling ribs',
      what: 'The tub under the block. It holds about 5.5 liters of oil and encloses the balance shafts. The tube for the dipstick starts here.',
      purpose:
        'The oil runs back into it, gives off heat and settles until the pump draws it in again. The stiff casting also braces the block and the gearbox.',
      note: 'With four driven wheels, as in the X3, a front axle passes this area. The pan of that car has a different shape from the one of the rear-driven 320d. This model shows a plain pan.',
      wear: [
        ['Oil drops along the edge', 'a leaking gasket, or a crack after hitting a curb.'],
        ['Level rises between oil changes', 'fuel gets into the oil; change it soon.'],
      ],
    },
    flywheel: {
      name: 'Dual-Mass Flywheel',
      material: 'Steel and cast iron with long springs',
      what: 'Two heavy discs on the rear end of the crankshaft, joined by long, curved springs. The outer edge carries the teeth for the starter.',
      purpose:
        'The first disc smooths the pushes of the cylinders. The springs swallow what is left, so that the gearbox hardly feels it. The clutch presses against the rear face.',
      note: 'Only four strong pushes for two turns would make the gears rattle loudly. That is why diesels were among the first cars with such a flywheel. With an automatic gearbox, a thin disc takes its place.',
      wear: [
        ['Rattle at idle that stops with the clutch', 'worn springs in the flywheel.'],
        ['Heavy clunk when switching off', 'too much play between the two discs.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Steel, copper windings, small gears',
      what: 'An electric motor at the rear, beside the flywheel. Its small gear slides into the teeth of the flywheel only while the engine is being started.',
      purpose:
        'A solenoid pushes the small gear forward and switches on the current. The motor then turns the engine until it runs by itself. A gear inside makes the fast motor slow and strong.',
      note: 'Squeezing air 17:1 takes a lot of effort, so a diesel needs a stronger starter and a larger battery than a gasoline engine of the same size.',
      wear: [
        ['Only a click', 'a weak battery, a bad contact or a worn solenoid.'],
        ['It spins but the engine stands still', 'the small gear no longer engages.'],
      ],
    },
    harness: {
      name: 'Wiring Harness',
      material: 'Copper wires in plastic conduit',
      what: 'All the wires of the engine, with the engine computer they lead to. Sensors report from everywhere, and the computer answers to valves and injectors.',
      purpose:
        'The computer reads the pedal and the sensors, then decides how much fuel each cylinder gets and when. It also sets boost, swirl flaps and the return of exhaust.',
      note: 'A diesel has no ignition coils, so its harness is simpler than that of the gasoline engines here. In the car the computer sits in a dry box beside the engine. It is placed behind the head here to keep the wires short.',
      wear: [
        ['Fault that comes and goes', 'a chafed wire or a loose plug near the injectors.'],
        ['Several sensors fail at once', 'their shared 5 V supply has a short circuit.'],
      ],
    },
  },
  wiring,
};

export default text;
