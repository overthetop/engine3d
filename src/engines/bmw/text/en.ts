import type { BmwText } from '../catalog';
import { wiring } from './wiring/en';

const text: BmwText = {
  name: 'BMW S54 Straight Six',
  tagline: 'The gasoline engine of the E46 M3: six throttles, 8,000 rpm and no turbocharger.',
  specs: [
    ['Displacement', '3,246 cc'],
    ['Bore × stroke', '87 × 91 mm'],
    ['Compression', '11.5 : 1'],
    ['Power', '343 hp at 7,900 rpm'],
    ['Firing order', '1-5-3-6-2-4'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'Special in the S54',
  primer: {
    title: 'How a high-revving six fires',
    steps: [
      ['Intake.', 'The piston draws air through its own throttle, and an injector adds fuel.'],
      ['Compression.', 'The mixture is squeezed 11.5:1, close to the limit for gasoline.'],
      ['Power.', 'A spark lights it. Every 120° of crank rotation, another cylinder fires.'],
      ['Exhaust.', 'The gas leaves through a pipe of its own, in step with its neighbors.'],
    ],
    noteTitle: 'Why it runs so smoothly',
    note: 'Pistons 1 and 6, 2 and 5, 3 and 4 move in pairs. Their forces cancel out completely, so a straight six needs no balance shafts, even at 8,000 rpm.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Cast Iron Block',
      material: 'Gray cast iron, bores honed in the iron',
      what: 'The backbone of the engine. It holds six bores in one row, only 91 mm apart, with the coolant around them and seven walls that carry the crankshaft.',
      purpose:
        'Combustion pushes the cylinder head up and the crankshaft down. The block holds the two together: the load runs from the head bolts through the seven walls into the main bearing caps. Coolant carries the heat of the bores away.',
      note: 'Most sporty engines have an aluminum block. This one is iron and weighs about 48 kg, but it stays stiff at 8,000 rpm. With 87 mm bores set 91 mm apart, only 4 mm of iron remain between two cylinders.',
      wear: [
        ['Blue smoke after long coasting', 'worn bores or stuck piston rings let oil through.'],
        ['Coolant loss without a puddle', 'a failed head gasket, or a crack between two bores.'],
      ],
    },
    crank: {
      name: 'Crankshaft',
      material: 'Forged steel, hardened journals',
      what: 'A forged shaft with six throws, 120° apart in pairs, and twelve counterweights. Seven main bearings of 60 mm carry it.',
      purpose:
        'The rods push on throws that sit 45.5 mm off center, and this lever turns their force into torque. The counterweights take load off the main bearings. The torque leaves through the flywheel at the rear.',
      note: 'A long shaft twists a little with every firing stroke. At high speed that can turn into a dangerous vibration, so there is a damper inside the front pulley. The short crankshaft of the V-twin does not need one.',
      wear: [
        ['Deep knocking under load', 'worn rod or main bearings. Stop the engine and check the oil pressure.'],
        ['Metal glitter in the oil', 'a bearing shell is breaking up.'],
      ],
    },
    caps: {
      name: 'Main Bearing Caps',
      material: 'Steel, two bolts each',
      what: 'Seven caps that close the bearings of the crankshaft from below. Each holds half a bearing shell and is held by two long bolts.',
      purpose:
        'They keep the crankshaft in place while combustion pushes it down. A film of oil under pressure carries the shaft, so metal does not touch metal. The bolts clamp so hard that the joint never opens.',
      note: 'The sixth bearing from the front also has thrust washers on both sides. They stop the crankshaft from moving lengthwise when the driver presses the clutch.',
      wear: [
        ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
        ['Crankshaft can be moved lengthwise', 'worn thrust washers at the sixth bearing.'],
      ],
    },
    pistons: {
      name: 'Pistons',
      material: 'Cast aluminum, skirts coated with graphite',
      what: 'Six light pistons of about 470 g each. Four pockets in the crown leave room for the valves, and a hollow steel pin joins each piston to its rod.',
      purpose:
        'Gas pressure pushes on the crown and goes through the pin into the rod. The short skirt guides the piston in the bore. Heat leaves through the rings, and through oil that is sprayed at the piston from below.',
      note: 'At 8,000 rpm each piston stops and starts again 267 times a second and covers 24 m per second on average. That is why it is so light. The diesel runs at about half that speed.',
      wear: [
        ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
        ['Holes or melted edges on the crown', 'knocking, or a mixture with too little fuel.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Steel and cast iron, two sealing and one for oil',
      what: 'Three rings in grooves around each piston. The upper two are 1.2 and 1.5 mm high and seal the gas, the lowest one is 2 mm high and scrapes off oil.',
      purpose:
        "Gas pressure gets behind the top ring and presses it against the bore, so it seals best when the load is highest. The rings also pass much of the piston's heat to the iron block and its coolant.",
      note: 'Thin rings weigh little and do not flutter at high speed. The diesel uses higher and stronger ones, because it has to seal about twice the pressure at much lower speed.',
      wear: [
        ['Oil consumption and blue smoke', 'the oil ring is worn or stuck with carbon.'],
        ['Weak compression in one cylinder', 'broken ring, worn bore, or a leaking valve.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, big ends cracked apart',
      what: 'Six slim rods, 139 mm from hole to hole. The big end is broken in two on purpose during production, so rod and cap fit together like two halves of a broken stone.',
      purpose:
        'They turn the up and down motion of the pistons into rotation. During combustion they are pushed together. At high speed the pull at the top of the stroke is even stronger, and the two bolts must hold it.',
      note: 'The rod bearings are the best-known weak point of this engine. Many owners replace them as a precaution, long before they make a noise.',
      wear: [
        ['Light knocking at 2,000 to 3,000 rpm', 'worn rod bearings. Do not drive on.'],
        ['Copper in the oil filter', 'the top layer of a bearing shell has worn away.'],
      ],
    },
    gasket: {
      name: 'Head Gasket',
      material: 'Layers of steel, fire rings around the bores',
      what: 'A thin sheet between block and cylinder head, with six large holes for the bores and small ones for coolant and oil.',
      purpose:
        'It keeps combustion gas, coolant and oil apart. The bolts of the cylinder head press it together. The rings around the bores are a little thicker, so the pressure is highest where the hot gas must stay in.',
      note: 'The gap between two bores is only 4 mm wide, so the gasket has very little sealing surface there. An engine that has overheated once usually fails at this place first.',
      wear: [
        ['White smoke and falling coolant level', 'coolant leaks into a cylinder.'],
        ['Rough running on two neighboring cylinders', 'the gasket has burned through between them.'],
      ],
    },
    head: {
      name: 'Cylinder Head',
      material: 'Cast aluminum, one piece',
      what: 'The aluminum casting above the block. Air comes in on one side and exhaust leaves on the other. It holds 24 valves, both camshafts and six spark plugs.',
      purpose:
        'Its underside forms the roof of the six combustion chambers, sloped on both sides like a tent. The spark plug sits right in the middle, so the flame has an equally short way in every direction.',
      note: 'Coolant flows across the head from the hot exhaust side to the intake side, so every cylinder gets equally cool coolant. It then leaves through three outlets under the throttles.',
      wear: [
        ['Coolant in the oil or oil in the coolant', 'a crack, or a leaking gasket.'],
        ['Head no longer flat', 'overheating. BMW does not allow it to be machined.'],
      ],
    },
    valves: {
      name: 'Valves, Springs & Fingers',
      material: 'Steel, exhaust valves filled with sodium',
      what: 'Four valves per cylinder, two of 35 mm for the intake and two of 30.5 mm for the exhaust. Each has two springs and a small finger between valve and cam.',
      purpose:
        'The cam pushes on the finger, and the finger opens the valve by 12 mm. The springs close it again. Sodium inside the hollow exhaust valves melts and splashes up and down, which carries heat from the head to the stem.',
      note: 'The fingers weigh far less than the bucket tappets found in many engines, so the valves still follow the cams at 8,000 rpm. In return, their gap has to be checked and set with small shims.',
      wear: [
        ['Ticking from the top of the engine', 'too much gap. The shims need to be measured.'],
        ['Loss of power at top speed', 'tired springs let the valves flutter.'],
      ],
    },
    cams: {
      name: 'Camshafts',
      material: 'Hollow cast iron, hardened lobes',
      what: 'Two hollow shafts with twelve lobes each, held by seven bearings. One opens the intake valves, the other the exhaust valves.',
      purpose:
        'The chain turns them at exactly half the speed of the crankshaft. The shape of the lobes decides how far and how long each valve opens. Fine grooves in the lobes bring oil to the fingers.',
      note: 'Both camshafts can be turned while the engine runs: the intake one by 60° of crank rotation, the exhaust one by 45°. A wheel at the rear end of each shaft shows a sensor its position.',
      wear: [
        ['Uneven idle and ticking', 'worn lobes or fingers, often from old oil.'],
        ['Fault code for a camshaft sensor', 'dirt on the sensor, or a damaged wheel.'],
      ],
    },
    cover: {
      name: 'Valve Cover',
      material: 'Cast metal, black wrinkle paint',
      what: 'The lid over the camshafts. Between its two humps runs a channel in which the six ignition coils sit. The oil filler is at the front.',
      purpose:
        'It keeps the oil in, and dirt and water out. Gas that slips past the piston rings collects under it, goes through a separator that removes the oil, and is burned again in the engine.',
      note: 'In the car a plastic trim hides the coils. It is left out here so that you can see them, and the wires that lead to them.',
      wear: [
        ['Smell of burnt oil', 'the cover gasket leaks onto the hot exhaust.'],
        ['Oil in the spark plug holes', 'a seal ring around a plug tube has hardened.'],
      ],
    },
    ignition: {
      name: 'Coils & Spark Plugs',
      material: 'Pencil coils, plugs with two electrodes',
      what: 'Six slim ignition coils, each pushed directly onto its spark plug. The plugs sit in tubes in the middle of the cylinder head.',
      purpose:
        'Each coil turns the 12 V of the car into about 30,000 V. The spark jumps shortly before the piston reaches the top, so that the pressure peaks when the piston is already on its way down.',
      note: 'Every cylinder has its own coil, so the computer can change the ignition for each of them alone. The V-twin has a spark plug too, but the diesel does without: there the hot air lights the fuel.',
      wear: [
        ['Shaking under load', 'a coil with a crack, or a worn spark plug.'],
        ['Fault returns after a new plug', 'oil in the plug tube damages the rubber of the coil.'],
      ],
    },
    fuel: {
      name: 'Fuel Rail & Injectors',
      material: 'Steel rail, six injectors with four holes',
      what: 'A square rail that runs along the engine and feeds six injectors. Each sprays into the intake of its cylinder, just below the throttle.',
      purpose:
        'The pump in the tank holds the fuel at 5 bar. The injectors open once per working cycle and spray four fine jets toward the hot intake valves, where the fuel turns to vapor before it enters the cylinder.',
      note: 'The diesel needs up to 2,000 bar, because it sprays straight into hot compressed air. Here 5 bar are enough, as the fuel has time to mix with the air on its way in.',
      wear: [
        ['Long cranking after a stop', 'the pressure drops because an injector drips.'],
        ['One lean cylinder', 'a clogged injector.'],
      ],
    },
    throttles: {
      name: 'Six Throttle Bodies',
      material: 'Die-cast aluminum, brass plates',
      what: 'Six short pipes with a round plate in each, one for every cylinder. All six turn together on one shaft, driven by an electric motor. A separate valve supplies the air at idle.',
      purpose:
        'The plates decide how much air the engine gets, and therefore its power. They sit right in front of the intake valves, so there is hardly any air left between them to delay the answer.',
      note: 'Most engines have one throttle for all cylinders, far away from the valves. With six, the engine answers the pedal at once. The motor opens all of them completely in about 0.11 s.',
      wear: [
        ['Uneven idle', 'the plates are no longer in step and must be synchronized.'],
        ['Reduced power and a warning light', 'worn gears in the throttle motor.'],
      ],
    },
    funnels: {
      name: 'Intake Funnels',
      material: 'Plastic, shown here in polished metal',
      what: 'Six funnels that draw air from the plenum. In the real engine they are molded into it. Here they are shown apart, so that you can see them.',
      purpose:
        'The wide, rounded mouth lets the air flow in without swirls. When a valve opens, a wave of low pressure runs up the pipe and comes back as high pressure, which pushes extra air into the cylinder.',
      note: 'The length of the pipe decides at which speed that wave helps most. Here it is short, which suits high speeds. Rubber sleeves join the funnels to the throttles and keep vibrations away.',
      wear: [
        ['Hissing and high idle', 'a cracked rubber sleeve draws in false air.'],
        ['Weak pulling with a clean engine', 'a sleeve has slipped off its throttle.'],
      ],
    },
    plenum: {
      name: 'Intake Plenum',
      material: 'Molded plastic, one piece',
      what: 'The large black box beside the cylinder head. Air from the filter enters at the front, past the air mass meter, and spreads to six cylinders.',
      purpose:
        'It is a store of calm air. While one cylinder draws in, the box evens out the pull, so the next one finds the same pressure. That gives all six cylinders the same amount of air.',
      note: 'A turbo engine such as the diesel presses its air in and needs a strong manifold of metal. This engine breathes freely, so light plastic is enough, and it stays cooler too.',
      wear: [
        ['Whistling at idle', 'a leak at the box or its hoses.'],
        ['Oil inside the box', 'the separator for the crankcase gas is worn out.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Manifolds & Converters',
      material: 'Stainless steel pipes, ceramic converters',
      what: 'Two manifolds, each joining three pipes of almost equal length. Directly below them sit two catalytic converters, and from there two pipes lead to the rear.',
      purpose:
        'The pipes keep the pulses of neighboring cylinders apart. In X-ray you can see them: each group of three fires every 240°, so every pulse helps to draw out the next one. The converters then clean the gas.',
      note: 'Because the converters sit so close to the engine, they are hot within seconds and start to work early. The diesel uses the same gas to drive a turbocharger instead.',
      wear: [
        ['Rattling at certain speeds', 'a loose heat shield, or a broken converter core.'],
        ['Ticking when cold that fades', 'a crack or a leaking gasket at a flange.'],
      ],
    },
    chain: {
      name: 'Timing Chain',
      material: 'Double roller chain, steel wheels, nylon guides',
      what: 'A chain with two rows of rollers at the front of the engine. It runs from the crankshaft up to both camshafts, guided by rails and held tight by a tensioner.',
      purpose:
        'It turns the camshafts at half the speed of the crankshaft and keeps valves and pistons in step. Oil pressure and a spring push the tensioner against the slack side, so the chain cannot jump.',
      note: 'A rubber belt would be quieter, but would have to be replaced regularly. This chain normally lasts as long as the engine. Its wheels are joined to the camshafts through the VANOS gears.',
      wear: [
        ['Rattling for a moment after starting', 'the tensioner loses its oil.'],
        ['Engine out of time', 'worn guides or a stretched chain. Valves and pistons may collide.'],
      ],
    },
    timingcase: {
      name: 'Timing Case',
      material: 'Die-cast aluminum',
      what: 'The tall cover at the front of the engine. It closes the space of the timing chain and carries the coolant pump and the thermostat.',
      purpose:
        'It keeps the oil of the chain inside. The front end of the crankshaft passes through a rubber seal at the bottom. Ribs stop the large flat wall from humming.',
      note: 'The accessories bolt straight to the front of the engine, so the case has to be stiff. It ends at the top behind the VANOS unit, which has a housing of its own.',
      wear: [
        ['Oil on the belts', 'the seal of the crankshaft leaks.'],
        ['Oil at the edge of the case', 'a hardened gasket.'],
      ],
    },
    vanos: {
      name: 'Double VANOS Unit',
      material: 'Aluminum housing, oil at 100 bar',
      what: 'The unit at the front of the cylinder head that turns both camshafts while the engine runs. Four solenoid valves sit on top, and a pressure vessel hangs on the exhaust side.',
      purpose:
        'Oil pushes a piston, and the piston slides a gear with slanted teeth. That turns the camshaft against its chain wheel. The valves open earlier or later, for torque at low speed and power at high speed.',
      note: 'Other systems work with the normal oil pressure. This one has its own pump, driven by the exhaust camshaft, which makes 100 bar. So it moves the camshafts within a fraction of a second.',
      wear: [
        ['Rattling at idle', 'worn teeth or play in the gears.'],
        ['Weak pulling below 4,000 rpm', 'hardened seals let the pressure escape.'],
      ],
    },
    cooling: {
      name: 'Coolant Pump & Thermostat',
      material: 'Die-cast aluminum, steel pipe',
      what: 'The pump at the front, the housing of the thermostat beside it, and a long pipe that collects the hot coolant from the cylinder head.',
      purpose:
        'The pump pushes coolant into the block. From there it rises to the exhaust side of the head and flows across to the intake side. The thermostat opens at 80 °C and then sends it to the radiator.',
      note: 'An engine for high speeds makes a lot of heat, so its thermostat opens early. The V-twin has no coolant at all: it gives its heat straight to the wind.',
      wear: [
        ['Temperature rises in traffic', 'a worn pump, or a thermostat that stays shut.'],
        ['Coolant dripping at the front', 'the seal on the shaft of the pump is worn.'],
      ],
    },
    accessory: {
      name: 'Belt Drive',
      material: 'Ribbed belts, steel pulleys, rubber damper',
      what: 'Two ribbed belts at the front. The long one drives coolant pump, alternator and power steering pump, the short one the compressor of the air conditioning.',
      purpose:
        'A pulley on the crankshaft moves them all. It has a ring of rubber inside, which also calms the twisting vibrations of the crankshaft. A roller on a sprung arm keeps the long belt tight.',
      note: 'The alternator of this engine still makes the power for starting and lights alone. In the electric drives on this page a large battery does that job, and there is no belt at all.',
      wear: [
        ['Squealing in the wet', 'a worn belt or a weak tensioner.'],
        ['Rubber crumbs behind the pulley', 'the damper is coming apart. Replace it at once.'],
      ],
    },
    oilpump: {
      name: 'Two-Stage Oil Pump',
      material: 'Die-cast aluminum, own chain drive',
      what: 'A double pump in the oil pan, driven by a small chain from the crankshaft. One stage feeds the engine. The other empties the front of the pan.',
      purpose:
        'The large stage draws oil from the deep end of the pan and presses it through the filter to all bearings. The small one sucks up oil at the front and sends it back to the deep end.',
      note: 'In a fast corner or under hard braking, oil sloshes forward, and a normal pump would draw air. The second stage prevents that, so the bearings never run dry on a race track.',
      wear: [
        ['Oil lamp flickers in corners', 'too little oil, or a loose pickup pipe.'],
        ['Low pressure at all speeds', 'a worn pump, or worn bearings.'],
      ],
    },
    oilfilter: {
      name: 'Oil Filter & Thermostat',
      material: 'Die-cast aluminum, paper filter',
      what: 'An upright housing on the intake side with a paper filter inside. A thermostat at its foot decides whether the oil goes through the cooler.',
      purpose:
        'All oil from the pump passes the filter before it reaches a bearing. When the oil is hotter than 95 °C, the thermostat opens the way to a radiator of its own behind the front bumper.',
      note: 'The S54 needs unusually thick oil, 10W-60, which keeps its film even when it is very hot. While the oil is cold, orange lights on the rev counter ask the driver to keep the speed low.',
      wear: [
        ['Oil at the foot of the housing', 'a hardened gasket to the block.'],
        ['Bits of metal in the paper', 'worn bearings. Have the engine checked.'],
      ],
    },
    pan: {
      name: 'Oil Pan',
      material: 'Cast aluminum with cooling ribs',
      what: 'The pan below the engine that holds the oil. It is shallow at the front, where the front axle passes, and deep at the rear.',
      purpose:
        'Oil from all bearings drips back into it, calms down and lets go of its air bubbles. The ribs on the outside give off heat and make the pan stiffer. The drain plug sits at the lowest point.',
      note: 'The V-twin keeps its oil in a housing together with the gearbox. Here the gearbox is separate, with oil of its own, so the two never mix.',
      wear: [
        ['Drops under the car', 'a loose drain plug or a damaged gasket.'],
        ['Oil level falls quickly', 'look for a crack after hitting something on the road.'],
      ],
    },
    flywheel: {
      name: 'Dual-Mass Flywheel & Clutch',
      material: 'Steel, long springs in grease',
      what: 'Two heavy discs, one behind the other, joined by long springs. The clutch is bolted to the rear one, and a ring of teeth for the starter surrounds the front one.',
      purpose:
        'It carries the crankshaft from one firing stroke to the next. The springs swallow the small jolts of combustion before they reach the gearbox. The clutch joins engine and gearbox, or separates them.',
      note: 'A six fires three times per turn and needs less flywheel than the V-twin with its two uneven strokes. That leaves the engine lighter to rev. A toothed wheel in front of it tells the computer the crank angle.',
      wear: [
        ['Knocking when switching off', 'worn springs in the flywheel.'],
        ['Engine speed rises, but the car does not get faster', 'the clutch slips.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Electric motor with planetary gear, 1.4 kW',
      what: 'A small electric motor under the throttles. Its small gear pushes into the ring of teeth on the flywheel, but only while the engine is being started.',
      purpose:
        'A solenoid first slides the gear forward and then switches on the current. The motor turns the engine at about 200 rpm, fast enough for the first cylinders to fire. After that the gear springs back.',
      note: 'With 11.5:1 this engine is easier to turn than the diesel with its 16:1. The electric drives on this page need no starter, because they pull from a standstill.',
      wear: [
        ['One click and nothing else', 'a weak battery, or worn contacts in the solenoid.'],
        ['Whirring without turning the engine', 'the gear does not reach the flywheel.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, plastic sleeve, sealed plugs',
      what: 'Bundled wires that join 34 sensors, valves, coils and motors to the engine computer. One branch runs over the coils, one along the injectors, and one down each side.',
      purpose:
        'It brings the signals to the computer and carries its commands back within thousandths of a second. The battery cables of starter and alternator are far thicker, because hundreds of amps may flow there.',
      note: 'Six throttles, four VANOS valves and four oxygen sensors need many more wires than the V-twin has. In the car the computer sits in a box beside the engine. Here it is shown on the cylinder head.',
      wear: [
        ['Fault code for a sensor that is fine', 'Corroded pin or a wire broken inside its insulation'],
        ['Misfire in damp weather', 'Water in a plug whose seal is damaged'],
        ['Several faults at once', 'Loose ground point or a chafed branch'],
      ],
    },
  },
  wiring,
};

export default text;
