import type { AudiText } from '../catalog';
import { wiring } from './wiring/en';

const text: AudiText = {
  name: 'Audi 2.0 TFSI (EA888)',
  tagline: 'The turbocharged four-cylinder of the A4 and many other cars: 252 hp from two liters.',
  specs: [
    ['Displacement', '1,984 cc'],
    ['Bore × stroke', '82.5 × 92.8 mm'],
    ['Compression', '9.6 : 1'],
    ['Power', '252 hp at 5,000 rpm'],
    ['Torque', '370 Nm at 1,600 rpm'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'What is special about the EA888',
  primer: {
    title: 'How a turbocharged gasoline engine fires',
    steps: [
      ['Intake.', 'The turbo pushes air into the cylinder, and the injector sprays gasoline straight into it.'],
      ['Compression.', 'The piston squeezes the mixture 9.6:1. More would make it knock under boost.'],
      ['Power.', 'A spark lights it. The next cylinder follows every 180° of crank rotation, in the order 1-3-4-2.'],
      ['Exhaust.', 'The hot gas joins with that of the other cylinders inside the head and drives the turbo.'],
    ],
    noteTitle: 'Why it needs two balance shafts',
    note: 'In a four-cylinder engine all pistons stop at the same moment, and this shakes the engine twice per turn. Two shafts with off-center weights spin at double speed and push back against it.',
    hint: 'Drag the “Take Apart” slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Cast Iron Block',
      material: 'Gray cast iron with walls 3 mm thin',
      what: 'The backbone of the engine. It holds four bores 88 mm apart, the coolant around them, five walls for the crankshaft and a tunnel for a balance shaft on each side.',
      purpose:
        'Combustion pushes the head up and the crankshaft down. The block holds the two together: the force runs from the head bolts through the five walls into the main bearing caps. Coolant carries away the heat of the bores.',
      note: 'Iron is heavier than aluminum, but it is strong enough for high boost without separate liners. To save weight, Audi casts the walls only about 3 mm thick. The coarse oil separator is cast on as well.',
      wear: [
        ['Blue smoke and rising oil consumption', 'worn bores or stuck piston rings let oil through.'],
        ['Coolant disappears without a puddle', 'a leaking head gasket, or a crack between two bores.'],
      ],
    },
    crank: {
      name: 'Crankshaft',
      material: 'Forged steel, hardened journals',
      what: 'The shaft that turns the push of the pistons into rotation. The outer two crankpins point up while the inner two point down. It runs in five main bearings with a diameter of 52 mm.',
      purpose:
        'Each combustion pushes on a crankpin 46.4 mm away from the axis, and this lever makes the torque. The counterweights balance the crankpins. Oil reaches the rod bearings through holes drilled inside the shaft.',
      note: 'The main bearings are small for 370 Nm, because small bearings cause less friction. At the front, fine teeth join the chain wheel and the belt pulley to the shaft, so that neither can slip.',
      wear: [
        ['Deep knocking under load', 'worn main bearings, often after low oil pressure.'],
        ['Oil drips between engine and gearbox', 'the seal at the rear end has hardened.'],
      ],
    },
    caps: {
      name: 'Main Bearing Caps',
      material: 'Cast iron, bolted from below and from the side',
      what: 'Five strong bridges that hold the crankshaft in the block from below. Each has two large bolts from below and one smaller bolt from either side.',
      purpose:
        'Combustion tries to push the crankshaft out of the block with a force of several tonnes. The caps take it up and pass it on to the block. A thin bearing shell with a film of oil lies between cap and shaft.',
      note: 'The bolts from the side tie the caps to the skirt of the block. Without them, the caps would rock at high boost. The BMW holds its caps with only two bolts each.',
      wear: [
        ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
        ['Crankshaft can be moved lengthwise', 'worn thrust washers at the middle bearing.'],
      ],
    },
    pistons: {
      name: 'Pistons',
      material: 'Cast aluminum, coated skirts, black coated pins',
      what: 'Four pistons with a shallow bowl in the crown and pockets for the valves. A steel pin of 23 mm joins each one to its connecting rod.',
      purpose:
        'Gas pressure pushes on the crown and goes through the pin into the rod. The bowl turns the spray of the injector toward the spark plug. Oil jets cool the piston from below whenever the load is high.',
      note: 'The pin has a coating almost as hard as diamond. It slides directly in the rod, without a bronze bushing. The diesel burns its fuel in a much deeper bowl.',
      wear: [
        ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
        ['Broken land between two rings', 'knocking, often at low speed with full boost.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Steel and cast iron, oil ring in three pieces',
      what: 'Three rings in grooves around each piston. The upper two are 1.2 and 1.5 mm high and seal the gas. The lowest one is 2 mm high and scrapes off oil.',
      purpose:
        "Gas pressure gets behind the top ring and presses it against the bore, so it seals best at full load. The rings also pass much of the piston's heat to the block and its coolant.",
      note: 'Early versions of this engine family were known for burning oil. This generation has an oil ring in three pieces: two thin steel rings and a spring that presses both against the bore.',
      wear: [
        ['Oil level drops quickly', 'the oil ring is stuck with carbon.'],
        ['Weak compression in one cylinder', 'broken ring, worn bore, or a leaking valve.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, big ends cracked apart',
      what: 'Four rods, 144 mm from hole to hole. The big end is broken in two on purpose during production, so rod and cap fit together without any gap.',
      purpose:
        'They turn the up and down motion of the pistons into rotation. With high boost, the push during combustion is far stronger than the pull at the top of the stroke. The upper end is therefore wide at the bottom.',
      note: 'The upper end is shaped like a wedge: narrow above the pin, where little pulls on it, and wide below, where the gas pushes. This saves weight in the place where it shakes most.',
      wear: [
        ['Knocking that follows the engine speed', 'worn rod bearings. Do not drive on.'],
        ['Copper in the oil filter', 'the top layer of a bearing shell has worn away.'],
      ],
    },
    balancers: {
      name: 'Balance Shafts',
      material: 'Steel shafts, partly in needle bearings',
      what: 'Two shafts with off-center weights, one on each side of the block. A chain drives them, and a pair of gears makes one of them turn the other way.',
      purpose:
        'They spin at twice the speed of the crankshaft, up to about 12,000 rpm. Their weights go down when the pistons pull up, and cancel the shaking. Sideways, the two shafts push against each other and cancel out.',
      note: 'The BMW with six cylinders needs none of this. Here, needle bearings carry part of the load, which saves fuel. The rear end of one shaft also drives the coolant pump.',
      wear: [
        ['Humming or shaking from 3,000 rpm', 'shafts installed out of step after a repair.'],
        ['Whining from the front of the block', 'a worn needle bearing.'],
      ],
    },
    gasket: {
      name: 'Head Gasket',
      material: 'Layers of steel with beads around the bores',
      what: 'A thin sheet between block and cylinder head, with four large holes for the bores and small ones for coolant and oil.',
      purpose:
        'It keeps combustion gas, coolant and oil apart. Ten bolts press it together. Around every bore a raised bead works like a spring, so that the seal stays tight when the pressure lifts the head a little.',
      note: 'Only 5.5 mm of metal remain between two bores, and boost raises the pressure on this strip. An engine that has overheated once usually fails here first.',
      wear: [
        ['White smoke and falling coolant level', 'coolant leaks into a cylinder.'],
        ['Rough running on two neighboring cylinders', 'the gasket has burned through between them.'],
      ],
    },
    head: {
      name: 'Cylinder Head',
      material: 'Cast aluminum, exhaust manifold cast in',
      what: 'The aluminum casting above the block. It holds 16 valves, four spark plugs and four injectors. The exhaust manifold is part of it: all four ports end in one flange.',
      purpose:
        'Its underside forms the roofs of the combustion chambers. The ducts of cylinders 1 and 4 join inside the casting, and so do those of 2 and 3. This way one pulse does not disturb the next one.',
      note: 'Coolant flows around the exhaust ducts. It cools the gas before the turbo, so the engine needs no extra fuel for cooling at full load. After a cold start, the same heat warms the engine quickly.',
      wear: [
        ['Coolant in the oil or oil in the coolant', 'a crack, or a leaking gasket.'],
        ['Hesitation and rough cold idle', 'carbon on the intake valves, which no gasoline washes clean.'],
      ],
    },
    valves: {
      name: 'Valves, Springs & Fingers',
      material: 'Steel, exhaust valves filled with sodium',
      what: 'Four valves per cylinder: two of 34 mm for the intake and two of 28 mm for the exhaust. Each has a spring and a small finger with a roller.',
      purpose:
        'The cam presses on the roller, and the finger opens the valve by 10 mm. The spring closes it again. Sodium inside the hollow exhaust valves melts and splashes up and down, which carries heat up the stem.',
      note: 'One end of each finger rests on a small hydraulic element that takes up all play with oil pressure. The valves therefore never need adjusting. On the BMW, a mechanic has to set them with shims.',
      wear: [
        ['Ticking for a few seconds after starting', 'a hydraulic element has lost its oil.'],
        ['Misfire and low compression', 'a burnt exhaust valve or a broken spring.'],
      ],
    },
    cams: {
      name: 'Camshafts',
      material: 'Steel, sliding pieces on the exhaust side',
      what: 'Two hollow shafts at half the speed of the crankshaft. The one on the intake side is simple. The one on the exhaust side carries four sliding pieces with two sets of lobes.',
      purpose:
        'The lobes open the valves. At low engine speed the sliding pieces move 7 mm along the shaft, and a smaller lobe takes over. The exhaust of one cylinder then no longer blows back into the next one, and the turbo answers sooner.',
      note: 'Audi calls this the valvelift system. A pin drops into a spiral groove, and the turning shaft shifts itself. An extra cam at the rear drives the high-pressure fuel pump.',
      wear: [
        ['Power drops and a valve lift code appears', 'a sliding piece or an actuator is stuck.'],
        ['Ticking that follows half the engine speed', 'worn lobe or roller.'],
      ],
    },
    cover: {
      name: 'Camshaft Cover',
      material: 'Die-cast aluminum',
      what: 'The lid over the camshafts. It is also the upper half of their bearings. Eight solenoids for the valve lift lean over the exhaust side, and the vacuum pump sits at the rear.',
      purpose:
        'It holds the camshafts down against the force of the valve springs and keeps the oil in. The four ignition coils sit in the channel in the middle. The vacuum pump supplies the brake booster.',
      note: 'On most engines this lid can come off without a second thought. Here it carries the camshafts, so it is machined together with the head and sealed with liquid sealant instead of a rubber gasket.',
      wear: [
        ['Smell of burnt oil', 'the sealant or the vacuum pump leaks onto hot parts.'],
        ['Hard brake pedal', 'the vacuum pump is worn.'],
      ],
    },
    separator: {
      name: 'Oil Separator',
      material: 'Molded plastic',
      what: 'A flat black box on top of the engine. It holds narrow, winding channels, a wide membrane and two outlets for the cleaned gas.',
      purpose:
        'Some gas always slips past the piston rings and takes oil mist with it. The channels whirl the gas, the oil is thrown to the walls and runs back. The gas is burned again in the engine.',
      note: 'A turbo engine needs two ways out: into the intake manifold as long as there is vacuum, and to the inlet of the turbo under boost. Valves inside pick the right one.',
      wear: [
        ['Whistling at idle, oil cap hard to lift', 'the membrane is torn and lets in air.'],
        ['Oil in the intake pipes', 'the channels are clogged with sludge.'],
      ],
    },
    ignition: {
      name: 'Coils & Spark Plugs',
      material: 'Pencil coils, plugs with fine electrodes',
      what: 'Four ignition coils, each pushed directly onto its spark plug. The plugs sit in tubes in the middle of the cylinder head.',
      purpose:
        'Each coil turns the 12 V of the car into about 30,000 V. The spark jumps shortly before the piston reaches the top, so that the pressure peaks when the piston is already on its way down.',
      note: 'Dense, boosted air makes it harder for the spark to jump. The gap at the plug is therefore small, and the plugs are replaced more often than in an engine without a turbo.',
      wear: [
        ['Shaking under full throttle', 'a coil with a crack, or a worn spark plug.'],
        ['Engine light flashes', 'misfires. Unburned fuel can melt the catalyst.'],
      ],
    },
    fuel: {
      name: 'Direct Injection',
      material: 'Steel rail, high-pressure pump, four injectors',
      what: 'A pump on the rear of the cover, a thick steel rail and four injectors that reach straight into the combustion chambers from the intake side.',
      purpose:
        'The exhaust camshaft drives the pump, four strokes per turn. It raises the fuel to about 200 bar. Each injector then sprays fine jets into the cylinder within a few thousandths of a second. The evaporating fuel cools the air.',
      note: 'Because the fuel cools the air inside the cylinder, the engine can take more boost before it knocks. Some versions have four more injectors in the intake. The diesel needs up to 2,000 bar.',
      wear: [
        ['Long cranking when hot', 'the pump or an injector does not hold the pressure.'],
        ['Smell of gasoline in the oil', 'a leaking injector, or a worn seal in the pump.'],
      ],
    },
    intake: {
      name: 'Intake Manifold & Throttle',
      material: 'Molded plastic, aluminum throttle',
      what: 'A plastic box with four short curved pipes, bolted to the head. The throttle sits below its front end. A flap waits in front of every intake port.',
      purpose:
        'Compressed and cooled air comes up through the throttle and spreads over the four cylinders. At low load a small vacuum motor closes the flaps. The air then tumbles into the cylinder and mixes better with the fuel.',
      note: 'One throttle is enough here, because the turbo sets most of the air flow. The BMW has six, one right in front of each cylinder, for the fastest possible answer to the pedal.',
      wear: [
        ['Fault code for the intake flaps', 'worn shaft or a stuck vacuum motor.'],
        ['Hissing under acceleration', 'a leaking charge air hose at the throttle.'],
      ],
    },
    turbo: {
      name: 'Turbocharger',
      material: 'Cast steel turbine, aluminum compressor',
      what: 'Two wheels on one shaft, bolted straight to the cylinder head. The exhaust drives the rear wheel, and the front wheel draws in air and compresses it.',
      purpose:
        'Hot exhaust spins the shaft at well over 100,000 rpm. The compressor packs more air into the cylinders, so that more fuel can burn. Oil and coolant flow through the housing in the middle and protect the bearings.',
      note: 'Its steel stands gas of up to 950 °C. An electric motor moves the wastegate, a flap that leads gas past the turbine. It can open fully after a cold start to heat the catalyst.',
      wear: [
        ['Rattle when you lift off the pedal', 'a worn wastegate flap or linkage.'],
        ['Whining and blue smoke', 'worn bearings. The shaft has too much play.'],
      ],
    },
    exhaust: {
      name: 'Catalyst & Exhaust Pipe',
      material: 'Ceramic core in stainless steel',
      what: 'A steel can that stands right behind the turbo. Inside is a ceramic core with thousands of fine channels. A pipe leads from it to the rear.',
      purpose:
        'The core is coated with precious metals. On this surface carbon monoxide, unburned fuel and nitrogen oxides turn into carbon dioxide, water and nitrogen. One oxygen sensor sits before the core and one behind it.',
      note: 'A catalyst works only when it is hot, above roughly 300 °C. Right behind the turbo, it gets there soon after starting. The BMW has two of them, one for each group of three cylinders.',
      wear: [
        ['Rattling at certain speeds', 'the ceramic core has broken.'],
        ['Loss of power at high speed', 'melted channels block the gas, often after misfires.'],
      ],
    },
    chain: {
      name: 'Timing Chains & Cam Adjusters',
      material: 'Three toothed chains, steel wheels, plastic guides',
      what: 'Three chains at the front of the engine. The longest drives both camshafts, the second the balance shafts, and the shortest the oil pump.',
      purpose:
        'They keep the valves and balance shafts exactly in step with the pistons. Tensioners press on the guides and take up slack. In each camshaft wheel sits an adjuster that turns the shaft a little earlier or later with oil pressure.',
      note: 'Early versions of this engine family were known for a weak chain tensioner. This one has a stronger tensioner and guides that cause less friction. Both camshafts are adjustable, not only the intake one.',
      wear: [
        ['Rattle for a second after a cold start', 'the tensioner loses its oil, or the chain has stretched.'],
        ['Fault code for cam and crank position', 'a stretched chain. Have it checked before it jumps.'],
      ],
    },
    timingcase: {
      name: 'Timing Covers',
      material: 'Die-cast aluminum below, plastic above',
      what: 'Two covers over the chains at the front of the engine. The upper one carries a solenoid in front of each camshaft, and the lower one holds the front seal of the crankshaft.',
      purpose:
        'They keep the oil of the chains inside. The two solenoids push on the oil valves in the middle of the cam adjusters. The computer uses them to decide how early the valves open and close.',
      note: 'The upper cover is light plastic and comes off for a look at the chain. The lower one is sealed with liquid sealant and has to be replaced or cleaned with care after every removal.',
      wear: [
        ['Oil at the front of the engine', 'the crankshaft seal or the sealant leaks.'],
        ['Oil in the plug of a solenoid', 'its seal has failed.'],
      ],
    },
    cooling: {
      name: 'Coolant Pump & Rotary Valves',
      material: 'Plastic housing, two rotating drums',
      what: 'One module on the side of the block that holds the pump, two rotary valves and their electric motor. It takes the place of a normal thermostat.',
      purpose:
        'A small toothed belt at the rear of a balance shaft drives the pump. The drums have windows, and their position decides whether coolant flows to the radiator, the heater or the oil cooler, or stands still.',
      note: 'After a cold start the coolant hardly moves, so the engine warms up quickly. Later the computer sets anything between 85 °C and 107 °C: hot to save fuel, cooler for full power.',
      wear: [
        ['Puddle or pink crust below the intake', 'the module leaks. This is a well-known fault.'],
        ['Engine warms up slowly or runs hot', 'a rotary valve is stuck.'],
      ],
    },
    accessory: {
      name: 'Belt Drive',
      material: 'Ribbed belt, steel pulleys, rubber damper',
      what: 'A single ribbed belt at the front. The pulley on the crankshaft drives the alternator and the compressor of the air conditioning. A spring-loaded roller keeps it tight.',
      purpose:
        'The alternator charges the battery, and the compressor cools the car. The crankshaft pulley is also a damper: its heavy rim sits on a ring of rubber and calms the twisting of the shaft.',
      note: 'There are few pulleys, because the coolant pump has its own belt at the rear and the power steering is electric. The BMW needs two belts for its accessories.',
      wear: [
        ['Squealing after starting', 'worn belt or a weak tensioner.'],
        ['Wobbling pulley', 'the rubber in the damper has come loose.'],
      ],
    },
    oilpump: {
      name: 'Oil Pump',
      material: 'Die-cast aluminum, driven by its own chain',
      what: 'A gear pump in the oil pan with a pickup and a strainer. One of its two gears can slide sideways, so the teeth overlap more or less.',
      purpose:
        'It sends oil to the bearings, the camshafts, the chain tensioners and the turbo. The less the gears overlap, the less oil they move. The pump therefore delivers only as much as the engine needs.',
      note: 'It knows two levels of pressure. At low speed and load the lower one is enough and saves fuel. For more, the computer switches a valve, and the pressure rises.',
      wear: [
        ['Red oil light', 'stop at once. Too little oil, a clogged strainer or a worn pump.'],
        ['Rattling chain and low pressure', 'sludge in the strainer.'],
      ],
    },
    oilfilter: {
      name: 'Oil Filter & Cooler',
      material: 'Aluminum bracket, screw-on filter, stacked cooler',
      what: 'An aluminum bracket on the intake side. It carries the oil filter, the oil cooler, the alternator and the compressor of the air conditioning.',
      purpose:
        'All oil from the pump passes the filter first and then the cooler. There it gives its heat to the coolant through thin plates. Oil and coolant flow through every other gap and never meet.',
      note: 'The filter hangs upside down and is changed from above without a mess. A valve in the same bracket can switch off the oil jets under the pistons, which saves work for the pump.',
      wear: [
        ['Oil on the side of the block', 'the seal under the bracket leaks.'],
        ['Oil in the coolant', 'a plate in the cooler is cracked.'],
      ],
    },
    pan: {
      name: 'Oil Pan',
      material: 'Aluminum above, plastic below',
      what: 'The pan has two parts: an aluminum frame bolted to the block, and a light plastic bowl with the drain plug below it.',
      purpose:
        'It stores several liters of oil, from which the pump draws. The aluminum frame is bolted to the bearing caps as well and stiffens the whole engine. Ribs keep the plastic bowl from humming.',
      note: 'The plastic bowl saves about 1 kg. Its drain plug is plastic too and opens with a quarter of a turn. It is replaced at every oil change.',
      wear: [
        ['Drops under the engine after an oil change', 'the old drain plug was used again.'],
        ['Oil at the joint with the block', 'the sealant has come loose.'],
      ],
    },
    flywheel: {
      name: 'Dual-Mass Flywheel',
      material: 'Steel, long springs in grease',
      what: 'Two heavy steel discs at the rear of the crankshaft, with long curved springs between them. The outer ring of teeth meshes with the starter.',
      purpose:
        'The crankshaft pushes in jolts, two for every turn. The springs swallow them, so that the second disc and the gearbox turn evenly. A wheel with 60 teeth, two of them missing, shows the speed sensor its position.',
      note: 'Four strong pushes at low speed shake a gearbox more than the six smaller ones of the BMW. Without the two discs, driving at 1,600 rpm with full torque would rattle and drone.',
      wear: [
        ['Rattle when switching off', 'worn springs or too much play between the discs.'],
        ['Shudder when pulling away', 'grease on the clutch or a tired flywheel.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Electric motor with planetary gears',
      what: 'A small, strong electric motor beside the flywheel, on the exhaust side. A solenoid with thick terminals is mounted on it.',
      purpose:
        'The solenoid pushes a small gear into the teeth of the flywheel and closes the main contact. The motor then turns the engine at about 250 rpm until it runs by itself, and the small gear slips back.',
      note: 'In cars that switch off at traffic lights, it starts the engine many times more often than before. It is therefore built with stronger bearings, brushes and gears.',
      wear: [
        ['Only a click', 'weak battery, or worn contacts in the solenoid.'],
        ['Whirring without turning the engine', 'the small gear does not engage.'],
      ],
    },
    harness: {
      name: 'Wiring Harness',
      material: 'Copper wires, plastic sleeves, sealed connectors',
      what: 'Bundled wires that link 37 sensors, valves, coils and motors to the engine computer. Branches run over the coils, along the turbo, and above and below the intake ports.',
      purpose:
        'It carries signals to the computer and returns its commands within thousandths of a second. The battery cables of the starter and the alternator are much thicker, because hundreds of amps can flow there.',
      note: 'Eight solenoids for the valve lift alone need sixteen wires. That is why this small engine has more plugs than the BMW with six cylinders. In the car the computer sits in a box nearby. Here it is shown at the rear of the head.',
      wear: [
        ['Fault code for a healthy sensor', 'corroded pin, or a wire broken inside its insulation'],
        ['Misfires in wet weather', 'water in a connector with a damaged seal'],
        ['Several faults at once', 'loose ground point, or a chafed branch'],
      ],
    },
  },
  wiring,
};

export default text;
