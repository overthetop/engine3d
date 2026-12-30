import type { DieselText } from '../catalog';
import { wiring } from './wiring/en';

const text: DieselText = {
  name: 'Inline-4 Turbo Diesel',
  tagline: 'A car engine that fires from the heat of compression alone.',
  specs: [
    ['Displacement', '1,968 cc'],
    ['Bore × stroke', '81 × 95.5 mm'],
    ['Compression', '16 : 1'],
    ['Valves', '16, twin cam'],
    ['Firing order', '1-3-4-2'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block' },
  noteTitle: 'Diesel-specific',
  primer: {
    title: 'How a diesel fires',
    steps: [
      ['Intake.', 'The piston drops and draws in air alone.'],
      ['Compression.', 'The air is squeezed about 16:1 and passes 500 °C.'],
      ['Power.', 'Fuel sprays into that hot air and lights itself.'],
      ['Exhaust.', 'The piston pushes the burnt gas to the turbine.'],
    ],
    noteTitle: 'No spark plugs',
    note: 'Fuel quantity sets the power, so there is no throttle plate controlling load. Compare it with the gasoline V-twin, which needs a spark and a throttle.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Engine Block & Cylinder Liners',
      material: 'Compacted graphite iron, honed liners',
      what: 'The main casting. It holds four cylinder bores in line, the coolant jacket around them, the oil galleries, and the five bulkheads that carry the crankshaft.',
      purpose:
        'Firing pressure pushes the head up and the crankshaft down at the same moment. The block is the tension member between them: load runs from the head bolts, through the bulkheads, into the main bearing caps. Heat leaves through the liner walls into the coolant.',
      note: 'Peak cylinder pressure is about 160–200 bar, roughly double that of a typical naturally aspirated gasoline engine. That is why diesel blocks use stronger iron, thicker decks and deep skirts.',
      wear: [
        ['Blue smoke and high blow-by', 'glazed or worn liners let oil past the rings.'],
        [
          'Coolant loss with no visible leak',
          'suspect a cracked liner or deck, or cavitation pitting on wet-liner engines.',
        ],
      ],
    },
    crank: {
      name: 'Crankshaft & Counterweights',
      material: 'Forged alloy steel, induction-hardened journals',
      what: 'A forged shaft with four offset throws and five main journals. Throws 1 and 4 sit 180° from throws 2 and 3, so the pistons move in pairs.',
      purpose:
        'Rod force acts on each throw at an offset from the shaft center, and that lever arm turns push into torque. Counterweights offset the rotating mass so the main bearings carry less load. Torque leaves through the rear flange to the flywheel.',
      note: 'High combustion pressure at low speed calls for larger journals and rolled fillets. Diesels also use a longer stroke, 95.5 mm here on an 81 mm bore, which favors torque over peak rpm.',
      wear: [
        ['Deep knock that worsens under load', 'worn main or rod bearings; check hot oil pressure first.'],
        ['Cracks at the journal fillets', 'torsional fatigue, often after a failed front damper.'],
      ],
    },
    caps: {
      name: 'Main Bearing Caps & Bolts',
      material: 'Ductile iron, grade 12.9 bolts, tri-metal shells',
      what: 'Five caps that close the lower half of each main bearing bore. Each holds a replaceable half-shell and is clamped by two high-strength bolts.',
      purpose:
        'They hold the crankshaft in place against the downward firing force. Bolt preload keeps the joint clamped, so the load passes into the bulkheads without the cap lifting. An oil film, not metal contact, supports the turning journal.',
      note: 'Every firing stroke hits these caps harder than in a gasoline engine. Many diesels therefore add cross-bolts, or join the caps into a single bedplate.',
      wear: [
        ['Low oil pressure when hot at idle', 'bearing clearance has opened up.'],
        ['Copper color showing on the shells', 'the overlay has worn through; replace shells and measure journals.'],
      ],
    },
    pistons: {
      name: 'Pistons with Crown Bowls',
      material: 'Forged aluminum, cooled crown, steel wrist pins',
      what: 'Four moving seals that form the floor of each combustion chamber. The bowl cut into the crown is the combustion chamber itself.',
      purpose:
        'Gas pressure on the crown passes through the pin bosses to the wrist pin and connecting rod. The skirt takes the side thrust against the liner. Crown heat escapes through the rings and through oil sprayed at the underside.',
      note: 'The bowl swirls the air so injected fuel can mix in the few milliseconds available. The piston compresses air alone at about 16:1, heating it beyond 500 °C, so the fuel ignites on contact with no spark plug.',
      wear: [
        ['Melted or eroded bowl rim', 'an over-fuelling or dribbling injector, or high exhaust temperature.'],
        ['Slap when cold that fades when warm', 'worn skirt or oversize bore.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Nitrided steel, chrome-faced; spring-backed oil ring',
      what: 'Three split rings per piston: a compression ring on top, a second scraper ring, and an oil control ring. They are shown expanded so the ring gaps are visible.',
      purpose:
        'Combustion pressure gets behind the top ring and presses it against the liner, so sealing force rises with load. The rings also carry much of the crown heat to the liner, and the oil ring returns surplus oil to the sump.',
      note: 'Compression ignition depends on sealing. If the rings leak, the air never gets hot enough to light the fuel, so ring wear appears first as hard cold starting.',
      wear: [
        ['Hard cold start with white smoke', 'low compression; confirm with a compression or leak-down test.'],
        ['Oil use and crankcase pressure', 'rings stuck in carbon or worn out.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, fracture-split big end, bronze bush',
      what: 'Four I-section links joining each wrist pin to its crank throw. The big end is split so it can be bolted around the crankpin.',
      purpose:
        'The rod carries gas force down to the crankpin in compression. Near the top of the exhaust stroke it is pulled in tension as it slows the piston. Its swing changes straight-line motion into rotation.',
      note: 'The rod sees very high compressive load at moderate speed, so the shank is thick and the small end is often tapered to add pin area under the firing load.',
      wear: [
        ['Sharp knock on light throttle', 'big-end bearing clearance.'],
        [
          'Bent rod after water ingestion',
          'liquid cannot compress; look for one piston sitting low at top dead center.',
        ],
      ],
    },
    head: {
      name: 'Cylinder Head',
      material: 'Cast aluminum alloy, hardened seat inserts',
      what: 'The casting that closes the top of all four cylinders. It contains the ports, valve seats, coolant passages, injector bores and cam bearings.',
      purpose:
        'It holds in combustion pressure and passes that force through the head bolts into the block. Air crosses from the intake side to the exhaust side, while coolant draws heat from the narrow bridges between the valves.',
      note: 'The combustion face is nearly flat because the chamber sits in the piston bowl. Each cylinder has a central injector and a glow plug. There is no spark plug bore.',
      wear: [
        ['Bubbles in the coolant, or pressure when cold', 'head gasket leak.'],
        ['Repeated overheating', 'check the face for warping, and the valve bridges for cracks.'],
      ],
    },
    valves: {
      name: 'Intake & Exhaust Valves + Springs',
      material: 'Chrome-silicon steel; nickel alloy exhaust heads',
      what: 'Sixteen poppet valves, two intake and two exhaust per cylinder, each with a spring, a retainer and a roller finger follower. Exhaust valves are the bronze-tinted row.',
      purpose:
        'Cam lift passes through the follower to the valve stem, and the spring brings the valve back to its seat. While closed, cylinder pressure pushes the valve harder onto its seat. Most valve heat leaves through that seat contact.',
      note: 'Intake valves admit air only, with no fuel mixed in. Clearance to the piston at top dead center is very small because of the high compression ratio, so a timing slip usually bends valves.',
      wear: [
        ['Misfire on one cylinder with low compression', 'burnt or bent valve.'],
        ['Ticking at the top of the engine', 'worn follower roller or collapsed lash adjuster.'],
      ],
    },
    cams: {
      name: 'Overhead Camshafts & Lobes',
      material: 'Assembled steel tube, sintered lobes',
      what: 'Two shafts, one for the intake valves and one for the exhaust, each with eight lobes. A gear pair at the front makes them turn together. Bearing caps are shown with them.',
      purpose:
        'The cams turn at half crankshaft speed. Each lobe converts rotation into timed valve lift. The bearing caps react the valve spring force into the head.',
      note: 'Diesel cams favor strong low-speed filling and small valve overlap, because the piston comes so close to the valves. On many engines a cam also drives the vacuum pump. A throttle-free diesel makes little intake vacuum of its own.',
      wear: [
        ['Loss of power on one cylinder and a tick', 'a worn lobe reduces valve lift.'],
        ['Cam/crank correlation fault code', 'stretched drive or slipped timing.'],
      ],
    },
    injectors: {
      name: 'Common-Rail Injectors & Fuel Rail',
      material: 'Hardened steel, copper sealing washers',
      what: 'A thick-walled rail that stores fuel at high pressure and feeds four electronically controlled injectors, one in the center of each cylinder.',
      purpose:
        'A high-pressure pump keeps the rail charged. The engine computer opens each nozzle for fractions of a millisecond, spraying fuel straight into the piston bowl. Copper washers seal combustion pressure and carry heat away from the tip.',
      note: 'Rail pressure reaches about 1,600–2,000 bar or more, against about 200–350 bar for most direct-injection gasoline engines. Injection timing sets the start of combustion, and fuel quantity, not a throttle, sets the load.',
      wear: [
        ['Rough idle, knock or black smoke', 'poor spray pattern or excess return flow.'],
        [
          'Chuffing noise with tar around the injector',
          'failed copper washer. Never feel for high-pressure leaks by hand: the jet can pierce skin.',
        ],
      ],
    },
    glow: {
      name: 'Glow Plugs',
      material: 'Metal-sheathed or ceramic heater, steel body',
      what: 'Four slim electric heaters, one per cylinder, with their tips reaching into the combustion chamber.',
      purpose:
        'They draw battery current and reach about 1,000 °C within seconds, giving a hot spot near the fuel spray. They carry no mechanical load beyond sealing cylinder pressure at the seat.',
      note: 'A glow plug is not a spark plug. It helps cold starts and may stay on briefly to smooth idle and cut smoke. Once warm, the engine fires from the heat of compression alone.',
      wear: [
        ['Hard start and white smoke only when cold', 'measure resistance; an open circuit means a dead plug.'],
        [
          'Plug snaps during removal',
          'carbon seizure. Warm the engine, use penetrating oil and respect the torque limit.',
        ],
      ],
    },
    intake: {
      name: 'Intake Manifold & Turbocharger',
      material: 'Cast aluminum and compressor; high-nickel iron turbine',
      what: 'The air path into the engine. A turbine spun by exhaust gas drives a compressor on the same shaft, and the manifold shares the compressed air among the cylinders.',
      purpose:
        'Exhaust energy that would be wasted turns the turbine at up to about 200,000 rpm. The compressor packs in more air, so more fuel can burn. A real car adds an intercooler between compressor and manifold; it is left out here for clarity.',
      note: 'A diesel draws in air alone, with no throttle controlling load, so it tolerates high boost without the knock limit of a gasoline engine. Movable turbine vanes keep boost up at low speed.',
      wear: [
        ['Whine, or oil in the intake pipe', 'worn turbo bearings or seals; check the shaft for play.'],
        ['Low boost and black smoke', 'split hose, or vanes stuck with soot.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Manifold',
      material: 'Silicon-molybdenum ductile iron',
      what: 'A cast collector on the opposite side of the head from the intake. It joins four ports and feeds the turbine at the rear of the engine.',
      purpose:
        'It carries hot, pulsing gas to the turbocharger and keeps as much heat in the gas as possible, because that heat drives the turbine. The casting must grow and shrink without cracking.',
      note: "Because a diesel runs lean, its exhaust is cooler than a gasoline engine's, often below 800 °C at full load. It is rich in oxygen, so soot and NOx need a particulate filter and SCR rather than a simple three-way catalyst.",
      wear: [
        ['Ticking when cold that fades as it warms', 'cracked manifold or leaking gasket.'],
        ['Soot tracks at the flange', 'warped flange or a broken stud, which also slows the turbo.'],
      ],
    },
    timing: {
      name: 'Timing Drive & Water Pump',
      material: 'Reinforced rubber belt, sintered sprockets',
      what: 'The toothed belt at the front of the engine. It links the crankshaft to the intake camshaft and also turns the coolant pump. The large pulley at the bottom is the torsional damper.',
      purpose:
        'The cam sprocket has twice as many teeth as the crank sprocket, which gives exactly half speed. The pump pushes coolant through the block and head to the radiator. The damper absorbs twist vibration from the firing pulses.',
      note: 'On many diesels this drive also turns the high-pressure fuel pump, so it takes higher peak loads. Belt failure usually means bent valves, because the valves and pistons share the same space.',
      wear: [
        ['Coolant trace or squeal at the pump', 'failing seal or bearing; replace it with the belt.'],
        ['Belt past its time or mileage limit', 'replace it before it breaks. There is often no warning.'],
      ],
    },
    flywheel: {
      name: 'Flywheel & Ring Gear',
      material: 'Cast iron disc, hardened steel ring gear',
      what: 'A heavy disc bolted to the rear of the crankshaft. The toothed ring on its edge meshes with the starter motor.',
      purpose:
        'It stores energy from each power stroke and returns it during the other three, keeping rotation smooth. It is also the friction face for the clutch, which passes torque to the gearbox.',
      note: 'Strong, widely spaced firing pulses make diesels shake more at low speed, so most use a dual-mass flywheel with internal springs. The starter must also work harder against 16:1 compression.',
      wear: [
        ['Rattle at idle that stops with the clutch pressed', 'worn dual-mass springs or gearbox noise.'],
        ['Grinding on start-up', 'chipped ring gear teeth.'],
      ],
    },
    pan: {
      name: 'Oil Pan (Sump)',
      material: 'Pressed steel, black e-coat',
      what: 'The lowest part of the engine: a reservoir bolted to the block that holds the oil supply. The deep section keeps the pump pickup covered on hills and in corners.',
      purpose:
        'Oil drains here from the bearings and cylinder head, sheds heat through the pan walls, and is drawn up again by the oil pump. It carries almost no structural load in this design.',
      note: 'Diesel oil has to hold soot in suspension, so it blackens quickly and uses a specific additive grade. Particulate filter regeneration can also wash unburnt fuel into the sump.',
      wear: [
        ['Oil level rising on the dipstick', 'fuel dilution from interrupted filter regeneration. Change the oil.'],
        ['Metal flakes at the drain plug', 'bearing or cam wear. Investigate before driving.'],
      ],
    },
    cover: {
      name: 'Valve Cover & Oil Filler',
      material: 'Cast aluminum, molded silicone gasket',
      what: 'The lid over the camshafts. It has four wells for the injectors, an oil filler neck, and a breather housing that separates oil mist from crankcase gas.',
      purpose:
        'It keeps oil in and dirt out of the valvetrain. It carries no combustion load, only the clamp force of its own bolts on a soft gasket. Blow-by gas passes through the breather and returns to the intake.',
      note: 'The injectors pass straight through the cover, so each well needs its own seal. High compression also pushes more gas past the rings, which makes the oil separator work harder.',
      wear: [
        ['Oil around the cover edge or injector wells', 'hardened gasket or seals.'],
        ['Whistling or oil leaks everywhere', 'a blocked breather is letting crankcase pressure build.'],
      ],
    },
    gasket: {
      name: 'Head Gasket',
      material: 'Multi-layer spring steel, elastomer coated',
      what: 'A thin stack of embossed steel sheets between block and head. It has four fire rings and separate openings for coolant, oil and head bolts.',
      purpose:
        'It seals gas, coolant and oil from one another at the same joint. The raised beads act like springs, so they keep sealing as the head lifts by a few hundredths of a millimeter on each firing.',
      note: 'Diesel gaskets often come in several thicknesses, marked by notches. The builder measures piston height above the deck and picks the one that gives the correct compression.',
      wear: [
        ['White exhaust smoke with a sweet smell', 'coolant is reaching a cylinder.'],
        ['Milky oil', 'coolant and oil passages are joined. Stop the engine and find the cause.'],
      ],
    },
    accessory: {
      name: 'Alternator, A/C Compressor & Belt',
      material: 'Aluminum housings, copper windings, ribbed EPDM belt',
      what: 'The auxiliary drive in front of the timing belt. One ribbed belt runs from the crank pulley to the alternator, the air-conditioning compressor and an idler.',
      purpose:
        'The alternator supplies electrical power and recharges the battery. The compressor pumps refrigerant. The belt wraps far enough around each pulley for its ribs to grip without slipping.',
      note: 'A diesel crankshaft speeds up and slows down noticeably with each firing. Many alternators therefore use a one-way or decoupler pulley, so the belt is not jerked back and forth.',
      wear: [
        ['Squeal on a cold, wet start', 'glazed belt or weak tensioner.'],
        ['Battery light at idle', 'worn brushes, a slipping belt or a failed decoupler pulley.'],
      ],
    },
    hpump: {
      name: 'High-Pressure Fuel Pump',
      material: 'Forged steel head, carbon-coated plunger',
      what: 'A compact plunger pump driven from the rear of the exhaust camshaft. A steel line joins it to the fuel rail.',
      purpose:
        'A cam presses the plunger into its bore and squeezes fuel up to rail pressure. A metering valve lets in only as much fuel as the engine needs, which saves drive power and keeps the fuel cooler.',
      note: 'This pump is unique to modern diesels at this pressure: up to about 2,000 bar. Diesel fuel is its only lubricant, so gasoline in the tank can destroy it within minutes.',
      wear: [
        ['Long cranking with low rail pressure', 'worn plunger or metering valve.'],
        [
          'Metal particles in the fuel filter',
          'the pump is breaking up. The whole high-pressure system must be cleaned or replaced.',
        ],
      ],
    },
    egr: {
      name: 'EGR Cooler & Valve',
      material: 'Stainless steel cooler, aluminum valve body',
      what: 'A small heat exchanger and an electric valve on the exhaust side. They feed a measured share of exhaust gas back to the intake.',
      purpose:
        'Recirculated gas replaces some of the fresh oxygen, so combustion peaks at a lower temperature. Coolant flows around the tubes and cools the gas first, which keeps the charge dense.',
      note: 'A diesel burns with excess air, so a three-way catalyst cannot remove its NOx. Exhaust gas recirculation cuts NOx where it forms, inside the cylinder.',
      wear: [
        ['Hesitation or a stuck-open fault code', 'soot has jammed the valve.'],
        ['Coolant loss with white smoke', 'a cracked cooler. Replace it promptly: coolant can enter the cylinders.'],
      ],
    },
    oilpump: {
      name: 'Oil Pump & Pickup',
      material: 'Aluminum body, sintered steel rotors',
      what: 'A rotor pump under the crankshaft, with a tube that reaches into the deepest part of the oil pan. A mesh strainer covers the end of the tube.',
      purpose:
        'Meshing rotors carry oil from the pickup and force it through the filter into the main gallery. A relief valve caps the pressure. Every bearing in the engine relies on this flow to keep metal surfaces apart.',
      note: 'Diesel pumps are sized generously, because the same oil also cools the piston crowns through jets and feeds the turbocharger bearings.',
      wear: [
        ['Oil light on in corners', 'low level, so the pickup is drawing air.'],
        ['Low pressure at all speeds', 'blocked strainer, stuck relief valve or worn rotors. Stop the engine at once.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Steel body, copper windings, hardened pinion',
      what: 'A geared electric motor beside the flywheel, with a solenoid on top. Its small pinion slides out to mesh with the ring gear.',
      purpose:
        'The solenoid pushes the pinion into mesh and then switches on the main current. The motor turns the crankshaft until the engine fires, and a one-way clutch releases the pinion.',
      note: 'Turning over 16:1 compression takes about 2 kW, close to twice the power a similar gasoline engine needs. Cranking speed matters too: too slow, and the air never gets hot enough to fire.',
      wear: [
        ['A single click and no cranking', 'low battery, poor cable contact or a burnt solenoid contact.'],
        ['Whirring without turning the engine', 'worn pinion clutch.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, ribbed plastic conduit, sealed plugs',
      what: 'The bundle of wires that joins the engine computer with every sensor and actuator. One arm runs over the injectors, one along the exhaust side, and one to the front.',
      purpose:
        'It carries signals of a few volts one way and commands the other way. Thick cables beside it carry starter and charging current. Conduit and clamps hold the wires clear of hot, sharp and moving metal.',
      note: 'A common-rail diesel needs more wiring than a gasoline engine of the same size: glow plugs, rail pressure control and exhaust recirculation all have their own circuits. The V-twin manages with fewer.',
      wear: [
        ['A fault that comes and goes over bumps', 'a chafed wire or a loose pin in a plug.'],
        ['Several sensors failing at once', 'a broken shared supply or ground wire.'],
        ['Green crust on the pins', 'water has passed a damaged plug seal.'],
      ],
    },
  },
  wiring,
};

export default text;
