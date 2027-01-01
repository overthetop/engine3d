import type { VTwinText } from '../catalog';
import { wiring } from './wiring/en';

const text: VTwinText = {
  name: 'Air-Cooled V-Twin',
  tagline: 'A gasoline cruiser engine with a spark, a throttle and cooling fins.',
  specs: [
    ['Displacement', '1,274 cc'],
    ['Bore × stroke', '96 × 88 mm'],
    ['Compression', '9.5 : 1'],
    ['Valves', '4, pushrod'],
    ['Firing gaps', '308° / 412°'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & spark', block: 'Cases & drive' },
  noteTitle: 'Gasoline and motorcycle',
  cylinderNames: ['Front', 'Rear'],
  primer: {
    title: 'How a gasoline V-twin fires',
    steps: [
      ['Intake.', 'The piston draws in air already mixed with fuel.'],
      ['Compression.', 'The mixture is squeezed only 9.5:1, so it does not ignite too early.'],
      ['Power.', 'A spark lights the mixture just before the piston reaches the top.'],
      ['Exhaust.', 'The piston pushes the burnt gas into the pipes.'],
    ],
    noteTitle: 'Why it sounds uneven',
    note: 'Both rods share one crankpin and the cylinders stand 52° apart. The two power strokes are therefore 308° and then 412° of crank rotation apart, which gives the loping beat.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    cases: {
      name: 'Crankcase & Gearbox Housing',
      material: 'Die-cast aluminum, steel bearing inserts',
      what: 'Two aluminum halves bolted together down the middle. The round front section holds the crankshaft, the rear section holds the gearbox, and the two angled decks on top carry the cylinders.',
      purpose:
        'The cases are the backbone of the engine and often of the motorcycle too. They carry crankshaft load from bearing to bearing, hold the cylinders by long studs, and bolt straight to the frame.',
      note: 'A motorcycle keeps engine and gearbox in one housing to save length and weight. The diesel uses a separate gearbox, and its iron block has to withstand about three times the firing pressure.',
      wear: [
        ['Oil weeping along the joint', 'failed sealant or a porous casting.'],
        ['Low rumble that follows engine speed', 'worn main bearings in the case halves.'],
      ],
    },
    crank: {
      name: 'Crankshaft & Flywheels',
      material: 'Forged steel, pressed together',
      what: 'Two heavy steel discs joined by one crankpin. Shafts on each side carry the drive to the clutch and to the camshaft. The discs are both crank webs and flywheel.',
      purpose:
        'Both pistons push on the same pin. The discs store enough energy to carry the crank through the long gap between power strokes, and their shape offsets part of the piston weight.',
      note: 'The assembly is pressed together, so one-piece rods can run on roller bearings. A narrow V-twin sharing one pin cannot be fully balanced, which gives this engine its strong pulse.',
      wear: [
        ['Vibration that has grown over time', 'the flywheels have shifted on the pin and no longer run true.'],
        ['Deep knock at low speed', 'worn crankpin rollers.'],
      ],
    },
    rods: {
      name: 'Fork & Blade Rods',
      material: 'Forged steel, caged roller big ends',
      what: 'Two rods that share one crankpin. The big end of one is split like a fork, and the other fits between its prongs.',
      purpose:
        'They turn the straight motion of the pistons into rotation. Because one rod sits inside the other, both cylinders line up exactly, with no sideways offset.',
      note: "Peak gas pressure in this engine is around 50–60 bar, so the rods are slimmer than the diesel's, which face 160 bar or more.",
      wear: [
        ['Knock when the throttle opens', 'big-end rollers or races are worn.'],
        ['Light rattle at idle', 'worn wrist pin bushing.'],
      ],
    },
    pistons: {
      name: 'Pistons & Wrist Pins',
      material: 'Cast aluminum alloy, coated skirts',
      what: 'Two wide, short pistons with nearly flat crowns. Shallow pockets leave room for the valves. The dark skirts are a low-friction coating.',
      purpose:
        'They take the push of the burning mixture and pass it through the wrist pin to the rod. The skirt keeps the piston square in the bore while the rod swings from side to side.',
      note: 'The crown is almost flat because the combustion chamber is in the head. The diesel does the opposite: a flat head and a deep bowl in the piston.',
      wear: [
        [
          'Pinging under load',
          'the mixture is exploding instead of burning. Use the correct fuel octane and check for overheating.',
        ],
        ['Scuffed skirt', 'overheating, often from slow riding in hot traffic.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Steel top ring, iron second ring, three-piece oil ring',
      what: 'Three split rings on each piston: two for gas and one for oil. They are shown expanded so the gaps are visible.',
      purpose:
        'They seal the burning gas above the piston, scrape oil back down, and carry piston heat out to the finned cylinder.',
      note: 'An air-cooled cylinder swells more, and less evenly, than a water-cooled one. Ring gaps are therefore set wider, and some oil use is normal.',
      wear: [
        ['Blue smoke when you open the throttle', 'worn or stuck rings.'],
        ['Oil in the air cleaner', 'gas leaking past the rings is carrying oil out of the breather.'],
      ],
    },
    cylinders: {
      name: 'Finned Cylinders',
      material: 'Aluminum fins cast around iron liners',
      what: 'Two separate barrels, one in front of the other, leaning 26° each way from vertical. Thin fins surround an iron liner.',
      purpose:
        'Each barrel guides its piston and holds in the gas pressure. The fins give heat about ten times more surface to reach the passing air. Long studs clamp cylinder and head to the cases.',
      note: 'There is no water jacket, radiator or pump. The rear cylinder sits in the warm air behind the front one, so it always runs hotter. The diesel carries its heat away in coolant.',
      wear: [
        ['Loss of power when hot', 'overheating. Keep the fins clean and avoid long idling.'],
        ['Oil at the bottom of the barrel', 'leaking base gasket.'],
      ],
    },
    heads: {
      name: 'Cylinder Heads',
      material: 'Heat-treated aluminum, pressed-in valve seats',
      what: 'One finned casting per cylinder. Each holds a small combustion chamber, two ports, two valve seats and a spark plug hole. The intake ports face each other across the V.',
      purpose:
        'The head closes the cylinder and shapes the burn. A narrow flat rim around the chamber squeezes the mixture inward as the piston arrives, which stirs it and speeds up the flame.',
      note: 'The chamber is in the head, with the spark plug at its edge. On the diesel the head face is flat and the injector sits at the center.',
      wear: [
        ['Ticking near the exhaust port when cold', 'leaking exhaust gasket.'],
        ['Stripped spark plug thread', 'overtightening in soft aluminum. Always start the plug by hand.'],
      ],
    },
    valves: {
      name: 'Valves, Springs & Rocker Arms',
      material: 'Stainless valves, twin steel springs, forged rockers',
      what: 'Two valves per cylinder, a large intake and a smaller exhaust. Each has two springs and a rocker arm that turns on a steel shaft.',
      purpose:
        'A pushrod lifts one end of the rocker and the other end presses the valve open. The rocker multiplies the movement by about 1.4. The springs close the valve again.',
      note: 'Air and fuel enter together past the intake valve. Two large valves suit relaxed engine speeds. The diesel uses four small ones per cylinder and opens them with overhead cams and short fingers.',
      wear: [
        ['Loud ticking from one cylinder', 'worn rocker bushing or a collapsed lifter.'],
        ['Popping back through the intake', 'a burnt or sticking intake valve.'],
      ],
    },
    rockercovers: {
      name: 'Rocker Covers',
      material: 'Chrome-plated aluminum',
      what: 'The polished boxes on top of each cylinder. They enclose the rocker arms and the upper ends of the pushrods.',
      purpose:
        'They keep oil around the rockers and noise inside. The lower half also supports the rocker shafts, so it carries valve spring load.',
      note: 'On a motorcycle the engine is on show, so covers are styled as well as sealed. The diesel hides its plain cover under the hood.',
      wear: [
        ['Oil running down the fins', 'failed cover gasket.'],
        ['Tapping noise under one cover', 'loose rocker shaft or dry rocker.'],
      ],
    },
    cams: {
      name: 'Camshaft, Lifters & Pushrods',
      material: 'Hardened steel cam, roller lifters, alloy pushrods',
      what: 'One short camshaft with four lobes, set just above the crankshaft. Four roller lifters ride on it, and four long pushrods reach up to the rockers.',
      purpose:
        'A gear on the crankshaft turns the cam at half speed. Each lobe raises a lifter, the pushrod carries that movement up past the fins, and the rocker opens the valve.',
      note: 'Keeping the cam low makes the engine shorter and easy to service. The pushrods add moving weight, which limits engine speed to about 5,500 rpm.',
      wear: [
        ['Clatter after starting that fades', 'oil has drained from the hydraulic lifters.'],
        ['Low power and constant ticking', 'a worn cam lobe or lifter roller.'],
      ],
    },
    camcover: {
      name: 'Cam Cover & Pushrod Tubes',
      material: 'Chrome-plated aluminum and steel',
      what: 'The bright cover on the right side of the engine, with four slim tubes rising to the heads.',
      purpose:
        'The cover supports the outer end of the camshaft and seals the gear case. The tubes keep the pushrods oiled, and return oil from the heads runs back down inside them.',
      note: 'Exposed pushrod tubes are a signature of the classic V-twin. The diesel has no pushrods, because its cams sit directly above the valves.',
      wear: [
        ['Oil at the base of a tube', 'a flattened O-ring.'],
        ['Whine that rises with engine speed', 'cam gear clearance is too tight.'],
      ],
    },
    oilpump: {
      name: 'Oil Pump & Filter',
      material: 'Aluminum body, steel rotors, chromed filter shell',
      what: 'A two-stage rotor pump on the end of the crankshaft, and a spin-on filter at the front where air can cool it.',
      purpose:
        'One stage feeds pressurized oil to the bearings and lifters. The larger second stage pumps used oil back to a separate tank, so the heavy flywheels never have to churn through it.',
      note: 'This is a dry sump. It allows a low engine and plenty of ground clearance, and the oil does much of the cooling. The diesel simply lets oil fall into the pan below.',
      wear: [
        ['Oil blowing out of the breather', 'the return stage is weak and oil is collecting in the cases.'],
        ['Low hot oil pressure', 'worn rotors or oil thinned by heat.'],
      ],
    },
    fuel: {
      name: 'Throttle Body & Air Cleaner',
      material: 'Cast aluminum body, brass plate, cotton filter',
      what: 'The round air cleaner, a throttle body with one butterfly plate, a Y-shaped manifold between the cylinders, and two small fuel injectors.',
      purpose:
        'Opening the throttle lets in more air. The injectors add fuel in proportion, so the mixture stays close to 14.7 parts air to 1 part fuel by weight. The mixture forms in the ports, before the valves.',
      note: 'A gasoline engine controls its power by restricting its air. The diesel always takes a full breath and changes only the fuel. These injectors work at about 4 bar, not 2,000.',
      wear: [
        ['Hunting idle', 'an air leak at the manifold seals.'],
        ['Flat, sooty running', 'a clogged air filter or a dripping injector.'],
      ],
    },
    ignition: {
      name: 'Spark Plugs & Ignition Coil',
      material: 'Nickel or iridium electrodes, ceramic insulator',
      what: 'One spark plug per cylinder, fed through thick leads by a coil between the cylinders.',
      purpose:
        'The coil steps battery voltage up to 20,000 V or more. That voltage jumps the small gap at the plug tip and lights the mixture, about 10–35° before the piston reaches the top.',
      note: 'This is the biggest difference from the diesel. Gasoline must not light by itself, so compression is kept low and the spark sets the exact moment of firing.',
      wear: [
        ['Misfire in damp weather', 'cracked lead or plug cap.'],
        ['White, blistered plug tip', 'running too lean or too hot.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Pipes',
      material: 'Chrome-plated steel, heat-tinted near the ports',
      what: 'Two separate pipes that sweep down from the heads and run back along the right side. The gold and blue tint near the ports comes from heat.',
      purpose:
        'They carry burnt gas away. Each pulse leaves a low-pressure wave behind it, and the pipe length is chosen so that wave helps to empty the cylinder at normal riding speed.',
      note: 'Gasoline exhaust is hotter than diesel exhaust, up to about 900 °C. There is no turbocharger here, so that energy leaves as heat and sound.',
      wear: [
        ['Popping when you close the throttle', 'an air leak at the port gasket.'],
        ['Deep blue color far down the pipe', 'a lean mixture or late ignition.'],
      ],
    },
    primary: {
      name: 'Primary Chain, Clutch & Alternator',
      material: 'Hardened steel chain, fiber friction plates, copper windings',
      what: 'The drive on the left side. A chain links the crankshaft to the clutch, and the alternator sits behind the crank sprocket.',
      purpose:
        'The chain passes torque to the clutch at about half engine speed. The clutch is a stack of plates squeezed by a spring: pull the lever and the stack separates. Magnets spinning around the coils charge the battery.',
      note: 'A motorcycle clutch runs in oil and uses many small plates to stay narrow. The diesel car uses one large dry plate against its flywheel.',
      wear: [
        ['Clunk or whir at low speed', 'loose primary chain.'],
        ['Engine revs rise without speed', 'worn clutch plates or the wrong oil.'],
      ],
    },
    primarycover: {
      name: 'Primary Cover',
      material: 'Polished aluminum',
      what: 'The long polished cover on the left side, over the chain, clutch and alternator. A small round plate gives access to the clutch.',
      purpose:
        'It holds the oil bath for the chain and clutch and protects the rider from moving parts. It carries no engine load.',
      note: 'The primary drive has its own oil supply here, separate from engine and gearbox oil. A car engine has no equivalent part.',
      wear: [
        ['Oil under the left side', 'leaking cover gasket or drain plug.'],
        ['Clutch drags when cold', 'too much oil or the wrong grade.'],
      ],
    },
    gearbox: {
      name: 'Five-Speed Gearbox',
      material: 'Case-hardened steel gears, aluminum shift drum',
      what: 'Two shafts with five pairs of gears that are always in mesh, a slotted shift drum with forks, and the pulley for the final belt drive.',
      purpose:
        'Each press of the pedal turns the drum by one step. Its slots move the forks, which lock one gear pair to its shaft. A low gear multiplies torque, a high gear lets the engine turn slower.',
      note: "The rider can only shift one gear at a time, up or down. The gearbox shares the engine cases, while the car's diesel bolts to a separate gearbox.",
      wear: [
        ['Jumps out of gear under load', 'worn engagement dogs or a bent fork.'],
        ['Whine in one gear only', 'pitted teeth on that gear pair.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Chromed steel body, copper windings',
      what: 'A small electric motor behind the rear cylinder, above the gearbox. Its pinion reaches the toothed ring on the clutch basket.',
      purpose:
        'It turns the clutch basket, which turns the crankshaft through the primary chain. A solenoid moves the pinion into mesh first and pulls it back once the engine runs.',
      note: 'It needs about 1.2 kW. The diesel starter needs about 2 kW, because it has to turn over 16:1 compression instead of 9.5:1.',
      wear: [
        ['Click but no cranking', 'weak battery or worn solenoid contacts.'],
        ['Grinding on start-up', 'worn pinion or ring teeth.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, ribbed plastic conduit, sealed plugs',
      what: 'The bundle of wires that joins the engine computer with every sensor and actuator. One arm climbs between the cylinders to the throttle body, one runs back to the gearbox, and one drops to the crankcase.',
      purpose:
        'It carries signals of a few volts one way and commands the other way. Conduit and clamps hold the wires clear of the hot fins, the exhaust pipes and the primary drive, and stop vibration from chafing them.',
      note: 'There is little to hide it on a motorcycle, so the harness follows the V and the edges of the cases. The diesel needs more circuits, for its glow plugs, rail pressure control and exhaust recirculation.',
      wear: [
        ['A fault that comes and goes with vibration', 'a chafed wire or a loose pin in a plug.'],
        ['Several sensors failing at once', 'a broken shared supply or ground wire.'],
        ['Green crust on the pins', 'water has passed a damaged plug seal, often after pressure washing.'],
      ],
    },
  },
  wiring,
};

export default text;
