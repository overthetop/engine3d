import type { TankText } from '../catalog';
import { wiring } from './wiring/en';

const text: TankText = {
  name: 'V12 Tank Diesel',
  tagline: 'Twelve cylinders and two turbochargers that move 60 tonnes across open ground.',
  specs: [
    ['Displacement', '44.9 L'],
    ['Bore × stroke', '165 × 175 mm'],
    ['Power', '1,100 kW'],
    ['Valves', '48, four cams'],
    ['Firing gaps', '30° / 90°'],
  ],
  subsystems: { all: 'All', rotating: 'Rotating', topend: 'Top end', fuel: 'Fuel & air', block: 'Block & oil' },
  noteTitle: 'In a tank',
  primer: {
    title: 'How twelve cylinders share the work',
    steps: [
      ['Intake.', 'The turbochargers push cooled air into the cylinder.'],
      ['Compression.', 'The piston squeezes the air until it is hot enough to light fuel.'],
      ['Power.', 'Fuel sprays in and burns. On average, three cylinders are on this stroke.'],
      ['Exhaust.', 'The burnt gas leaves and drives the turbine of its bank.'],
    ],
    noteTitle: 'Why the gaps are uneven',
    note: 'Twelve cylinders would fire evenly every 60° if the banks stood 60° apart. This engine has 90° between them, because a lower engine fits a lower hull. Its gaps therefore alternate between 30° and 90°.',
    hint: 'Pull the Explode slider, then select any part to see what it does and how it wears.',
  },
  parts: {
    block: {
      name: 'Crankcase & Cylinder Banks',
      material: 'Cast iron, one piece, painted',
      what: 'One large casting that forms the crankcase and both cylinder banks. It carries the crankshaft in seven bulkheads and holds twelve separate liners.',
      purpose:
        'Each firing stroke pushes a head outward and the crankshaft down. The bulkheads carry that pull between them. Coolant fills the space between the two plates that hold the liners, and the mounts pass the torque to the hull.',
      note: 'At about 1.3 m long, this block is almost three times as long as the car diesel on this page. The bolted covers on its sides open the coolant space, so that a workshop can clean it.',
      wear: [
        ['Coolant weeping from the side covers', 'hardened gaskets, or corrosion of the sealing face.'],
        ['Cracks beside a main bearing', 'overload after a bearing failure; the block must be replaced.'],
      ],
    },
    crank: {
      name: 'Crankshaft',
      material: 'Forged alloy steel, nitrided journals',
      what: 'A forged shaft with six throws, spaced 120° apart, and seven main journals. Every throw carries two connecting rods, one from each bank.',
      purpose:
        'Rod force at the offset of 87.5 mm turns the shaft. The throws are paired in mirror image, so the forces of the pistons cancel along the length of the engine. The torque leaves at the rear.',
      note: 'The V-twin on this page also puts two rods on one pin, but it has a single throw and shakes. Six mirrored throws make a V12 one of the smoothest engine layouts there is.',
      wear: [
        ['Metal in the oil filters', 'worn bearing shells; stop the engine before the journal is damaged.'],
        ['Falling oil pressure at idle', 'bearing clearance has grown on the crankpins.'],
      ],
    },
    caps: {
      name: 'Main Bearing Caps',
      material: 'Forged steel, lead-bronze shells',
      what: 'Seven caps under the crankshaft. Each is held by two large bolts from below and one from either side, and carries half of a bearing shell.',
      purpose:
        'The caps take the downward push of the firing strokes. The side bolts tie them into the walls of the crankcase, so that the whole lower half of the engine resists bending and the shells stay round.',
      note: 'The car diesel holds each cap with two bolts only. Here the gas presses on four times the piston area, so the caps are bolted across as well.',
      wear: [
        ['Heavy knock under full load', 'worn shells or a loose cap.'],
        ['Shells worn on one edge', 'the crankcase has distorted, often after overheating.'],
      ],
    },
    rods: {
      name: 'Connecting Rods',
      material: 'Forged steel, angled split, bronze bush',
      what: 'Twelve I-beam rods, 324 mm between centers. Two stand side by side on each crankpin, which is why one bank sits slightly further forward.',
      purpose:
        'They carry the gas force from the piston pins to the crankpins, and pull the pistons back at the end of the exhaust stroke. Oil reaches the big ends through drillings in the crankshaft.',
      note: 'The big end is split at an angle. A straight split would need a wider big end, and the rod could then no longer be pulled out upward through the 165 mm bore.',
      wear: [
        ['Knock that follows engine speed', 'worn big-end shells.'],
        ['Broken rod bolt', 'overspeed on a steep descent, or a bolt used twice.'],
      ],
    },
    pistons: {
      name: 'Pistons with Shallow Bowls',
      material: 'Forged aluminum, coated skirt',
      what: 'Twelve pistons for the 165 mm bores. A wide, shallow bowl with a raised center in each crown gives the fuel spray room to burn.',
      purpose:
        'Gas pressure on the crown reaches the rod through the piston pin. Oil jets spray the underside, and the rings pass more heat to the liner. The skirt guides the piston and takes the side force.',
      note: 'Each piston sweeps 3.7 liters, almost twice as much as the whole car diesel on this page. In a cylinder this wide the spray itself mixes the air, so the bowl is flatter than in a small engine.',
      wear: [
        ['Blue smoke and rising crankcase pressure', 'worn rings or a scored piston.'],
        ['Hole or melted edge in the crown', 'a dribbling injector or a blocked oil jet.'],
      ],
    },
    rings: {
      name: 'Piston Rings',
      material: 'Chrome-faced steel, spring-backed oil ring',
      what: 'Two compression rings and one oil ring in the grooves of every piston. They are shown spread out so that their gaps can be seen.',
      purpose:
        'Gas pressure presses the compression rings against the liner, so they seal harder when the load rises. The oil ring scrapes surplus oil back to the pan. Together they carry much of the crown heat away.',
      note: 'Dust is the enemy of these rings. A tank breathes air full of sand, and a small leak in its air filter can wear the rings out in a very short time.',
      wear: [
        ['Loss of power and hard starting', 'worn rings; compare the compression of all cylinders.'],
        ['High oil use after desert driving', 'dust has passed the air filter.'],
      ],
    },
    liners: {
      name: 'Wet Cylinder Liners',
      material: 'Centrifugally cast iron, honed bore',
      what: 'Twelve replaceable tubes in which the pistons run. A collar at the top hangs each one in the block, and three rubber rings seal the lower end.',
      purpose:
        'Coolant touches the outside directly, so heat has a short way out. The head clamps the collar and holds the liner still. The rubber rings keep the coolant out of the oil below.',
      note: 'The car diesel has no liners: its cylinders are bored straight into the block. Here a worn cylinder needs only a new liner, not a new engine, which matters for repairs far from a factory.',
      wear: [
        ['Coolant in the oil', 'a failed sealing ring at the lower end.'],
        ['Pitting on the outside', 'cavitation from vibration; check the coolant additive.'],
      ],
    },
    heads: {
      name: 'Individual Cylinder Heads',
      material: 'Cast aluminum alloy, steel valve seats',
      what: 'Twelve separate heads, one for each cylinder. Every head holds four valves, their guides and seats, and the injector in the center.',
      purpose:
        'Each head closes its cylinder and passes the gas force into six long studs. Air enters from the V and exhaust leaves on the outside. Coolant rises from the block through the head and cools the seats.',
      note: 'With separate heads a crew can lift one damaged cylinder without opening the others. The car diesel has a single head, so any repair there opens every cylinder.',
      wear: [
        ['Bubbles in the coolant tank', 'gas leaking past a head gasket.'],
        ['One cold exhaust port', 'that cylinder is not firing; test its injector and valves.'],
      ],
    },
    valves: {
      name: 'Valves, Springs & Buckets',
      material: 'Heat-resistant steel, spring steel',
      what: 'Forty-eight valves, two for intake and two for exhaust in each cylinder. A bucket covers every spring, and the cam presses directly on it.',
      purpose:
        'The cam pushes the bucket and valve down by up to 14 mm, and the spring closes them again. Closed valves pass their heat into the seat, so a clean contact matters most for the exhaust pair.',
      note: 'No rocker arm sits between cam and valve. The V-twin on this page needs pushrods and rockers for the same task. Fewer pieces mean less to wear and less to adjust.',
      wear: [
        ['Ticking from one bank', 'too much clearance at a bucket.'],
        ['Low compression in one cylinder', 'a burnt valve or a broken spring.'],
      ],
    },
    cams: {
      name: 'Four Camshafts',
      material: 'Case-hardened steel, aluminum bearings',
      what: 'Two shafts above each bank, one for the intake valves and one for the exhaust. Each has twelve lobes and runs in seven bearings.',
      purpose:
        'The shafts turn at half the speed of the crankshaft. The shape of a lobe sets how far and how long its valve opens. The bearing caps hold the shafts down against the valve springs.',
      note: 'Both banks use lobes of the same shape. One gear at the front turns the two shafts of a bank in the same direction, while the pair in the car diesel turns in opposite directions.',
      wear: [
        ['Pitted lobes', 'too little oil after long storage.'],
        ['Weak cylinder with a good injector', 'a worn lobe no longer opens the valve fully.'],
      ],
    },
    covers: {
      name: 'Camshaft Covers',
      material: 'Cast aluminum, painted',
      what: 'A long cover over the camshafts of each bank. Six wells let the injectors pass through. The right one carries the oil filler, the left one the breather.',
      purpose:
        'The covers keep the oil mist in and the dust out. They carry little load, but they must stay tight on hot heads that move as they warm up. Rubber rings seal the injector wells.',
      note: 'The car diesel has one cover over its single row of cylinders. Here the two covers face the open engine deck of the tank, so a mechanic reaches them from above.',
      wear: [
        ['Oil on the hot exhaust side', 'a leaking gasket; repair it quickly because of the fire risk.'],
        ['Whistling from the breather', 'crankcase pressure is too high.'],
      ],
    },
    gears: {
      name: 'Timing Gears',
      material: 'Ground and hardened steel',
      what: 'A train of gears at the front, from the crankshaft up to the camshafts of both banks. There is no belt or chain.',
      purpose:
        'The 36 teeth on the crankshaft drive wheels with 72 teeth, which halves the speed. Smaller gears on the same shafts carry the motion up each bank. The timing stays exact, because gears do not stretch.',
      note: 'The car diesel uses a rubber belt that must be replaced on schedule. Gears cost more and are louder, but in a tank they can last as long as the engine.',
      wear: [
        ['Whine that rises with speed', 'worn teeth or a tired gear bearing.'],
        ['Metal flakes at the front drain plug', 'pitted tooth flanks.'],
      ],
    },
    timingcase: {
      name: 'Timing Case',
      material: 'Cast aluminum, painted',
      what: 'The large Y-shaped housing at the front of the engine. It covers the gears, and round caps close the ends of their shafts.',
      purpose:
        'It supports the outer ends of the gear shafts and keeps them parallel, so that the teeth share the load. Oil that sprays from the gears collects inside and runs back to the pan.',
      note: 'The case also carries the two coolant pumps. Everything that needs drive sits on this one face, which keeps the sides of the engine free inside a narrow hull.',
      wear: [
        ['Oil at the front of the crankshaft', 'a worn shaft seal.'],
        ['Oil along the edge of the case', 'loose bolts or a damaged gasket.'],
      ],
    },
    damper: {
      name: 'Vibration Damper',
      material: 'Steel case, loose ring in silicone fluid',
      what: 'A heavy disc on the front end of the crankshaft. Inside its sealed case, a steel ring floats in thick silicone fluid.',
      purpose:
        'Every firing stroke twists the long crankshaft a little. The floating ring lags behind these quick movements, and the fluid between ring and case turns them into heat.',
      note: 'A shaft for twelve cylinders is long and twists more than the short one of the V-twin. Without the damper it could break at a critical speed.',
      wear: [
        ['Dents or bulges in the case', 'the ring can no longer move; replace the damper.'],
        ['Broken bolts at the front', 'the damper has failed and vibration has risen.'],
      ],
    },
    waterpumps: {
      name: 'Coolant Pumps & Pipes',
      material: 'Aluminum housing, steel pipes',
      what: 'Two centrifugal pumps on the front of the timing case, one for each bank. A pipe along the side of the block feeds six cylinders.',
      purpose:
        'The pumps push coolant into the lower end of each cylinder jacket. It rises around the liner and through the head, then flows to the radiators. Six short branches give every cylinder the same share.',
      note: 'Around a quarter of the fuel energy ends up in the coolant. In a tank, large fans must pull air through armored grilles to get rid of that heat.',
      wear: [
        ['Coolant dripping from the pump', 'a worn shaft seal.'],
        ['One bank hotter than the other', 'a blocked pipe or a damaged impeller.'],
      ],
    },
    intake: {
      name: 'Intake Manifolds & Air Horn',
      material: 'Cast aluminum, rubber sleeves',
      what: 'Two manifolds inside the V, one beside each row of intake ports. The horn at the rear feeds outside air to both turbochargers.',
      purpose:
        'Compressed and cooled air flows from the charge cooler into the manifolds, which share it among six cylinders each. Rubber sleeves at the ports let the heads and the manifolds move without cracking.',
      note: 'At full power the engine swallows more than 1 m³ of air every second. All of it must first pass the large dust filters of the tank, while a car gets by with one flat filter.',
      wear: [
        ['Hiss at full power and black smoke', 'a split sleeve that lets charge air escape.'],
        ['Fine dust inside the horn', 'a leak behind the air filters; check at once.'],
      ],
    },
    cooler: {
      name: 'Charge-Air Cooler',
      material: 'Aluminum fins and flat tubes',
      what: 'A block of thin fins between the two banks. Hot air from the turbochargers enters at the rear and leaves at the front.',
      purpose:
        'Compression heats the air to about 200 °C. Coolant in the flat tubes brings it down below 100 °C. Cooler air is denser, so more of it fits into the cylinders and more fuel can burn.',
      note: 'A car usually cools its charge air with the wind at the front. A tank has no such place, so this cooler uses coolant and fills the empty space of the V.',
      wear: [
        ['High exhaust temperature', 'fins clogged with oil and dust.'],
        ['White smoke and coolant loss', 'a leaking tube lets coolant into the intake.'],
      ],
    },
    injectionpump: {
      name: 'In-Line Injection Pump',
      material: 'Aluminum body, hardened steel plungers',
      what: 'A long pump at the bottom of the V with twelve small pistons, called plungers, one for each cylinder. A governor sits at its rear end.',
      purpose:
        'A camshaft inside lifts each plunger once every two turns of the crankshaft. The plunger presses fuel to several hundred bar and sends it to its injector. The governor sets the amount and limits the engine speed.',
      note: 'The car diesel stores fuel in a common rail and lets electronics time the spray. This pump does both mechanically, so the engine keeps running without a computer.',
      wear: [
        ['Uneven running at idle', 'plungers that deliver different amounts.'],
        ['Engine speed swings up and down', 'a sticking control rod or a worn governor.'],
      ],
    },
    injectors: {
      name: 'Injectors & Fuel Lines',
      material: 'Steel bodies, thick-walled steel lines',
      what: 'Twelve injectors, each upright in the center of its head. A steel line leads to every one of them from the pump in the V.',
      purpose:
        'Fuel pressure lifts the needle in the tip, and the fuel leaves through fine holes as mist. When the pressure drops, a spring shuts the needle. A soft line on top returns the small leakage.',
      note: 'Pressure waves need time to travel along the lines. In a real engine all twelve lines have the same length, and the short ones take detours. Here they are simplified.',
      wear: [
        ['Knock and grey smoke', 'a needle that no longer closes cleanly.'],
        ['Fuel spray at a line', 'a crack from vibration. Keep hands away: the jet can pierce skin.'],
      ],
    },
    turbos: {
      name: 'Twin Turbochargers',
      material: 'Nickel-alloy turbine, aluminum compressor',
      what: 'One turbocharger behind each bank. The turbine sits on the outside, where the exhaust arrives, and the compressor on the inside, next to the air horn.',
      purpose:
        'Exhaust gas spins the turbine at up to about 70,000 rpm. The compressor on the same shaft presses air to about 3 bar and sends it to the charge cooler. That more than doubles the power of the engine.',
      note: 'Two smaller turbochargers gain speed faster than a single large one, so the tank gets moving sooner. Each one only has to serve six cylinders.',
      wear: [
        ['Blue smoke after idling', 'worn shaft seals let oil through.'],
        ['Scraping noise as it runs down', 'a wheel touches its housing; the bearings are worn.'],
      ],
    },
    exhaust: {
      name: 'Exhaust Manifolds',
      material: 'Heat-resistant cast steel, steel bellows',
      what: 'A manifold along the outside of each bank, made of three sections. Flexible bellows join them, and a pipe leads to the turbocharger.',
      purpose:
        'The sections collect gas of up to about 750 °C from six cylinders. Hot metal grows, and over this length by several millimeters. The bellows take up that movement, so that no flange tears off.',
      note: 'The car diesel gets by with a single short casting. The shields above the pipes keep radiant heat away from fuel lines and paint inside the closed engine bay.',
      wear: [
        ['Soot marks beside a flange', 'a leaking gasket or a loose bolt.'],
        ['Cracked bellows', 'too many heat cycles, or a broken bracket.'],
      ],
    },
    flywheel: {
      name: 'Flywheel & Coupling',
      material: 'Forged steel, hardened ring gear',
      what: 'A steel disc of about 500 mm on the rear end of the crankshaft. Teeth surround it, and a splined sleeve in the center drives the gearbox.',
      purpose:
        'Its mass smooths the uneven push of the firing strokes. The starter turns the engine through the 132 teeth of the ring gear. The splines pass the full torque on and allow the gearbox to be pulled away.',
      note: 'With twelve cylinders the push is already quite even. The flywheel is therefore light for an engine of this size, which lets the engine speed up quickly.',
      wear: [
        ['Grinding noise at start', 'damaged teeth on the ring gear.'],
        ['Clunk when the load changes', 'worn splines in the coupling.'],
      ],
    },
    flywheelcase: {
      name: 'Flywheel Housing',
      material: 'Cast aluminum, ribbed and painted',
      what: 'A round housing at the rear that encloses the flywheel. Its flange has 24 bolts for the gearbox, and two feet support the engine.',
      purpose:
        'It joins engine and gearbox into one stiff unit and keeps their shafts in line. The feet carry the rear weight and the reaction to the torque. A small window on top shows the timing marks.',
      note: 'In a tank, engine, gearbox and coolers are often lifted out as one block, called a power pack. A trained crew can exchange it in about an hour.',
      wear: [
        ['Oil at the lower edge', 'a leaking rear crankshaft seal.'],
        ['Loose bolts at the flange', 'shafts out of line, or strong vibration.'],
      ],
    },
    pan: {
      name: 'Dry-Sump Oil Pan',
      material: 'Welded steel sheet, painted',
      what: 'The shallow lower cover of the crankcase. It has a well with a drain plug at either end, and holds almost no oil.',
      purpose:
        'Oil from the bearings and pistons drips into it and runs to the lower well. Pumps lift it at once into a separate tank. The ribs stiffen the sheet against vibration.',
      note: 'A tank climbs slopes of 60 %. In a normal pan the oil would run to one end and leave the pump dry. This design also makes the engine lower.',
      wear: [
        ['Oil level in the tank keeps falling', 'a scavenge pump leaves the oil in the pan.'],
        ['Dents from below', 'check that no pickup is blocked.'],
      ],
    },
    oilpump: {
      name: 'Oil Pumps & Pickups',
      material: 'Aluminum body, steel gears',
      what: 'Two pairs of gears in one body under the front of the crankshaft. Pipes reach to a strainer in the well at each end of the pan.',
      purpose:
        'Oil travels around the outside of the gears, in the gaps between teeth and housing. The pumps empty both wells and press filtered oil to the bearings at about 5 bar.',
      note: 'The car diesel needs one pickup in a deep pan. Two pickups keep this engine supplied while the tank climbs or descends, because one of them is always at the low end.',
      wear: [
        ['Pressure drops on a slope', 'a blocked strainer at one end.'],
        ['Slow rise in pressure after a start', 'worn gears or a sticking valve.'],
      ],
    },
    filters: {
      name: 'Oil Filters',
      material: 'Steel cans, pleated paper',
      what: 'Four filters side by side on a bracket at the left of the engine. All oil for the bearings passes through them.',
      purpose:
        'The paper holds back fine particles that would score the bearings. Four cans share the flow, so that each lasts longer. If they clog, a valve lets the oil pass them, because dirty oil is better than none.',
      note: 'The car diesel has a single, much smaller filter. This engine moves many times as much oil, and part of that oil also carries heat away from the pistons.',
      wear: [
        ['Pressure warning after a cold start', 'thick oil or clogged filters.'],
        ['Glitter in the old filter', 'bearing metal; look for the cause before driving on.'],
      ],
    },
    starter: {
      name: 'Starter Motor',
      material: 'Steel body, copper windings',
      what: 'A 24-volt electric motor at the lower right, in front of the flywheel housing. A reduction gear in its nose turns the small pinion.',
      purpose:
        'When the driver presses the button, a magnet pushes the pinion into the ring gear, and the motor turns the engine at about 100 rpm. It draws many hundreds of amperes for a few seconds.',
      note: 'Twelve large cylinders are hard to turn against compression. Some tanks can also start on compressed air when the batteries are flat or frozen.',
      wear: [
        ['Click without turning', 'weak batteries or burnt contacts in the switch.'],
        ['Howling after the start', 'the pinion does not leave the ring gear.'],
      ],
    },
    harness: {
      name: 'Engine Wiring Harness',
      material: 'Copper wires, rubber sleeves, screwed metal plugs',
      what: 'The bundle of wires that joins the sensors, solenoids and heaters of the engine with one junction box at the front. One arm runs along each side, and one through the V.',
      purpose:
        'It carries the readings to the instruments of the driver, and switched current back to the starter, heaters and stop solenoid. Rubber sleeves and metal plugs keep out water, oil and dust.',
      note: 'No computer sits between these wires. The car diesel cannot run without its harness, but this engine keeps going even if every wire is cut, because pump and governor are mechanical.',
      wear: [
        ['One gauge stuck at zero', 'a broken wire or a loose plug ring.'],
        ['All gauges wrong at once', 'a poor ground connection in the junction box.'],
        ['Green crust on the terminals', 'water has entered, often after wading.'],
      ],
    },
  },
  wiring,
};

export default text;
